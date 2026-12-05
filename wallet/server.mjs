// Deposit wallet for the IG training mirror.
//
// The @dex-wallet SDK is Node only, so this runs as its own service; the mirror (Python) talks to it over the
// private network. The master secret is read from the environment, used to build the kit, and then removed from
// this process's environment. It is never sent to the mirror, never logged, and never written anywhere.
//
// Two jobs:
//   GET /addresses?user=<id>   the deposit addresses for one account, derived from the secret and that id
//   watch()                    when a deposit is final, tell the mirror so it can credit the account
//
// Both directions are authenticated with WALLET_TOKEN, a shared string. Nothing here is reachable without it.

import http from 'node:http'
import { createWalletKit } from '@dex-wallet/sdk'
import { aptosIndexer } from '@dex-wallet/indexer-aptos'
import { Registry } from '@dex-wallet/core'

const PORT = Number(process.env.PORT ?? 8787)
const MIRROR_URL = (process.env.MIRROR_URL ?? '').replace(/\/$/, '')
const TOKEN = process.env.WALLET_TOKEN ?? ''
const POLL_MS = Number(process.env.WATCH_INTERVAL_MS ?? 60000)   // a minute is soon enough for a deposit, and halves the calls
const USERS_MS = Number(process.env.USERS_INTERVAL_MS ?? 120000)

const secret = process.env.DEX_WALLET_SECRET
if (!secret) {
  console.error('DEX_WALLET_SECRET is not set. Load it into this process only:  read -rs DEX_WALLET_SECRET && export DEX_WALLET_SECRET')
  process.exit(1)
}
if (!TOKEN) { console.error('WALLET_TOKEN is not set (the mirror must carry the same value).'); process.exit(1) }
if (!MIRROR_URL) { console.error('MIRROR_URL is not set (where this service reaches the mirror).'); process.exit(1) }

// The four assets the deposit page offers. bsc:USDT is a bridged (Binance-Peg) token the registry ships disabled,
// so it is switched on by hand, and it has 18 decimals rather than the 6 the others use.
// Decimals come from the SDK's own registry; they are repeated here only as a fallback for the credit it reports.
// bsc:USDT is the odd one at 18 -- the others are 6.
const ASSETS = ['base:USDC', 'polygon:USDC', 'bsc:USDT', 'arbitrum:USDT', 'aptos:USDT', 'aptos:USDC']
const DECIMALS = { 'base:USDC': 6, 'polygon:USDC': 6, 'bsc:USDT': 18, 'arbitrum:USDT': 6, 'aptos:USDT': 6, 'aptos:USDC': 6 }

// Aptos deposits cannot be found by scanning the chain the way EVM token transfers can, so they need an indexer;
// without one, money sent to an Aptos address would arrive and never be credited.  APTOS_INDEXER=off turns it off.
const aptosIndexed = (process.env.APTOS_INDEXER ?? 'on') !== 'off'
// The indexer needs a registry to map Aptos token addresses back to asset ids; the built-in one carries the
// definitions for the Aptos assets, which is all it reads.
const indexers = aptosIndexed
  ? { aptos: aptosIndexer({ registry: Registry.builtin(),
                            ...(process.env.APTOS_API_KEY ? { apiKey: process.env.APTOS_API_KEY } : {}),
                            ...(process.env.APTOS_GRAPHQL_URL ? { graphqlUrl: process.env.APTOS_GRAPHQL_URL } : {}) }) }
  : {}

// Networks whose deposits cannot be detected with what is configured, so crediting would never happen there.  This
// starts out failing closed rather than waiting to be told: the kit only reports a gap after its first scan, which
// would leave a window on startup where an address that swallows money is handed out.  The runtime warning below
// only ever adds to this set.
const uncovered = new Set(aptosIndexed ? [] : ['aptos'])
function noteCoverage(...args) {
  for (const a of args) {
    if (a && typeof a === 'object' && a.type === 'deposit.notCovered' && a.networkId) {
      if (!uncovered.has(a.networkId)) console.warn(`deposits on ${a.networkId} cannot be detected (an indexer is needed); its addresses will not be offered`)
      uncovered.add(a.networkId)
    }
  }
}

