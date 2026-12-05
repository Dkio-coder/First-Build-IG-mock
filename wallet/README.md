# Deposit wallet (separate service)

The deposit addresses the mirror shows come from here, not from the mirror itself: the `@dex-wallet` SDK is Node
only, and the master secret belongs in a process of its own. This service holds it; the mirror never sees it.

It does two things:

* answers `GET /addresses?user=<account id>` with that account's deposit addresses, derived from the secret;
* watches those accounts and, when a deposit is final, posts it to the mirror, which credits the Live account.

## Running it

Set these in the service's environment (Railway: Variables):

| Variable | What it is |
|---|---|
| `DEX_WALLET_SECRET` | the master secret. **Paste it into Railway's own variable editor, nowhere else.** |
| `MIRROR_URL` | where the mirror is reachable, e.g. `http://ig-mirror.railway.internal:8080` |
| `WALLET_TOKEN` | any long random string; set the *same* value on the mirror |
| `EXPECTED_FINGERPRINT` | optional; the service refuses to start if a different secret is loaded |
| `APTOS_API_KEY` | optional; an Aptos Labs key for the Aptos RPC |
| `TREASURY_EVM`, `TREASURY_APTOS` | optional; only to send sweeps somewhere other than the addresses built in. |
| `SWEEPING` | `on` to sweep deposits to the treasuries. Off by default; see below. |
| `RPC_BASE`, `RPC_POLYGON`, `RPC_BSC`, `RPC_ARBITRUM` | your own endpoints, comma-separated for failover. Without them the keyless defaults below are used. |
| `DEPOSIT_LOOKBACK` | how many blocks a cold start looks back. 50 by default; see below. |
| `WATCH_INTERVAL_MS` | how often deposits are scanned for. 60000 by default. |
| `RPC_CHECK_DEEP` | set to anything to also probe a 2000-block scan at startup (costs more requests). |
| `PORT` | defaults to 8787 |

These are read from this service's own environment and nowhere else. A `.env` file in the repository is for running
it on your own machine -- the deployed service never sees it, so anything set there has to be set again in the
hosting platform's variables.

On the mirror set `WALLET_URL` and the same `WALLET_TOKEN`. With either missing the mirror simply offers no crypto
deposits.

`WALLET_URL` is this service's address on Railway's private network: `http://<service-name>.railway.internal:8787`,
with `PORT=8787` set here so the port is a known one. **Do not give this service a public domain** -- it holds the
master secret, and the mirror is the only thing that needs to reach it.

Locally:

```bash
cd wallet && npm install
read -rs DEX_WALLET_SECRET && export DEX_WALLET_SECRET   # nothing echoes; press Enter
echo ${#DEX_WALLET_SECRET}                               # 66 for a 0x key -- the length only
MIRROR_URL=http://127.0.0.1:8080 WALLET_TOKEN=dev-token npm start
```

Write down the fingerprint it prints on the first run and set `EXPECTED_FINGERPRINT` from then on, so a wrong secret
stops the service instead of quietly handing out different addresses.

## RPC endpoints

Deposits are found by scanning logs (`eth_getLogs`) on each chain, so an endpoint that answers `eth_blockNumber`
is not necessarily good enough: free ones commonly cap a log scan at 50 or 100 blocks, or rate-limit it away. A
refused scan finds nothing, which looks exactly like no deposits having been made. The service checks each endpoint
at startup and prints what it found, so read that before trusting it with anything:

```
RPC endpoints:
  base: ok, logs to 500 blocks
  arbitrum: logs capped small -- eth_getLogs is limited to 0 - 50 blocks range
```

What an endpoint has to serve is narrower and harder than it looks. The scan ends at each chain's **finalized**
block, not its head, and on Base and Arbitrum finalized trails the head by around 4,000-5,000 blocks -- so the query
is a historical one, and endpoints that serve recent blocks happily refuse it as an "archive request". It also
filters to the addresses being watched, which makes it far narrower than a plain scan of a token's transfers. An
endpoint must be tested with both of those or the test passes while the real scan fails.

Measured against exactly that query:

| chain | default endpoint | result |
|---|---|---|
| base | `base-rpc.publicnode.com` | works |
| polygon | `polygon-bor-rpc.publicnode.com`, then `polygon.gateway.tenderly.co` | works |
| bsc | `bsc-rpc.publicnode.com` | works |
| arbitrum | `arbitrum.gateway.tenderly.co`, then `arbitrum-one-rpc.publicnode.com` | publicnode refuses it; tenderly serves it |

