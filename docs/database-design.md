# Database design (Supabase / PostgreSQL)

Status: **built (phase 3, write-through)**. With `DATABASE_URL` set, Demo accounts, positions, orders, closures and the cash ledger are stored in
Supabase and survive a restart; without it the server works in memory exactly as before. The code is `store.py`, wired into `tradesvc.py`.
The schema is `db/schema.sql` (tested on PostgreSQL 16 and on Supabase, safe to run more than once): paste it into the Supabase SQL editor, or run it with psql.

What is stored and when:
- an account is written the first time it trades (browsing alone creates no rows); every deal, edit, close, stop or limit hit, trailing-stop move, order, expiry and fill is queued and written by one background thread in a single transaction;
- an account is read back once, the first time the visitor appears after a start; visitors who still have open positions or working orders are brought back at start-up so their stops keep running;
- **deal confirmations** are written with the deal (`deal_reports`); the ticket reads them from memory, and if one is missing (after a restart, or a deal taken by another server copy) from the database, with a few seconds' memory of misses so a polling ticket does not hammer it;
- **stream events** are written as they happen (`events`) and the last 10 minutes come back with the account after a restart, with the numbering intact, so a browser tab that was open during the restart misses nothing;
- **saved preferences** are written when changed and read back the first time a visitor needs them after a start; a change replaces its own key and keeps the others (a merge, not an overwrite);
- not stored on purpose: the shared fallback visitor `anon` (cookie-less requests);
- if the database cannot be read when a visitor first appears, that visitor works in memory only and nothing is written over their stored account.

## Why a database
- Demo accounts, positions and orders survive a server restart.
- More than one server copy can run (today the in-memory state forces exactly one).
- The trade history and a cash ledger exist, so every balance can be explained.
- Client Sentiment becomes one SQL function over real rows.

## What the Python server needs from Supabase
**One thing: the Postgres connection string**, not the API keys.
Project Settings > Database > Connection string > **Session pooler** (URI form), with your database password filled in.
Put it in `.env` / the host's environment as `DATABASE_URL`. Never commit it.

- Session pooler (port 5432 on the pooler host) suits our long-running server and works over IPv4.
- The Transaction pooler (port 6543) is for serverless hosts and cannot use prepared statements; we would only need it on Vercel-style hosting.
- The `anon` and `service_role` API keys are not used: the server talks to Postgres directly and never through Supabase's REST API.

## Security model
- All tables sit in their own schema, `trading`, which Supabase's API does not expose (it serves `public` only).
- Row Level Security is enabled on every table with no policies, and `anon` / `authenticated` have no rights: the API keys can read nothing.
- The server connects as the database owner, which bypasses RLS. That is why the connection string is the one secret that matters.

## Tables
| Table | Holds | Replaces (in `tradesvc.py` / `mockapi.py`) |
|---|---|---|
| `visitors` | one row per `mirror_sid` cookie (and an optional Supabase Auth `user_id` later) | the keys of `BOOKS` |
| `accounts` | funds (`cash`), deal and event counters, one per visitor and mode | `book['cash']`, `['seq']`, `['evseq']` |
| `positions` | open and closed positions: stop type, trailing distance and step, point size | `book['positions']` |
| `closures` | every full or partial close: level, reason (MANUAL / STOP / LIMIT), profit and loss, guaranteed-stop premium | new: trade history |
| `orders` | working orders and what became of them (WORKING / FILLED / CANCELLED / EXPIRED), time in force and expiry | `book['orders']` |
| `ledger` | every change to `cash`; `cash = start_balance + sum(amount)` | new: audit trail |
| `deal_reports` | confirmation read back by the ticket (deleted after a day) | `book['reports']` |
| `events` | stream events the browser polls (needed only with several server copies) | `book['events']` |
| `preferences` | settings a visitor changed, per mode and group | `PREFS` in `mockapi.py` |
| `users` | real, login-capable accounts: email (unique), password hash, name, country, phone, address, and `demo_created_at` (null until the practice account is asked for) | `auth.py` (replaces the in-memory `_PERSONAL` / `_CLAIMED_EMAILS` mockapi.py used to keep, which a restart wiped) |
| `email_otps` | the one-time code sent to an account's current email while a new one is pending confirmation | new |
| `verifications` | which proof documents (`identity`, `address`) an account has submitted | replaces the in-memory `_VERIFIED` mockapi.py used to keep |