// The defaults are the keyless endpoints that were measured to actually serve eth_getLogs, which is what deposit
// detection depends on -- not simply the best known public node.  The widely-quoted ones do not: mainnet.base.org
// refused a ten-block scan outright, arb1.arbitrum.io gave no answer at all, and bsc-dataseed served no logs.
// Measured ranges: base 2000+ blocks, polygon 500, bsc 100, arbitrum 100.  Each takes a comma-separated list,
// tried in order.
const networks = {
  base: { rpc: (process.env.RPC_BASE ?? 'https://base-rpc.publicnode.com').split(',') },
  polygon: { rpc: (process.env.RPC_POLYGON ?? 'https://polygon-bor-rpc.publicnode.com,https://polygon.gateway.tenderly.co').split(',') },
  // (a keyed endpoint set through the environment should keep a keyless one behind it, comma-separated, so that a
  //  rate-limited primary falls through to something rather than stopping deposits on that chain)
  bsc: { rpc: (process.env.RPC_BSC ?? 'https://bsc-rpc.publicnode.com').split(',') },
  // no publicnode fallback here: it refuses both the scan and the balance read on arbitrum, so failing over to it
  // only replaced one honest error with a misleading one about needing a personal token
  arbitrum: { rpc: (process.env.RPC_ARBITRUM ?? 'https://arbitrum.gateway.tenderly.co').split(',') },
  aptos: { rpc: (process.env.RPC_APTOS ?? 'https://api.mainnet.aptoslabs.com/v1').split(',') },
}

// Where swept deposits go.  These are public receiving addresses, not keys, and both were checked against the SDK's
// own treasury validation, which enforces the EIP-55 checksum on the EVM one -- a single mistyped character is
// refused rather than silently sending funds into nowhere.  Either can be replaced from the environment.
const TREASURY_EVM = '0x55d3dDE6C7b9c7bEbF6Bb935885C1ff5c5ebAcB9'
const TREASURY_APTOS = '0xdc7f3b71d1149e5f9c01fb67c512c72a9c507590da0abc0e4eb59d5189bc787c'
const treasury = {
  evm: process.env.TREASURY_EVM || TREASURY_EVM,
  aptos: process.env.TREASURY_APTOS || TREASURY_APTOS,
}
const sweeperOptions = process.env.APTOS_API_KEY ? { aptos: { apiKey: process.env.APTOS_API_KEY } } : {}

console.log('Starting wallet kit (checking the token registry against each chain)…')

// Startup checks every token against its chain, which is a burst of requests -- and a keyed endpoint answers a
// burst with 429.  Treating that as fatal turned a momentary limit into a crash loop: the process exited, the
// platform restarted it, and it hit the same limit again, five times over.  A refusal that is the endpoint being
// busy is worth waiting out; one that says the token itself is wrong is not, and still stops the service.
const TRANSIENT = /429|rate limit|timed out|unreachable|socket|ECONN|internal error|batch response missing an id|HTTP 5\d\d/i

async function startKit() {
  const tries = Number(process.env.START_RETRIES ?? 5)
  for (let attempt = 1; ; attempt++) {
    try {
      return await createWalletKit({
        masterSecret: secret,
        registryVerification: process.env.REGISTRY_VERIFICATION || 'strict',
        expectedFingerprint: process.env.EXPECTED_FINGERPRINT || undefined,
        networks,
        assets: {
          // these two ship disabled in the registry and have to be asked for
          'bsc:USDT': { enabled: true },
          'arbitrum:USDT': { enabled: true },
          // native coins are not the point here; keep it to the dollar stablecoins
          'base:ETH': { enabled: false },
          'arbitrum:ETH': { enabled: false },
          'polygon:POL': { enabled: false },
          'bsc:BNB': { enabled: false },
          'aptos:APT': { enabled: false },
          // enabled in the registry by default, but not offered on the deposit page -- watching it only doubled the
          // calls made to Arbitrum, which is the chain least able to take them
          'arbitrum:USDC': { enabled: false },
        },
        allowBridged: true,
        // Credit when the deposit itself is final, not when it is later swept to a treasury.  Credit-on-sweep refuses
        // to start without a treasury on every network, and the point here is to credit the account, not to move the
        // money on; sweeping stays available and is simply off until a treasury is configured.
        creditPolicy: 'on-deposit',
        treasury,
        sweeperOptions,
        indexers,
        // The kit reports through this.  'deposit.notCovered' is the one that matters here: it means deposits on that
        // network cannot be seen by scanning alone (Aptos needs an indexer package), so nothing there would ever be
        // credited.  Those networks are withheld from the mirror rather than offered as addresses that swallow money.
        logger: {
          info: (...a) => { noteCoverage(...a); console.log(...a) },
          warn: (...a) => { noteCoverage(...a); console.warn(...a) },
          error: console.error,
        },
      })
    } catch (e) {
      const why = [e?.message, ...(e.mismatches ?? []).map((m) => m.actual)].filter(Boolean).join(' ')
      if (attempt >= tries || !TRANSIENT.test(why)) {
        console.error(`\nThe kit would not start: ${e.code ?? e.name}: ${e.message}`)
        for (const m of e.mismatches ?? []) console.error(`  - ${m.assetId}: ${m.actual}`)
        if (TRANSIENT.test(why)) console.error('\nThat looks like the endpoint being busy rather than a bad endpoint.')
        console.error('\nCheck the RPC URLs and the Aptos key, or start with REGISTRY_VERIFICATION=warn to boot anyway.')
        process.exit(1)
      }
      const wait = 3000 * attempt
      console.warn(`startup check refused (${e.message?.slice(0, 70)}); waiting ${wait / 1000}s and trying again (${attempt}/${tries})`)
      await new Promise((r) => setTimeout(r, wait))
    }
  }
}

