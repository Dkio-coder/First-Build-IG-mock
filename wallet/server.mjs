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
const POLL_MS = Number(process.env.WATCH_INTERVAL_MS ?? 30000)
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

const networks = {
  base: { rpc: (process.env.RPC_BASE ?? 'https://mainnet.base.org').split(',') },
  polygon: { rpc: (process.env.RPC_POLYGON ?? 'https://polygon-bor-rpc.publicnode.com').split(',') },
  bsc: { rpc: (process.env.RPC_BSC ?? 'https://bsc-dataseed.bnbchain.org').split(',') },
  arbitrum: { rpc: (process.env.RPC_ARBITRUM ?? 'https://arb1.arbitrum.io/rpc').split(',') },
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
let kit
try {
  kit = await createWalletKit({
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
  console.error(`\nThe kit would not start: ${e.code ?? e.name}: ${e.message}`)
  for (const m of e.mismatches ?? []) console.error(`  - ${m.assetId}: ${m.actual}`)
  console.error('\nCheck the RPC URLs and the Aptos key, or start with REGISTRY_VERIFICATION=warn to boot anyway.')
  process.exit(1)
}
delete process.env.DEX_WALLET_SECRET            // no longer needed in the environment
console.log('Kit ready. Fingerprint:', kit.fingerprint())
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

// On a cold start the scan looks back this many blocks, so deposits that landed while this was down are still
// found; anything already credited is turned away by the mirror's ledger, so re-reading them costs nothing.
const stop = await kit.watch({
  userIds: () => userIds,
  intervalMs: POLL_MS,
  depositLookback: BigInt(process.env.DEPOSIT_LOOKBACK ?? 5000),
  onDeposit: onCredit,
  onError: (e) => console.error('watch:', e?.message ?? e),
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

const shutdown = () => { try { stop?.() } catch {} ; kit.destroy(); server.close(); process.exit(0) }
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
