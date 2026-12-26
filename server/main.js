import { serve } from '@hono/node-server';
import { getConnInfo } from '@hono/node-server/conninfo';
import { randomBytes } from 'node:crypto';
import { connect, migrate } from './db.js';
import { makeAuth, makeMailer } from './auth.js';
import { makeApp } from './app.js';

const e = process.env, live = e.NODE_ENV == 'production', port = +(e.PORT || 3000);
const baseURL = (e.BASE_URL || `http://localhost:${port}`).replace(/\/+$/, '');
if (live && (e.AUTH_SECRET || '').length < 32) throw new Error('AUTH_SECRET must be at least 32 characters');
if (live && !e.BASE_URL) throw new Error('BASE_URL is missing');
if (e.SMTP_URL && !e.MAIL_FROM) throw new Error('MAIL_FROM is missing');
const secret = e.AUTH_SECRET || randomBytes(32).toString('base64');

const pool = connect(e.DATABASE_URL);
await migrate(pool);
const mail = makeMailer({ smtp: e.SMTP_URL, from: e.MAIL_FROM });
if (!mail) console.warn('SMTP_URL is not set: password resets and email checks are off.');
if (!e.AUTH_SECRET) console.warn('AUTH_SECRET is not set: everyone is logged out when the server restarts.');
const google = e.GOOGLE_CLIENT_ID && e.GOOGLE_CLIENT_SECRET ? { clientId: e.GOOGLE_CLIENT_ID, clientSecret: e.GOOGLE_CLIENT_SECRET } : null;
const ipOf = c => e.IP_HEADER ? c.req.header(e.IP_HEADER) : getConnInfo(c).remote.address;
const app = await makeApp({ pool, auth: makeAuth({ pool, secret, baseURL, mail, google }), secret, payNote: e.PAY_NOTE || '', baseURL, mail, google, ipOf });
const server = serve({ fetch: app.fetch, port }, () => console.log(`Ek Frame is running at ${baseURL}`));
const hourly = () => { app.remind().catch(e => console.error('reminders failed:', e.message)); app.tidy().catch(e => console.error('clean up failed:', e.message)); };
hourly(); setInterval(hourly, 3600e3).unref();
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => server.close(() => pool.end().then(() => process.exit())));