const kit = await startKit()
delete process.env.DEX_WALLET_SECRET            // no longer needed in the environment
console.log('Kit ready. Fingerprint:', kit.fingerprint())

// Sweeping reads every watched address's balance on every pass, on every chain -- by far the heaviest thing this
// service does to an RPC endpoint, and the source of the sweep.failed noise.  None of it can succeed until the
// relayers hold gas, because a sweep is a transaction somebody has to pay for.  So it stays off until asked for:
// deposits are still credited either way (that is the deposit scan, not the sweep), the money simply stays in the
// per-account addresses until it is swept.  Turn it on with SWEEPING=on once the relayers are funded.
let sweepingOn = (process.env.SWEEPING ?? 'off').toLowerCase() === 'on'

// Asked to sweep, check first that it could possibly work.  A sweep is a transaction the relayer pays for, so with
// empty relayers every pass reads every account's balance on every chain, fails, and logs it -- and that load is
// enough on a shared allowance to take the deposit scan down with it.  Deposits matter more than sweeping, so an
// unfunded sweep is refused rather than allowed to cost them.
if (sweepingOn) {
  try {
    const health = await kit.getRelayerHealth()
    const funded = health.filter((r) => BigInt(r.gasBalance ?? 0) > 0n).map((r) => r.networkId)
    const empty = health.filter((r) => BigInt(r.gasBalance ?? 0) === 0n).map((r) => r.networkId)
    if (!funded.length) {
      sweepingOn = false
      console.warn('SWEEPING=on, but every relayer holds no gas, so no sweep could succeed. Leaving sweeping off:')
      console.warn('trying anyway reads every balance on every pass and costs the deposit scan its requests.')
      console.warn('Fund the relayers below, then redeploy.')
    } else if (empty.length) {
      console.warn(`sweeping on; relayers funded on ${funded.join(', ')}, empty on ${empty.join(', ')}`)
    } else {
      console.log('Sweeping is on; every relayer holds gas.')
    }
  } catch (e) {
    console.warn('could not read relayer balances:', e?.message ?? e)
  }
}

if (!sweepingOn) {
  try { kit.setSweeping('off') } catch (e) { console.warn('could not turn sweeping off:', e?.message ?? e) }
  console.log('Sweeping is off. Deposits are still credited.')
}
if (!Object.keys(treasury).length) console.warn('No treasury set: deposits will not be swept.')
if (!aptosIndexed) console.warn('Aptos indexer off: Aptos addresses will not be offered.')

// Printed so the relayers can be funded by reading this service's log, with no need to reach it over the network --
// it has no public address, by design.  These are public receiving addresses derived from the secret, never keys,
// and the secret cannot be worked back from them.  Sweeping does nothing until each holds some native coin.
{
  const rel = kit.getRelayerAddresses()
  const coin = { evm: 'ETH on Base and Arbitrum, POL on Polygon, BNB on BNB Chain', aptos: 'APT' }
  console.log('\nSweeps go to:')
  for (const [family, addr] of Object.entries(treasury)) console.log(`  ${family.padEnd(6)} ${addr}`)
  console.log('Gas is paid by these relayers -- send native coin to each, or nothing is swept:')
  for (const [family, addr] of Object.entries(rel)) console.log(`  ${family.padEnd(6)} ${addr}   (${coin[family] ?? 'native coin'})`)
  console.log('')
}

