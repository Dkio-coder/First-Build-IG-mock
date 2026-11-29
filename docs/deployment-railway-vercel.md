# Backend on Railway, frontend on Vercel, database on Supabase

```
browser --> https://your-app.vercel.app
              |-- a file that exists in dist/ (pages, scripts, images, css)  -> served by Vercel's CDN
              '-- everything else (data calls, the platform page, MyIG, unknown pages) -> forwarded to Railway
                                                                                          |
                                                              Railway: python3 serve.py --> Supabase (DATABASE_URL)
```

The browser only ever talks to the Vercel address, so there is no cross-origin traffic and cookies work. The mirrored front end calls its backend with
relative URLs (`/nwtpdeal/...`, `/_mirror/...`), which is why the forwarding is needed and why the backend must be the same app as `serve.py`.

## 1. Railway: the backend only (no Railway database)
1. New Project > Deploy from GitHub repo. Railway finds the `Dockerfile`.
2. Settings > Networking > Generate Domain. Note it: `https://xxxx.up.railway.app`.
3. Settings > Deploy: replicas = 1, health check path `/en/`.
4. Variables (Railway sets `PORT` itself):
   - `DATABASE_URL`: your Supabase **Session pooler** connection string (Project Settings > Database > Connection string)
   - `PUBLIC_ORIGIN`: `https://your-app.vercel.app` (the Vercel address; add it after step 2, then redeploy)
   - `FINNHUB_KEY`, `TWELVEDATA_KEY`: optional
5. The deploy log should show `[store] database ready`. The Supabase tables already exist (`db/schema.sql`); nothing to create.

## 2. Vercel: the frontend
1. New Project > import the same repo. **Root Directory: the repository root** (leave it empty). Framework: Other.
   The settings come from `vercel.json`: build command `python3 tools/vercel_build.py`, output directory `dist`, no install step.
2. Edit `vercel.json` once: replace `REPLACE-WITH-YOUR-RAILWAY-DOMAIN.up.railway.app` with your Railway domain. Commit and push.
3. Optional environment variables in Vercel:
   - `PUBLIC_ORIGIN`: only if you use a custom domain; otherwise the build uses Vercel's own address automatically
   - `VERCEL_BUDGET_MB`: upload budget, default 85 (Hobby projects allow about 100 MB of uploaded files)
4. Deploy. Open `https://your-app.vercel.app/`.

## What the Vercel build does (`tools/vercel_build.py`)
- copies `site/` to `dist/`, smallest files first, until the budget is used; whatever does not fit is simply served by Railway
- points the platform's hostname tables and API address at the Vercel address (the server does the same when it serves a file itself)
- adds the "Internal training demo" label to every HTML page
- never puts these in `dist/` (Railway must answer them): `/web-platform/` (it checks which account was opened), the MyIG app (`/en/myig/...`), files without an extension

## Rehearse it on your machine first
```
export PUBLIC_ORIGIN=http://splittest.localhost:8081
python3 tools/vercel_build.py
PUBLIC_ORIGIN=$PUBLIC_ORIGIN ./serve.sh &                    # the backend, on 8080
python3 tools/split_rehearsal.py dist http://localhost:8080 8081   # a stand-in for Vercel
# open http://splittest.localhost:8081/en/  (browsers resolve *.localhost to this machine)
```
The rehearsal prints STATIC or PROXY for every request. Use the same address in a browser for the dashboard and the platform.

## Notes and limits
- Always give people the Vercel address. The Railway address works for the API but its pages would point back at the Vercel address.
- Keep one Railway replica (see `docs/database-design.md`, "Known limit").
- Vercel forwards to Railway with a 120 second limit per request; if Railway is down, Vercel answers `ROUTER_EXTERNAL_TARGET_ERROR` for everything that is not a static file.
- Never put `DATABASE_URL` or the price keys in the repo or in `vercel.json`: they belong in Railway's Variables.
- The Supabase free tier pauses after about a week without activity; a paused database shows up as accounts missing until you restart the project.
