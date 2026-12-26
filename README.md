# Ek Frame (এক ফ্রেম)

Photo frames for the days and causes people share. Choose a frame, place your photo, save it. Organisers publish their own frames and get a permanent link.

Photos are placed in the visitor's browser and never uploaded.

## Run it

Needs Node.js 22 or newer and PostgreSQL. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, then:

```bash
npm install
npm run dev
```

Tables are created on start. To make someone an admin, have them sign up, then run `npm run admin -- name@example.com`.

Opening `public/index.html` directly shows a demo with sample data and no accounts.

## Going live

`npm start` needs `DATABASE_URL`, `BASE_URL` (the https address) and `AUTH_SECRET`.

- `SMTP_URL` and `MAIL_FROM`: without them there are no email checks and nobody can reset a password.
- `IP_HEADER`: set it when the site runs behind a proxy or hosting platform. Without it every visitor looks like one address and shares one rate limit. Only name a header that the proxy itself overwrites.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: optional, for Google log in. Redirect address: `BASE_URL/api/auth/callback/google`.

## Works

- Sign up, log in, email check, change email, password reset and change, delete account
- Publish up to 8 frames per campaign, permanent link with a share picture, edit, pause, delete, daily visits and saves
- Public, link-only and private (code) campaigns
- Plans: Starter, Organiser, Institution. Limits are enforced on the server
- Institution: logo and colour on campaign pages, team members
- Emails for milestones and reports, with on and off switches
- Dashboard with totals, a 30 day chart, plan summary and what the next plan adds
- Results per campaign or all together: 7 days on Starter; up to a year on paid plans, with sources, devices, busiest hours, results by frame, each step from visit to share, and CSV download. Only totals are stored
- Settings: profile, email, password, devices, notifications, own data download
- Creator profiles with pictures, search, reports, contact messages, admin desk with site totals and search
- Emails 3 days before a plan ends and when it has ended (checked hourly while the server runs)
- English (default) and Bangla, light and night mode

## Taking payment

An organiser pays you directly, then sends the transaction number on `/plan`. An admin checks it under Admin, Plan requests and marks it received, which turns the plan on for a month or a year. Put your payment instructions in `PAY_NOTE`. Prices are `PRICES` in `server/app.js` and the matching `data-bdt` in `public/index.html`. The Institution plan is given by an admin under Creators.

## Backup

`npm run backup` saves a checked copy of the whole database in `BACKUP_DIR` (default `backups/`) and keeps the newest 14. It needs `pg_dump` of the same or a newer version than the database. Run it daily with your host's scheduler, and keep copies away from the server. They hold personal data.

Restore into an empty database:

```bash
pg_restore --no-owner --exit-on-error --dbname=postgres://user@host/empty_database backups/ek-frame-DATE.dump
```

## Not done yet

The full list, decisions and set up steps are in [NOTES.md](NOTES.md).


- Automatic payment through a gateway: needs a merchant account
- Prices are drafts, and the policies need legal review

## Files

| Path | Purpose |
|---|---|
| `server/` | Web server, accounts, frame checks; tables in `server/migrations/` |
| `public/index.html`, `style.css` | Page markup and design |
| `public/lang.js`, `pages-text.js` | Interface text; add a language here |
| `public/frames.js` | Built-in frame artwork and sample portraits |
| `public/app.js`, `pages.js` | Navigation, search, photo tool, other pages |
| `public/live.js` | Connects the pages to the server |

## Tests

`npm test`, `node tests/live.js` and `node tests/load.js` erase the database in `TEST_DATABASE_URL`, so point it at an empty one with "test" in its name. The browser checks need Playwright.

```bash
TEST_DATABASE_URL=postgres://localhost/ek_test npm test
```

`tests/live.js` walks the full flow in a browser. `tests/site.js`, `tests/nav.js` and `tests/pages.js` check the demo. `tests/load.js` measures how many requests the server handles.