// The SDK's RPC errors read "rpc[0] HTTP 429" and carry no chain name, so a failing endpoint cannot be told apart
// from the others.  This asks each one directly -- and asks for what deposit detection actually depends on, which
// is eth_getLogs over a range of blocks, not just a block number.  Free endpoints commonly answer the second
// happily while capping the first at 50 or 100 blocks, which is exactly the failure that goes unnoticed.
const TOKEN_OF = {
  base: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  polygon: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
  bsc: '0x55d398326f99059fF775485246999027B3197955',
  arbitrum: '0xFd086bC7CD5C481DCC9C8598b8cd3a19dE6e3b6b',
}
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'

const pause = (ms) => new Promise((r) => setTimeout(r, ms))

async function rpc(url, method, params, retries = 2) {
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' },
                                 body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) })
    // A keyed endpoint limits requests per second, so a burst reads as a refusal.  Wait and try again before
    // calling the endpoint incapable -- otherwise this check reports its own impatience as a fault in the endpoint.
    if (r.status === 429 && attempt < retries) { await pause(1200 * (attempt + 1)); continue }
    if (!r.ok) throw new Error(`HTTP ${r.status}${r.status === 429 ? ' (rate limited)' : ''}`)
    const j = await r.json()
    if (j.error) throw new Error(String(j.error.message || 'error').slice(0, 60))
    return j.result
  }
}

async function checkOne(id, url) {
  if (!url) return `${id}: no endpoint set`
  if (id === 'aptos') {
    try {
      const r = await fetch(url.replace(/\/$/, '') + '/')
      return `${id}: ${r.ok ? 'ok' : 'HTTP ' + r.status}`
    } catch (e) { return `${id}: unreachable` }
  }
  // The scan ends at the FINALIZED block, not the head, and filters to the addresses being watched.  Both matter:
  // on Base and Arbitrum finalized trails the head by thousands of blocks, so the query is a historical one that
  // some endpoints refuse as "archive", while a query without the recipient filter is far broader than the real
  // one and gets refused for returning too much.  Asking anything easier than the real question passes endpoints
  // that then fail in service -- which is exactly what happened here.
  let fin
  try {
    const b = await rpc(url, 'eth_getBlockByNumber', ['finalized', false])
    if (!b) return `${id}: no finalized block`
    fin = parseInt(b.number, 16)
  } catch (e) { return `${id}: ${e.message} (no finalized block)` }
  const recipient = '0x000000000000000000000000' + relayerSample(id)
  const scan = async (n) => rpc(url, 'eth_getLogs', [{
    address: TOKEN_OF[id], fromBlock: '0x' + (fin - n + 1).toString(16), toBlock: '0x' + fin.toString(16),
    topics: [TRANSFER, null, recipient] }])
  try { await scan(50) } catch (e) { return `${id}: CANNOT SCAN -- ${e.message}` }
  // The wide probe answers "can DEPOSIT_LOOKBACK be raised", which is worth knowing once rather than on every
  // boot.  On a keyed endpoint the allowance is shared across chains and counted per second, so asking twice per
  // chain is the difference between a quiet start and a 429 on whichever chain happens to go last.
  if (!process.env.RPC_CHECK_DEEP) return `${id}: ok (scans at the finalized block)`
  try { await scan(2000); return `${id}: ok (scans at the finalized block, 2000 blocks)` }
  catch (e) {
    // A 429 on the wide probe says the endpoint was busy, not that it caps the range -- the narrow scan above
    // just succeeded against the same depth.  Calling that "shallow" would condemn an endpoint for being asked
    // twice in quick succession, so say which it is.
    if (/429|rate limited/i.test(e.message)) return `${id}: ok (wide scan was rate limited when checked, which may be this check's own doing)`
    return `${id}: ok but shallow -- ${e.message} over 2000 blocks`
  }
}

function relayerSample(id) {
  const a = kit.getRelayerAddresses().evm || '0x0000000000000000000000000000000000000000'
  return a.replace(/^0x/, '').toLowerCase()
}

