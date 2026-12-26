# Ek Frame (এক ফ্রেম)

Photo frames for the days and causes people share. Choose a frame, place your photo, save it.

This is a working front-end prototype in plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to run it.

## What works

- Home, explore with search, campaign pages, campaign creator, pricing
- Photo placement: drag, zoom, rotate, name on frame, 1080×1080 PNG download. Photos stay in the browser.
- English (default) and Bangla, light and night mode

## Not connected yet

- Accounts: the log in and sign up screens send and store nothing
- Publishing: a campaign you create lasts until the page is reloaded
- Payments: the prices shown are drafts

## Files

| File | Purpose |
|---|---|
| `index.html` | Page markup |
| `style.css` | Design and both colour modes |
| `lang.js` | All interface text; add a language here |
| `frames.js` | Frame artwork and sample portraits |
| `app.js` | Navigation, search, photo tool |
| `tests/site.js`, `tests/nav.js` | Browser checks (need Playwright): `node tests/site.js` |
