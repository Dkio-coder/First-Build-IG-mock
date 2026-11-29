# Welcome email after sign-up

When a visitor finishes the sign-up form (the six-step onboarding form: Profile, Contact, Personal, Finances, Experience, Account) the server sends
them a welcome email built from the sample you supplied: black banner, logo and Log in button, big heading, red button, your photo, the
Activated / Funded / Trading progress bar, a short list of next steps, and the "IG now available on TradingView" image at the foot.
The code is `welcome.py`; the hook is `_signup` in `mockapi.py`; the images are in `site/_ext/mirror.local/email/`.

## How it is triggered
1. Step 1 of the form (Next on the Profile page) creates an application. The server gives it its own id and remembers the first name, last name and email.
   The password the form sends is never read or stored.
2. The form's last step sends the whole application with `"completed": true`. That is the moment the email is queued.
3. The form is not delayed: the email is prepared and sent from a background thread, and what the form receives is unchanged.

## Turning it on
Nothing is sent until a provider and a sender are configured (environment variables, in `.env` locally or in Railway's Variables):

| Variable | Meaning |
|---|---|
| `EMAIL_FROM` | the sender, e.g. `Training Demo <welcome@your-domain.com>`. Its domain must be verified with your provider |
| `RESEND_API_KEY` | use Resend (https://resend.com). It is an HTTPS API, so it works on Railway's free and Hobby plans, which block SMTP |
| `SMTP_HOST`, `SMTP_PORT` (587), `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SECURE` (`starttls`, `ssl` or `none`) | any SMTP server instead (needs a Railway plan that allows SMTP) |
| `EMAIL_REPLY_TO` | optional reply address |
| `WELCOME_EMAIL=off` | switch the feature off |
| `WELCOME_MAX_PER_HOUR` | cap for the whole server (default 20) |
| `EMAIL_IMAGE_MODE` | `cid` (default: images attached to the email, always visible) or `url` (images linked on your site; some mail apps hide them until allowed) |

With Resend: create an account, add and verify your sending domain, create an API key, and set `RESEND_API_KEY` and `EMAIL_FROM` (an address on that domain).
Resend's test sender `onboarding@resend.dev` only delivers to the address you registered with, which is enough to try it.

The links in the email use `PUBLIC_ORIGIN` if it is set (your Vercel address), otherwise the address the visitor used.

## Safeguards (the form is public, so it could otherwise be used to send mail to strangers)
- one welcome email per address per 24 hours, and per application (also across restarts when the database is on)
- a cap per hour for the whole server
- the address is checked, and names are cleaned and escaped (no header or HTML injection)
- every message says it comes from an internal training demo, not IG, and that no real account was opened

## What is stored
With the database on, the table `trading.signups` holds application id, email, first and last name, country, and timestamps and a status
(`sent`, or why it was skipped or failed). No password. Rows are deleted after 30 days (`trading.purge`). Without a database the details live in memory for a day.

## Trying it without a mail account
Run any local SMTP recorder and point the server at it, e.g. `SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_SECURE=none EMAIL_FROM='Demo <welcome@example.com>'`,
then fill in the form's first step and POST the last step, or use `python3 tools/preview_welcome_email.py [first name] [origin] [out.html]` to see the email in a browser.

## Not covered
Delivery to real inboxes, spam-folder placement and how each mail app draws the message depend on your provider and domain setup (SPF / DKIM) and were not tested here.