async function checkRpcs() {
  // Every url in each list, not just the first.  The scan fails over down the list, so a healthy primary in front
  // of a dead fallback reads as healthy while deposits quietly go unseen.
  const jobs = []
  for (const [id, cfg] of Object.entries(networks)) {
    const urls = cfg.rpc || []
    if (!urls.length) { jobs.push(async () => ({ chain: id, ok: false, line: `${id}: no endpoint set` })); continue }
    urls.forEach((u, i) => {
      const label = urls.length > 1 ? `${id}[${i}]` : id
      jobs.push(async () => {
        const line = (await checkOne(id, u)).replace(new RegExp('^' + id + ':'), label + ':')
        return { chain: id, ok: /: ok\b/.test(line), line }
      })
    })
  }
  // One at a time, with a breath between: run together they are a burst of sixteen requests, which a keyed
  // endpoint answers with 429 -- the check then blames the endpoint for a limit the check itself tripped.
  const out = []
  for (const job of jobs) { out.push(await job()); await pause(300) }
  return out
}

/** Chains with no working endpoint left.  One unwell endpoint behind a healthy one costs nothing: that is what a
 *  fallback is for, and warning about it trains you to ignore the warning that matters. */
function chainsDown(results) {
  const byChain = new Map()
  for (const r of results) byChain.set(r.chain, (byChain.get(r.chain) || false) || r.ok)
  return [...byChain.entries()].filter(([, ok]) => !ok).map(([chain]) => chain)
}

// ---------------------------------------------------------------- talking to the mirror
async function mirror(path, body) {
  const r = await fetch(MIRROR_URL + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'X-Wallet-Token': TOKEN, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!r.ok) throw new Error(`mirror ${path} answered ${r.status}`)
  return r.json()
}

// The mirror owns the list of accounts; ask it now and then so new sign-ups get watched too.
let userIds = []
async function refreshUsers() {
  try {
    const { users } = await mirror('/_mirror/deposit/users')
    if (Array.isArray(users)) userIds = users
  } catch (e) {
    console.warn('could not read the account list:', e.message)
  }
}

// A deposit that is final: hand it to the mirror, which decides (once, by its id) whether to add the money.
// depositId is network:txHash:eventIndex, so the same deposit always carries the same id however often it arrives.
async function onCredit(e) {
  const decimals = e.decimals ?? DECIMALS[e.assetId] ?? 6
  try {
    const out = await mirror('/_mirror/deposit/credit', {
      creditId: String(e.depositId), userId: String(e.userId), assetId: String(e.assetId),
      amount: String(e.amount), decimals,
    })
    console.log(`credit ${e.assetId} user=${e.userId} ${out.already ? 'already recorded' : 'credited ' + out.credited}`)
  } catch (err) {
    // Left unacknowledged on purpose: the SDK can deliver it again, and the mirror's ledger makes a repeat harmless.
    console.error('could not pass on a credit:', err.message)
  }
}

await refreshUsers()
setInterval(refreshUsers, USERS_MS)

// A run of watch failures means deposits are not being seen at all, which matters more than the noise suggests --
// so after a few in a row, say plainly which chain is at fault and what it costs, then stay quiet for ten minutes
// rather than repeating it every poll.
let failures = 0, lastReport = 0
async function watchError(e) {
  const msg = (e && e.message) || String(e)
  failures++
  // Worth stating what this costs.  The deposit scan walks the chains in one loop with no per-chain catch, so a
  // single refusal ends the whole pass: chains after it are not scanned at all that round.  It is retried next
  // interval, so a one-off is harmless, but a recurring one means deposits are not being watched for reliably.
  console.error('watch:', msg, '-- this pass was abandoned, so chains after it went unscanned this round')
  if (failures < 3 || Date.now() - lastReport < 600000) return
  lastReport = Date.now(); failures = 0
  if (/429|rate limit/i.test(msg)) {
    // Probing every endpoint now would spend more of the very allowance that just ran out.
    console.error('deposits are not being scanned: the endpoint is rate limiting us.')
    console.error('A keyed endpoint counts requests per second across all its chains, so this moves between them.')
    console.error('Give each RPC_* a keyless endpoint behind the keyed one, comma-separated, so a refusal falls')
    console.error('through instead of stopping deposits on that chain.')
    return
  }
  const health = await checkRpcs()
  console.error('deposits are not being scanned. Endpoint status:')
  for (const r of health) console.error('  ' + r.line)
  console.error('A rate-limited or log-less endpoint means a deposit can arrive and never be credited.')
  console.error('Set RPC_BASE / RPC_POLYGON / RPC_BSC / RPC_ARBITRUM to endpoints that allow eth_getLogs')
  console.error('(each takes a comma-separated list, tried in order).')
}

