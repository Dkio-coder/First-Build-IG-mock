// Test an RPC endpoint the way this service actually uses it, before trusting it with deposits.
//
//   node check-rpc.mjs arbitrum https://your-endpoint-here
//   node check-rpc.mjs base https://a,https://b          (a comma-separated list, as the env vars take)
//
// It asks the two questions that matter, and asks them the hard way:
//
//   1. a log scan ending at the FINALIZED block.  On Base and Arbitrum finalized trails the head by thousands of
//      blocks, so this is a historical query -- endpoints that serve recent blocks happily refuse it as "archive".
//   2. a token balance read at that same historical block, which is what sweeping does.
//
// An endpoint that answers eth_blockNumber tells you nothing; plenty do that and then refuse both of these.
// No key, no secret, nothing written: it only reads.

const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'
const SAMPLE = '9491af19a341924f62458a1d66006b2110330b93'      // any address; only the shape matters
const TOKEN = {
  base: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  polygon: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
  bsc: '0x55d398326f99059fF775485246999027B3197955',
  arbitrum: '0xFd086bC7CD5C481DCC9C8598b8cd3a19dE6e3b6b',
}

const [chain, list] = process.argv.slice(2)
if (!chain || !list || !TOKEN[chain]) {
  console.error('usage: node check-rpc.mjs <base|polygon|bsc|arbitrum> <url[,url...]>')
  process.exit(2)
}

async function rpc(url, method, params) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' },
                               body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) })
  if (!r.ok) throw new Error(`HTTP ${r.status}${r.status === 429 ? ' (rate limited)' : ''}`)
  const j = await r.json()
  if (j.error) throw new Error(String(j.error.message || 'error').slice(0, 90))
  return j.result
}

let anyGood = false
for (const url of list.split(',').map((u) => u.trim()).filter(Boolean)) {
  const host = url.split('//').pop().split('/')[0]
  console.log(`\n${host}`)
  let head, fin
  try { head = parseInt(await rpc(url, 'eth_blockNumber', []), 16) }
  catch (e) { console.log(`  unusable: ${e.message}`); continue }
  try {
    const b = await rpc(url, 'eth_getBlockByNumber', ['finalized', false])
    fin = parseInt(b.number, 16)
  } catch (e) { console.log(`  no finalized block: ${e.message}`); continue }
  console.log(`  head ${head}, finalized ${fin} (${head - fin} blocks back)`)

  const tag = '0x' + fin.toString(16)
  let logsOk = false, balOk = false
  for (const span of [50, 2000]) {
    try {
      await rpc(url, 'eth_getLogs', [{ address: TOKEN[chain], fromBlock: '0x' + (fin - span + 1).toString(16),
                                       toBlock: tag, topics: [TRANSFER, null, '0x000000000000000000000000' + SAMPLE] }])
      console.log(`  log scan over ${span} blocks: ok`)
      if (span === 50) logsOk = true
    } catch (e) { console.log(`  log scan over ${span} blocks: FAILS -- ${e.message}`) }
  }
  try {
    await rpc(url, 'eth_call', [{ to: TOKEN[chain], data: '0x70a08231' + '0'.repeat(24) + SAMPLE }, tag])
    console.log('  balance read at that block: ok')
    balOk = true
  } catch (e) { console.log(`  balance read at that block: FAILS -- ${e.message}`) }

  if (logsOk && balOk) { anyGood = true; console.log('  -> good for deposits and for sweeping') }
  else if (logsOk) { anyGood = true; console.log('  -> good for deposits; sweeping would fail') }
  else console.log('  -> not usable: deposits here would arrive and never be credited')
}
process.exit(anyGood ? 0 : 1)
