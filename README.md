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

- Sign up, log in, email check, password reset and change, delete account
- Publish a frame, permanent link with a share picture, pause, delete, daily visits and saves
- Creator profiles, search, reports, contact messages, admin review desk
- English (default) and Bangla, light and night mode

## Not done yet

- Payments and plan limits: prices are drafts
- Private or link-only campaigns, several frames per campaign, notification emails
- Privacy, terms and other policies are drafts and need legal review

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

`npm test` and `node tests/live.js` erase the database in `TEST_DATABASE_URL`, so point it at an empty one with "test" in its name. The browser checks need Playwright.

```bash
TEST_DATABASE_URL=postgres://localhost/ek_test npm test
```

`tests/live.js` walks the full flow in a browser. `tests/site.js`, `tests/nav.js` and `tests/pages.js` check the demo.