Functions: `sentiment(epic)` (long/short now and over 1 hour / 1 day / 7 days / 30 days, replacing `tradesvc.sentiment`), `purge(days)` (housekeeping).

### Choices worth knowing
- **Deal ids are per account** (`DIAAAAB00000001` exists for every visitor), so the keys are `(account_id, deal_id)`, not `deal_id` alone.
- **Open and closed positions share a table** (`closed_at is null` means open), so history is a query, not a copy. A partial close lowers `size` and writes a `closures` row.
- **The sentiment data needs no extra table:** deals opened from orders and from the ticket both create `positions` rows.
- **Rules live in the database too:** a guaranteed or trailing stop must have a level, a trailing stop needs both distance and step, an order with an expiry needs a date, and a working order cannot have an end time. A bug in the app cannot store a nonsense row.
- **Prices are never stored.** Live profit, margin and equity are still worked out from current prices, as now.

## How trading changes with a database
Each action becomes one transaction that locks the account row (`select ... from accounts where id = $1 for update`), so two requests for the same visitor cannot interleave:
1. open: check margin, insert the position, bump `deal_seq`, write the report
2. close / stop / limit hit: update or close the position, insert a `closures` row, update `cash`, insert a `ledger` row
3. order fill: mark the order FILLED, insert the position
4. expiry: mark the order EXPIRED

The background checker (stops, trailing stops, expiry, fills) keeps its 3-second loop but reads open positions and working orders from the database. With more than one server copy, each pass should use `for update skip locked` so two copies never process the same account at once.

## Plan (smallest safe steps)
1. **Create the project and apply `db/schema.sql`** (Supabase SQL editor).
2. **Store layer** `store.py` with `MemoryStore` (today's behaviour) and `PgStore` (psycopg 3 with a small connection pool); `tradesvc.py` calls the store instead of touching dicts. If `DATABASE_URL` is unset the memory store is used, so nothing breaks without a database.
3. **Write-through first:** keep the in-memory copy as a cache, write every change to the database in the same step, load an account from the database on first use after a restart. One server copy, survives restarts.
4. **Database as the source of truth** for several copies (add the `events` table, `skip locked` sweeps).
5. Sentiment from `sentiment()`, history and statements from `closures` and `ledger`, preferences from `preferences`.

## Known limit
One server copy is still the intended setup. Reads of events and confirmations are served from the copy's own memory first, so two copies running side by side would not see each other's very latest events (writes are batched in the background, so they also land in the database a moment later). Running several copies safely needs one more step: the event poll reading from the database. Everything else in the schema already supports it.

## Things to decide or watch
- **Free tier pauses after about a week without activity** and must be restarted by hand. Either keep it warm (a scheduled ping), upgrade, or accept it for a demo.
- **Data volume:** `purge(30)` removes visitors not seen for 30 days, with everything they own. Scheduling it with pg_cron is a one-line command (in the schema file).
- **Real accounts (`auth.py` / table `users`):** sign-up creates one (hashed password, stdlib PBKDF2 -- no external auth dependency), and logging in checks it for real -- a placeholder session that accepted any email/password used to open MyIG. Once logged in, a visitor's `mirror_sid` cookie is replaced with a fixed value derived from the account id (`auth.sid_for_user`), so trading history, preferences and 2FA (all keyed by `sid`, all in this database already) come back the same from any browser, with no changes needed to `tradesvc.py`. `visitors.user_id` links the two.
- **Live account:** a visitor has one `accounts` row per mode, so Demo and Live are stored side by side (`mode = 'demo'` / `'live'`, each with its own `start_balance`, positions, orders and ledger). A Live account starts with `LIVE_START_BALANCE` (default 0) and trades only once it has funds; how funds get added is still to be decided.