Infura, with a free key, was measured good on all four: it serves both the scan and the balance read at the
finalized block, including Arbitrum at ~4,000 blocks back, and answers a 10,000-block scan in about a second. It is
the only option tried that worked everywhere. Note that a provider's free tier is not automatically better:
Alchemy's caps `eth_getLogs` at a range of ten blocks.

A keyed endpoint usually limits requests per second as well as per day, so a burst of checks can come back 429 and
look like a fault in the endpoint. The startup check runs one endpoint at a time, waits between them, retries a 429
before judging, and starts after the first scan rather than alongside it -- without that it reported its own
impatience as a broken endpoint, on all four chains at once.

A keyed endpoint's allowance is usually counted per second and shared across every chain on the key, so the chain
that fails is simply whichever one went last -- it moves around, and reads like a fault on that chain when it is
not. Give each one a keyless endpoint behind the keyed one, comma-separated, so a refusal falls through rather than
stopping deposits there:

```
RPC_BASE     = https://base-mainnet.infura.io/v3/<key>,https://base-rpc.publicnode.com
RPC_POLYGON  = https://polygon-mainnet.infura.io/v3/<key>,https://polygon-bor-rpc.publicnode.com
RPC_BSC      = https://bsc-mainnet.infura.io/v3/<key>,https://bsc-rpc.publicnode.com
RPC_ARBITRUM = https://arbitrum-mainnet.infura.io/v3/<key>,https://arbitrum.gateway.tenderly.co
```

Each of those keyless fallbacks was measured to serve the real query on its chain.

Startup checks every token against its chain, which is itself a burst, and a keyed endpoint answers a burst with
429. That refusal is waited out and retried rather than treated as fatal -- without that it became a crash loop,
the process exiting and the platform restarting it into the same limit.

### Testing an endpoint before trusting it

```bash
node check-rpc.mjs arbitrum https://your-endpoint
```

It asks the two questions that matter -- a log scan ending at the finalized block, and a balance read at that same
historical block -- and says whether the endpoint is good for deposits, good for sweeping too, or unusable. An
endpoint that answers `eth_blockNumber` tells you nothing; plenty do and then refuse both of these.

`DEPOSIT_LOOKBACK` defaults to 50 blocks so the cold-start scan fits inside the tightest of those caps. That is only
a couple of minutes of history: a deposit that lands while this service is down is found only if the scan still
reaches it on the way back up, and this service restarts on every redeploy.

**With endpoints that allow a wide scan, raise it.** On Infura, 4000 is comfortable -- about fifteen minutes on
Arbitrum, which has the fastest blocks of the four, and longer on the rest. The scan is split into 2000-block
requests, so a wider lookback costs a few more requests on startup and nothing afterwards.

## Sweeping

**It is off unless you set `SWEEPING=on`, and even then it will not start with empty relayers.** A sweep is a
transaction the relayer pays for; with no gas every pass reads every account's balance on every chain, fails, and
on a shared RPC allowance takes the deposit scan down with it. Deposits matter more than sweeping, so the service
checks the relayer balances at startup and stays off if none of them hold gas, saying so.

**It is off unless you set `SWEEPING=on`.** Sweeping reads every watched address's balance on every pass, on every
chain -- by far the heaviest thing this service asks of an RPC endpoint -- and none of it can succeed until the
relayers hold gas, because a sweep is a transaction somebody has to pay for. Leaving it on while they are empty
produces a stream of `sweep.failed` and a great deal of pointless traffic.

Deposits are credited either way: that is the deposit scan, not the sweep. With sweeping off, the money simply
stays in each account's own address until you turn it on.

Swept deposits go to the treasuries built into `server.mjs`. Sweeping also needs gas, which the relayers pay, and
the relayer addresses come from the master secret -- so only this service can say what they are. **It prints them on
startup**, so read them from the deploy log:

```
Sweeps go to:
  evm    0x...
Gas is paid by these relayers -- send native coin to each, or nothing is swept:
  evm    0x...   (ETH on Base and Arbitrum, POL on Polygon, BNB on BNB Chain)
  aptos  0x...   (APT)
```

Send native coin to each. To see what they currently hold, open a shell on this service (`railway ssh`) and ask it
from inside -- it has no public address:

```bash
curl -s -H "X-Wallet-Token: $WALLET_TOKEN" http://127.0.0.1:$PORT/relayers
```

Deposits are credited whether or not sweeping works; without gas they simply stay in the per-account addresses.
