-- Internal training demo (unofficial copy, not IG): database schema for the Demo trading engine.
-- PostgreSQL 15+ / Supabase.  Safe to run more than once.
--
-- Everything lives in its own schema, `trading`, which Supabase's REST/GraphQL API does not expose (it only serves `public`).
-- Row Level Security is switched on for every table with no policies, so even if the schema were exposed the API keys could read nothing.
-- The Python server connects directly with the Postgres connection string (DATABASE_URL), which bypasses RLS.

create schema if not exists trading;
set search_path = trading, public;

-- ------------------------------------------------------------------------------------------------ who
-- A visitor is today's anonymous cookie (`mirror_sid`).  user_id is for later, if Supabase Auth logins are added.
create table if not exists visitors (
  sid          text primary key check (sid ~ '^[A-Za-z0-9_-]{1,64}$'),
  user_id      uuid,
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

-- One trading account per visitor and mode.  Only 'demo' trades today; 'live' is allowed so the same tables can serve it later.
create table if not exists accounts (
  id            bigint generated always as identity primary key,
  sid           text not null references visitors(sid) on delete cascade,
  mode          text not null default 'demo' check (mode in ('demo', 'live')),
  currency      char(3) not null default 'USD',
  start_balance numeric(18,2) not null default 20000 check (start_balance >= 0),
  cash          numeric(20,6) not null default 20000,           -- realised balance (funds); open profit and loss is worked out from live prices
  deal_seq      bigint not null default 0,                      -- counter behind deal ids (DIMIRR00001, DOMIRR00002 ...)
  event_seq     bigint not null default 0,                      -- counter behind stream events
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (sid, mode)
);

-- ------------------------------------------------------------------------------------------------ positions
-- Open and closed positions in one table: closed_at is null while open.  A partial close reduces `size` and writes a row in `closures`.
create table if not exists positions (
  account_id     bigint not null references accounts(id) on delete cascade,
  deal_id        text not null,
  epic           text not null,
  name           text not null,
  direction      text not null check (direction in ('BUY', 'SELL')),
  size           numeric(20,8) not null check (size > 0),
  open_level     numeric(20,8) not null,
  stop_level     numeric(20,8),
  limit_level    numeric(20,8),
  stop_type      text not null default 'NON_GUARANTEED' check (stop_type in ('NON_GUARANTEED', 'GUARANTEED', 'TRAILING')),
  trail_distance numeric(20,8) check (trail_distance is null or trail_distance > 0),   -- price units
  trail_step     numeric(20,8) check (trail_step is null or trail_step > 0),
  point_size     numeric(20,10) not null default 1 check (point_size > 0),             -- price units in one 'point'
  contract_size  numeric(20,8) not null check (contract_size > 0),
  quote_ccy      char(3) not null,
  kind           text not null,                                                        -- fx / crypto / shares / commodity / other (margin family)
  opened_at      timestamptz not null default now(),
  closed_at      timestamptz,
  primary key (account_id, deal_id),
  check ((stop_type = 'TRAILING') = (trail_distance is not null and trail_step is not null)),
  check (stop_type = 'NON_GUARANTEED' or stop_level is not null)                       -- guaranteed and trailing stops need a level
);
create index if not exists positions_open_idx   on positions (account_id) where closed_at is null;
create index if not exists positions_market_idx on positions (epic, opened_at);       -- client sentiment

-- Every close, full or partial: the trade history.
create table if not exists closures (
  id          bigint generated always as identity primary key,
  account_id  bigint not null,
  deal_id     text not null,
  epic        text not null,
  direction   text not null check (direction in ('BUY', 'SELL')),     -- direction of the position that was closed
  size        numeric(20,8) not null check (size > 0),
  open_level  numeric(20,8) not null,
  close_level numeric(20,8) not null,
  reason      text not null check (reason in ('MANUAL', 'STOP', 'LIMIT')),
  pnl_usd     numeric(20,6) not null,
  premium_usd numeric(20,6) not null default 0,                       -- guaranteed-stop premium, charged only when its stop triggers
  closed_at   timestamptz not null default now(),
  foreign key (account_id, deal_id) references positions (account_id, deal_id) on delete cascade
);
create index if not exists closures_account_idx on closures (account_id, closed_at desc);

-- ------------------------------------------------------------------------------------------------ working orders
create table if not exists orders (
  account_id      bigint not null references accounts(id) on delete cascade,
  deal_id         text not null,
  deal_reference  text,
  epic            text not null,
  name            text not null,
  direction       text not null check (direction in ('BUY', 'SELL')),
  order_type      text not null check (order_type in ('LIMIT', 'STOP')),
  size            numeric(20,8) not null check (size > 0),
  level           numeric(20,8) not null,
  stop_level      numeric(20,8),
  limit_level     numeric(20,8),
  stop_distance   numeric(20,8),                                      -- as entered, in points
  limit_distance  numeric(20,8),
  stop_type       text not null default 'NON_GUARANTEED' check (stop_type in ('NON_GUARANTEED', 'GUARANTEED', 'TRAILING')),
  trail_distance  numeric(20,8),
  trail_step      numeric(20,8),
  point_size      numeric(20,10) not null default 1 check (point_size > 0),
  contract_size   numeric(20,8) not null check (contract_size > 0),
  quote_ccy       char(3) not null,
  kind            text not null,
  time_in_force   text not null default 'GOOD_TILL_CANCELLED' check (time_in_force in ('GOOD_TILL_CANCELLED', 'GOOD_TILL_DATE', 'GOOD_FOR_DAY')),
  expires_at      timestamptz,
  status          text not null default 'WORKING' check (status in ('WORKING', 'FILLED', 'CANCELLED', 'EXPIRED')),
  created_at      timestamptz not null default now(),
  ended_at        timestamptz,
  filled_deal_id  text,                                               -- the position this order became
  primary key (account_id, deal_id),
  check ((time_in_force = 'GOOD_TILL_CANCELLED') = (expires_at is null)),
  check ((status = 'WORKING') = (ended_at is null))
);
create index if not exists orders_working_idx on orders (account_id) where status = 'WORKING';
create index if not exists orders_expiry_idx  on orders (expires_at) where status = 'WORKING' and expires_at is not null;

-- ------------------------------------------------------------------------------------------------ money trail
-- Every change to `cash`, so the balance can always be explained (and rebuilt: cash = start_balance + sum(amount)).
create table if not exists ledger (
  id            bigint generated always as identity primary key,
  account_id    bigint not null references accounts(id) on delete cascade,
  at            timestamptz not null default now(),
  kind          text not null,
  amount        numeric(20,6) not null,
  balance_after numeric(20,6) not null,
  deal_id       text,
  note          text
);
create index if not exists ledger_account_idx on ledger (account_id, at desc);
-- named explicitly so a later addition (a new kind) can drop and recreate it without needing to know Postgres's auto-generated name
alter table ledger drop constraint if exists ledger_kind_check;
alter table ledger add constraint ledger_kind_check check (kind in ('POSITION_CLOSED', 'STOP_PREMIUM', 'WITHDRAWAL', 'DEPOSIT', 'ADJUSTMENT', 'RESET'));

-- ------------------------------------------------------------------------------------------------ short-lived data
-- What the ticket reads back after a deal (confirmation / rejection).  Safe to delete after a day.
create table if not exists deal_reports (
  account_id     bigint not null references accounts(id) on delete cascade,
  deal_reference text not null,
  report         jsonb not null,
  created_at     timestamptz not null default now(),
  primary key (account_id, deal_reference)
);

-- Stream events the browser polls for.  Only needed when more than one server copy runs (one copy can keep these in memory).
create table if not exists events (
  account_id bigint not null references accounts(id) on delete cascade,
  seq        bigint not null,
  channel    text not null check (channel in ('OP', 'WO')),
  kind       text not null check (kind in ('Add', 'Delete')),
  body       jsonb not null,
  created_at timestamptz not null default now(),
  primary key (account_id, seq)
);
create index if not exists events_age_idx on events (created_at);

-- Ticket and platform settings a visitor changed (per account type and settings group).
create table if not exists preferences (
  sid        text not null references visitors(sid) on delete cascade,
  mode       text not null check (mode in ('demo', 'live')),
  grp        text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (sid, mode, grp)
);

-- Two-factor authentication (TOTP, RFC 6238 -- the standard behind Google Authenticator / Authy / Microsoft Authenticator) for a Live
-- account's withdrawals.  One secret per visitor; `active` only becomes true once the first code from the app has been confirmed, so a
-- row that only reached `start_activation` (scanned a QR code but never typed the confirming code) does NOT gate withdrawal.
create table if not exists live_2fa (
  sid          text primary key references visitors(sid) on delete cascade,
  secret       text not null,
  active       boolean not null default false,
  created_at   timestamptz not null default now(),
  activated_at timestamptz
);

-- Sign-ups waiting for, or having received, their welcome email.  Only what the email needs: no password is ever stored.
create table if not exists signups (
  application_id text primary key check (length(application_id) <= 64),
  email          text not null check (length(email) <= 254),
  first_name     text,
  last_name      text,
  country        text,
  created_at     timestamptz not null default now(),
  completed_at   timestamptz,
  welcomed_at    timestamptz,
  welcome_status text
);
create index if not exists signups_email_idx on signups (lower(email), welcomed_at);

-- ------------------------------------------------------------------------------------------------ real accounts
-- A real, login-capable account: created only by finishing sign-up, checked only by logging in.  Separate from `visitors`
-- (today's anonymous cookie) so the same person gets the same account back from any browser, once they log in again.
-- email is the login name; it is also how a changed email is re-checked for uniqueness before it is allowed to be saved.
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique check (length(email) <= 254),
  password_hash text not null,
  first_name    text,
  last_name     text,
  country       text,
  phone         text,
  address       jsonb,
  created_at    timestamptz not null default now(),
  -- when this account asked for its practice (Demo) account.  Null means it has none: a new account starts with the Live
  -- account only, and the Demo one exists from the moment MyIG's own "create demo account" panel is used, not before.
  demo_created_at timestamptz
);
alter table users add column if not exists demo_created_at timestamptz;
create index if not exists users_email_idx on users (lower(email));
alter table visitors drop constraint if exists visitors_user_id_fkey;
alter table visitors add constraint visitors_user_id_fkey foreign key (user_id) references users(id) on delete set null;

-- A short-lived code emailed to a user's current address, required before a requested change to that address takes effect.
create table if not exists email_otps (
  user_id    uuid primary key references users(id) on delete cascade,
  code_hash  text not null,
  new_email  text not null,
  expires_at timestamptz not null,
  attempts   int not null default 0,
  created_at timestamptz not null default now()
);

-- Which document kinds a user has submitted toward account verification ('identity', 'address').  Presence of a row means
-- submitted; nothing here ever marks a kind as reviewed or approved -- that is outside the scope of this demo.
create table if not exists verifications (
  user_id      uuid not null references users(id) on delete cascade,
  kind         text not null check (kind in ('identity', 'address')),
  submitted_at timestamptz not null default now(),
  primary key (user_id, kind)
);

-- What a client wrote to support from MyIG's help panel, and the reply the panel showed back.  Kept so the
-- conversation is still there on the next visit (and after a redeploy), rather than only for as long as the tab is open.
create table if not exists support_messages (
  id        bigserial primary key,
  user_id   uuid not null references users(id) on delete cascade,
  author    text not null check (author in ('client', 'support')),
  body      text not null check (length(body) <= 4000),
  sent_at   timestamptz not null default now()
);
create index if not exists support_messages_user_idx on support_messages (user_id, id);

-- Crypto deposits credited to a Live account.  credit_id is whatever the wallet SDK calls the event (the sweep
-- transaction hash, or network:txHash:eventIndex when crediting per deposit) and is the primary key, so the same
-- event arriving twice -- a retry, a restart, a duplicate webhook -- can only ever be written once.  The account is
-- topped up in the same transaction as the insert, and only when the insert actually happened.
create table if not exists crypto_credits (
  credit_id  text primary key,
  user_id    uuid not null references users(id) on delete cascade,
  asset_id   text not null,
  amount     numeric(78,0) not null,          -- base units, as the chain reports them
  decimals   int not null,
  usd        numeric(18,2) not null,          -- what was added to the Live account
  created_at timestamptz not null default now()
);
create index if not exists crypto_credits_user_idx on crypto_credits (user_id, created_at desc);

-- ------------------------------------------------------------------------------------------------ helpers
create or replace function touch_updated_at() returns trigger language plpgsql set search_path = trading, public as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists accounts_touch    on accounts;
create trigger accounts_touch    before update on accounts    for each row execute function touch_updated_at();
drop trigger if exists preferences_touch on preferences;
create trigger preferences_touch before update on preferences for each row execute function touch_updated_at();

-- Client Sentiment for one market: positions open now, and deals opened in the last hour / day / week / month (all visitors together).
create or replace function sentiment(p_epic text)
returns table (window_name text, longs bigint, shorts bigint) language sql stable set search_path = trading, public as $$
  select 'NOW', count(*) filter (where direction = 'BUY'), count(*) filter (where direction = 'SELL')
    from positions where epic = p_epic and closed_at is null
  union all
  select w.name, count(*) filter (where p.direction = 'BUY'), count(*) filter (where p.direction = 'SELL')
    from (values ('L1H', interval '1 hour'), ('L24H', interval '1 day'), ('L7D', interval '7 days'), ('L1M', interval '30 days')) as w(name, span)
    left join positions p on p.epic = p_epic and p.opened_at >= now() - w.span
   group by w.name
$$;

-- Housekeeping: drop old confirmations and events, and visitors (with everything they own) not seen for p_days.
create or replace function purge(p_days integer default 30) returns void language sql set search_path = trading, public as $$
  delete from deal_reports where created_at < now() - interval '1 day';
  delete from events       where created_at < now() - interval '10 minutes';
  delete from email_otps   where expires_at < now() - interval '1 day';
  delete from visitors     where last_seen_at < now() - make_interval(days => p_days);
  delete from signups      where created_at < now() - make_interval(days => p_days);
$$;
-- On Supabase this can run by itself:  select cron.schedule('trading-purge', '17 3 * * *', 'select trading.purge(30)');

-- ------------------------------------------------------------------------------------------------ lock it down
do $$
declare t text;
begin
  for t in select unnest(array['visitors','accounts','positions','closures','orders','ledger','deal_reports','events','preferences','signups','live_2fa',
                                'users','email_otps','verifications']) loop
    execute format('alter table trading.%I enable row level security', t);
  end loop;
  -- these roles exist on Supabase only; nothing in `trading` is meant for the API keys
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on schema trading from anon';
    execute 'revoke all on all tables in schema trading from anon';
    execute 'revoke all on all functions in schema trading from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on schema trading from authenticated';
    execute 'revoke all on all tables in schema trading from authenticated';
    execute 'revoke all on all functions in schema trading from authenticated';
  end if;
end $$;
