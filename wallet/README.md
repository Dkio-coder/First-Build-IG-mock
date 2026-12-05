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
| `PORT` | defaults to 8787 |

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

## Sweeping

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
