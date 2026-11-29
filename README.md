# First-Build-IG-mock

**An internal training demo. Unofficial. Not IG, not affiliated with or endorsed by IG.**
It is a local, static copy of the *look* of IG's website, MyIG dashboard and web trading platform, wired to a small Python mock server.
Nothing here connects to IG. Every page carries an "Internal training demo - unofficial copy, not IG" label. No real accounts, deals or money.

## Run it
```
cp .env.example .env      # optional: add Twelve Data / Finnhub keys for live prices
./serve.sh                # http://localhost:8080/en/
```
Sign in with any credentials, pick the Live or Demo account on the MyIG dashboard and open the platform.

## What is in here
| | |
|---|---|
| `serve.py`, `mockapi.py` | the server and the mock of IG's data APIs (recorded response shapes with the values blanked: `mock/routes.json`) |
| `store.py`, `db/schema.sql` | optional PostgreSQL / Supabase storage for the Demo accounts (set `DATABASE_URL`; see `docs/database-design.md`) |
| `welcome.py` | the welcome email sent when a visitor completes the sign-up form (optional: set `EMAIL_FROM` and `RESEND_API_KEY` or SMTP; see `docs/welcome-email.md`) |
| `pricesvc.py` | live prices from third-party sources (CoinGecko, Frankfurter / ECB, Twelve Data, Finnhub), not IG's prices |
| `tradesvc.py` | the Demo account: virtual deals and orders at those prices, one $20,000 book per visitor, kept in memory |
| `newssvc.py`, `sentimentsvc.py` | market news and client sentiment from public sources |
| `tools/` | extraction and patch scripts (`patch_local_env.py`), the streaming stand-in (`tools/mirror/ls-shim.js`), test probes |
| `site/` | the static copy of the site, the platform and their assets |

Live data comes from third parties under their own terms (CoinGecko, Frankfurter, Twelve Data, Finnhub, TradingView widgets, public RSS feeds); check them before wider use.
The Demo and Live accounts are simulations (`tradesvc.py`) with the same rules; every visitor has a separate book for each. Both are in US dollars and virtual: nothing connects to IG or to a payment provider. Demo starts with $20,000; a Live account starts with $0 and trades only once it has funds (`LIVE_START_BALANCE` sets a starting balance for trials; how funds are added is still to be decided). Simulated: market deals, working orders (limit / stop), stops (normal, guaranteed, trailing), limits, expiry (good till cancelled / date / day), margin, profit and loss, trading days and hours (`tradinghours.py`). A normal or trailing stop closes at the market price when its level is reached (so it can slip past the level), a guaranteed stop closes exactly at its level and costs a small premium only if triggered. Not simulated: overnight funding, commissions, spreads beyond the quoted bid / offer.

## Not in the repository
`.env` (API keys) and the HAR recordings the copy was extracted from (they contain session data). Rebuild with `tools/extract*.py` from your own recordings.