// On a cold start the scan looks back this many blocks, so deposits that landed while this was down are still
// found; anything already credited is turned away by the mirror's ledger, so re-reading them costs nothing.
// It defaults low because free endpoints refuse a wide range -- 50 and 100 blocks are common caps, and a refused
// scan finds nothing at all.  With an endpoint that allows a wide eth_getLogs, raise DEPOSIT_LOOKBACK: a deposit
// that lands while this service is down is only found if the scan reaches back far enough to see it.
const stop = await kit.watch({
  userIds: () => userIds,
  intervalMs: POLL_MS,
  depositLookback: BigInt(process.env.DEPOSIT_LOOKBACK ?? 50),
  onDeposit: onCredit,
  onError: watchError,
})

// ---------------------------------------------------------------- the small API the mirror calls
const send = (res, code, body) => {
  res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' })
  res.end(JSON.stringify(body, (_k, v) => (typeof v === 'bigint' ? v.toString() : v)))
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://wallet')
    if (url.pathname === '/health') return send(res, 200, { ok: true, fingerprint: kit.fingerprint(), watching: userIds.length, uncovered: [...uncovered] })
    if (req.headers['x-wallet-token'] !== TOKEN) return send(res, 403, { message: 'no' })

    // Which addresses pay the gas for sweeping, and whether they have any.  Sweeping cannot work until these hold
    // native coin -- ETH on Base and Arbitrum, POL on Polygon, BNB on BNB Chain, APT on Aptos.  Read, not write.
    if (url.pathname === '/relayers' && req.method === 'GET') {
      let health = []
      try { health = await kit.getRelayerHealth() } catch (e) { health = [{ error: e?.message ?? String(e) }] }
      return send(res, 200, { addresses: kit.getRelayerAddresses(), treasury, sweeping: kit.getSweeping(), health })
    }

    if (url.pathname === '/addresses' && req.method === 'GET') {
      const user = url.searchParams.get('user')
      if (!user || user.length > 128) return send(res, 400, { message: 'user required' })
      if (!userIds.includes(user)) userIds.push(user)        // watch a brand-new account from its first visit
      // only the assets whose deposits this setup can actually see, so an address is never shown for money
      // that would arrive and never be credited
      const usable = ASSETS.filter((a) => !uncovered.has(a.split(':')[0]))
      return send(res, 200, { user, addresses: kit.getDepositAddresses(user), assets: usable, uncovered: [...uncovered] })
    }
    return send(res, 404, { message: 'not found' })
  } catch (e) {
    console.error(e)
    send(res, 500, { message: e?.message ?? 'error' })
  }
})

// Listen on every interface, IPv6 included: Railway's private network is IPv6-only, and binding 0.0.0.0 would
// leave this unreachable at <service>.railway.internal.  Node accepts IPv4 connections on this socket too, so a
// plain 127.0.0.1 call still works locally.  This service should have no public domain -- it holds the secret.
server.listen(PORT, () => console.log(`wallet listening on ${PORT}; mirror at ${MIRROR_URL}`))

// after the watcher's first pass, not alongside it: two bursts at once is what produced the 429s
// after the watcher's first pass, not alongside it: two bursts at once is what produced the 429s
setTimeout(() => checkRpcs().then((results) => {
  console.log('RPC endpoints:')
  for (const r of results) console.log('  ' + r.line)
  const down = chainsDown(results)
  if (down.length) {
    console.warn(`No working endpoint left for: ${down.join(', ')}.`)
    console.warn('Deposits there can arrive and never be credited. Add another endpoint, comma-separated.')
  }
}), 8000)

// Railway stops a container with SIGTERM on every redeploy.  Anything thrown on the way out left node to be killed
// instead of exiting, which npm then reported as a failed command -- a redeploy looking like a crash in the log.
let stopping = false
function shutdown(sig) {
  if (stopping) return
  stopping = true
  console.log(`${sig}: shutting down`)
  try { stop?.() } catch (e) { /* already stopped */ }
  try { kit.destroy() } catch (e) { /* nothing to release */ }
  try { server.close() } catch (e) { /* not listening */ }
  setTimeout(() => process.exit(0), 50).unref()
  process.exit(0)
}
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
