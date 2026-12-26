import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { secureHeaders } from 'hono/secure-headers';
import { readFile } from 'node:fs/promises';
import { compress } from 'hono/compress';
import { getCookie, setCookie } from 'hono/cookie';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { readAvatar, readFrame, readLogo, preview } from './frame.js';

const PUB = new URL('../public/', import.meta.url);
const TYPES = { js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8' };
const FILES = ['style.css', 'lang.js', 'live.js', 'pages-text.js', 'frames.js', 'pages.js', 'app.js'];
const PAGES = ['explore', 'create', 'pricing', 'how', 'faq', 'login', 'signup', 'about', 'contact', 'help', 'creators', 'privacy', 'terms', 'rules', 'copyright', 'report', 'guide', 'forgot', 'newpass', 'dashboard', 'stats', 'settings', 'admin', 'plan'];
const BUILTIN = ['bijoy', 'boishakh', 'rokto', 'milon', 'ekushey', 'eid', 'gach', 'nobin', 'shadhinota', 'puja', 'borodin', 'nobborsho', 'shitbostro', 'nari', 'somaborton', 'shikkhok'];
const CATS = ['national', 'festival', 'social', 'campus'], REASONS = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], TOPICS = ['coT1', 'coT2', 'coT3', 'coT4'];
const TODAY = `(now() at time zone 'Asia/Dhaka')::date`;
const SRC = ['facebook', 'messenger', 'whatsapp', 'instagram', 'search', 'site', 'direct', 'other'], DEV = ['phone', 'tablet', 'computer'], RANGE = [7, 30, 91, 364];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const text = (v, max) => { const s = typeof v == 'string' ? v.replace(/\u0000/g, '').trim() : ''; return s.length <= max ? s : null; };
const isMail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
// টাকায়, খসড়া দাম: pricing পেজের সঙ্গে মিলিয়ে রাখতে হবে
export const PRICES = { m: 299, y: 2990 };
const MAX_FRAMES = { starter: 1, organiser: 8, institution: 8 }, MILESTONES = [100, 500, 1000, 5000, 10000, 50000, 100000];
// মেয়াদ শেষ হলে নিজে থেকেই ফ্রি প্ল্যান
const PLAN = `case when u.plan <> 'starter' and (u."planUntil" is null or u."planUntil" > now()) then u.plan else 'starter' end`;
// OPEN: চালু, লুকানো নয়, আয়োজক স্থগিত নন। LISTED: তালিকায়ও দেখা যায়।
const OPEN = 'not c.paused and not c.hidden and not u.suspended', LISTED = `${OPEN} and c.visibility = 'public'`;
const COLS = `c.id, c.title, c.description as desc, c.category as c, c.owner_id as oid, u.name as oname, ${PLAN} = 'starter' as mark,
  array(select f.id from frame f where f.campaign_id = c.id order by f.pos, f.id) as fr,
  case when ${PLAN} = 'institution' then (select json_build_object('colour', b.colour, 'logo', b.logo is not null) from brand b where b.user_id = u.id) end as brand`;
const FROM = 'from campaign c join "user" u on u.id = c.owner_id';
// আয়োজক নিজে, অথবা প্রতিষ্ঠান প্ল্যানে তাঁর দলের সদস্য
const MANAGES = p => `(c.owner_id = ${p} or (${PLAN} = 'institution' and not u.suspended and exists (select 1 from team t where t.owner_id = c.owner_id and t.member_id = ${p})))`;

export async function makeApp({ pool, auth, secret, baseURL, mail, google, payNote = '', ipOf, limits = true }) {
  const app = new Hono(), q = async (sql, a) => (await pool.query(sql, a)).rows;
  const shell = await readFile(new URL('index.html', PUB), 'utf8');
  const files = Object.fromEntries(await Promise.all(FILES.map(async f => [f, await readFile(new URL(f, PUB))])));

  // সহজ সীমা: এক ঠিকানা থেকে ঘণ্টায় কতবার
  const hits = new Map(); let sweep = 0;
  // IPv6-এ একজনের হাতেই অসংখ্য ঠিকানা থাকে, তাই প্রথম অর্ধেক ধরে গোনা হয়
  const network = ip => { if (!ip?.includes(':') || ip.includes('.')) return ip; const [a, b] = ip.split('::'), x = a ? a.split(':') : [], y = b ? b.split(':') : []; return (b === undefined ? x : [...x, ...Array(Math.max(0, 8 - x.length - y.length)).fill('0'), ...y]).slice(0, 4).map(h => h.replace(/^0+(?=.)/, '')).join(':') + '::'; };
  const limited = (key, max) => {
    if (!limits) return false;
    const now = Date.now(), h = hits.get(key);
    if (now > sweep) { sweep = now + 60e3; for (const [k, v] of hits) if (v.end < now) hits.delete(k); }
    if (!h || h.end < now) { hits.set(key, { n: 1, end: now + 3600e3 }); return false; }
    return ++h.n > max;
  };
  const no = (c, code, status = 400) => c.json({ error: code }, status);

  app.onError((e, c) => { console.error(e); return c.json({ error: 'server' }, 500); });
  app.use(compress());
  app.use(secureHeaders({
    contentSecurityPolicy: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], fontSrc: ['https://fonts.gstatic.com'], imgSrc: ["'self'", 'blob:', 'data:'], connectSrc: ["'self'"], objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"] },
    strictTransportSecurity: baseURL.startsWith('https:') ? 'max-age=31536000' : false,
  }));
  // ডেটাবেস শূন্য অক্ষর নেয় না: এমন ঠিকানা নেই
  app.use(async (c, next) => /%00/.test(c.req.url) ? c.text('Not found', 404) : next());
  // বড় ফাইল শুধু লগ ইন করা আয়োজকের কাছ থেকে নেওয়া হয়, আর প্ল্যান অনুযায়ী
  const FORM = /^\/api\/(campaigns(\/[^/]+)?|brand|avatar)$/, size = (c, n) => bodyLimit({ maxSize: n, onError: c => no(c, 'big', 413) });
  app.use('/api/*', async (c, next) => {
    if (!FORM.test(c.req.path) || !['POST', 'PUT'].includes(c.req.method)) return size(c, 64 * 1024)(c, next);
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    return size(c, c.req.path == '/api/brand' ? 2e6 : c.req.path == '/api/avatar' ? 9e6 : u.plan == 'starter' && !u.teams.length ? 6 * 1024 * 1024 : 44 * 1024 * 1024)(c, next);
  });

  const withIp = c => { const h = new Headers(c.req.raw.headers); h.delete('x-ek-ip'); const ip = ipOf(c); if (ip) h.set('x-ek-ip', ip); return h; };
  app.on(['GET', 'POST'], '/api/auth/*', c => auth.handler(new Request(c.req.raw, { headers: withIp(c) })));

  // অন্য সাইট থেকে আসা বদলের অনুরোধ নেওয়া হয় না
  app.use('/api/*', async (c, next) => {
    if (!['GET', 'HEAD'].includes(c.req.method) && c.req.header('origin') != new URL(baseURL).origin) return no(c, 'origin', 403);
    c.set('ip', network(ipOf(c)) || 'unknown');
    c.header('Cache-Control', 'no-store');
    await next();
  });
  async function me(c) {
    if (c.get('me') !== undefined) return c.get('me');
    const s = await auth.api.getSession({ headers: c.req.raw.headers });
    const [u] = s ? await q(`select u.id, u.name, u.email, u."emailVerified" as verified, u.bio, u.role, ${PLAN} as plan, u.plan as had, u."planUntil" as until, u."mailMilestone" as mm, u."mailReport" as mr, (select at from avatar where user_id = u.id) as av,
      (select coalesce(json_agg(json_build_object('id', o.id, 'name', o.name)), '[]') from team t join "user" o on o.id = t.owner_id where t.member_id = u.id and not o.suspended and o.plan = 'institution' and (o."planUntil" is null or o."planUntil" > now())) as teams
      from "user" u where u.id = $1 and not u.suspended`, [s.user.id]) : [];
    c.set('me', u || null);
    return u || null;
  }
  const self = async u => {
    if (!u) return null;
    const [[order], invites, team, [brand], orders] = await Promise.all([
      q(`select cycle, amount, ref from plan_order where user_id = $1 and state = 'pending'`, [u.id]),
      !mail || u.verified ? q('select t.id::text, o.name from team t join "user" o on o.id = t.owner_id where t.email = $1 and t.member_id is null', [u.email]) : [],
      q('select t.id::text, t.email, t.member_id is not null as joined from team t where t.owner_id = $1 order by t.id', [u.id]),
      q('select colour, logo is not null as logo from brand where user_id = $1', [u.id]),
      q('select cycle, amount, state, created_at as at from plan_order where user_id = $1 order by created_at desc limit 12', [u.id])]);
    return { id: u.id, name: u.name, email: u.email, verified: u.verified, bio: u.bio || '', av: u.av, admin: u.role == 'admin', plan: u.plan, until: u.plan == 'starter' ? null : u.until, ended: u.plan == 'starter' && u.had != 'starter' ? u.until : null, orders, max: MAX_FRAMES[u.plan], mm: u.mm, mr: u.mr, teams: u.teams, order: order || null, invites, team, brand: brand || null };
  };
  const json = async c => { try { const b = await c.req.json(); return b && typeof b == 'object' ? b : {}; } catch { return {}; } };
  // নোটিফিকেশন: মেইল না গেলে মূল কাজ আটকায় না
  const notify = async (id, pref, subject, body) => {
    if (!mail) return;
    const [u] = await q(`select email from "user" where id = $1 and "emailVerified" and ($2::text is null or case $2 when 'mm' then "mailMilestone" else "mailReport" end)`, [id, pref]);
    if (u) mail(u.email, subject, body).catch(e => console.error('mail failed:', e.message));
  };

  // প্রাইভেট ক্যাম্পেইন: ঠিক কোড দিলে ওই ব্রাউজারে একটি স্বাক্ষর করা কুকি থাকে
  const seal = (id, code) => createHmac('sha256', secret).update(`open:${id}:${code}`).digest('base64url');
  const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length == y.length && timingSafeEqual(x, y); };
  // একটি ক্যাম্পেইন কে কতটা দেখতে পারেন: null, 'locked', 'open' বা 'manage'
  const look = async (c, id) => {
    const u = await me(c), [r] = await q(`select ${COLS}, c.visibility as vis, c.code, c.paused, c.hidden, ${OPEN} as open, ${MANAGES('$2')} as mine ${FROM} where c.id = $1`, [id, u?.id ?? '']);
    if (!r) return {};
    const { code, open, mine, paused, hidden, vis, ...pub } = r;
    if (mine || u?.role == 'admin') return { level: 'manage', mine, r: { ...pub, vis, paused, hidden, ...(mine && { code }) } };
    if (!open) return {};
    if (vis == 'private' && !same(getCookie(c, 'ek_' + id) ?? '', seal(id, code))) return { level: 'locked', code, r: { id, locked: true } };
    return { level: 'open', r: { ...pub, vis } };
  };

  app.get('/api/me', async c => c.json(await self(await me(c))));

  // সবার জন্য
  app.get('/api/campaigns', async c => {
    const s = text(c.req.query('q'), 80) || '', cat = c.req.query('c'), page = Math.min(500, Math.max(0, parseInt(c.req.query('page')) || 0));
    const like = '%' + s.replace(/[\\%_]/g, '\\$&') + '%';
    return c.json(await q(`select ${COLS} ${FROM} where ${LISTED} and ($1 = '%%' or c.title ilike $1 or c.description ilike $1 or u.name ilike $1) and ($2::text is null or c.category = $2) order by c.created_at desc, c.id limit 60 offset $3`, [like, CATS.includes(cat) ? cat : null, page * 60]));
  });
  app.get('/api/campaigns/:id', async c => { const { r } = await look(c, c.req.param('id')); return r ? c.json(r) : no(c, 'missing', 404); });
  app.post('/api/open/:id', async c => {
    const id = c.req.param('id');
    const { level, code } = await look(c, id);
    if (!level) return no(c, 'missing', 404);
    if (level == 'locked') {
      // শুধু ভুল কোড গোনা হয়: এক নেটওয়ার্কের অনেকে ঠিক কোড দিলে কেউ আটকায় না
      const good = same(text((await json(c)).code, 20) ?? '', code), wrong = hits.get('open' + id + c.get('ip'));
      if (limits && wrong?.n >= 30 && wrong.end > Date.now()) return no(c, 'slow', 429);
      if (!good) { limited('open' + id + c.get('ip'), 30); return no(c, 'code', 403); }
      setCookie(c, 'ek_' + id, seal(id, code), { httpOnly: true, sameSite: 'Lax', secure: baseURL.startsWith('https:'), path: '/', maxAge: 30 * 86400 });
    }
    return c.json({ ok: true });
  });
  app.get('/api/creators', async c => c.json(await q(`select u.id, u.name, u.bio, (select at from avatar where user_id = u.id) as av, (array_agg(c.id order by c.created_at desc))[1] as fc, (select f.id from frame f where f.campaign_id = (array_agg(c.id order by c.created_at desc))[1] order by f.pos, f.id limit 1) as ff ${FROM} where ${LISTED} group by u.id order by max(c.created_at) desc limit 60`)));
  app.get('/api/creators/:id', async c => {
    const id = c.req.param('id'), list = await q(`select ${COLS}, u.bio, (select at from avatar where user_id = u.id) as av ${FROM} where ${LISTED} and u.id = $1 order by c.created_at desc limit 60`, [id]);
    return list.length ? c.json({ id, name: list[0].oname, bio: list[0].bio || '', av: list[0].av, brand: list[0].brand, list: list.map(({ bio, av, ...r }) => r) }) : no(c, 'missing', 404);
  });
  // শেয়ারের ছবি বানানো ভারী কাজ, আর একটি ফ্রেম আইডির ছবি কখনো বদলায় না: শেষ ২০০টি মনে রাখা হয়
  const made = new Map(), shared = (png, n) => { let p = made.get(n); if (!p) { p = preview(png); p.catch(() => made.delete(n)); if (made.size >= 200) made.delete(made.keys().next().value); } made.delete(n); made.set(n, p); return p; };
  const image = async (c, col, type, map = x => x) => {
    const id = c.req.param('id'), n = parseInt(c.req.param('n')), { level, r } = await look(c, id);
    if (!level || level == 'locked' || !r.fr.includes(n)) return c.notFound();
    const [f] = await q(`select ${col} as b from frame where id = $1`, [n]);
    if (!f) return c.notFound();
    return c.body(await map(f.b, n), 200, { 'Content-Type': type, 'Cache-Control': level == 'open' && r.vis != 'private' ? 'public, max-age=300' : 'private, no-store' });
  };
  app.get('/f/:id/:n{[0-9]+\\.png}', c => image(c, 'png', 'image/png'));
  app.get('/s/:id/:n{[0-9]+\\.webp}', c => image(c, 'small', 'image/webp'));
  app.get('/og/:id/:n{[0-9]+\\.jpg}', c => image(c, 'png', 'image/jpeg', shared));
  // প্রোফাইল ছবি: যাঁর উন্মুক্ত ক্যাম্পেইন আছে তাঁরটা সবাই দেখেন, নিজেরটা সব সময়
  app.get('/a/:id', async c => {
    const id = c.req.param('id'), own = (await me(c))?.id == id, [r] = await q(`select a.img from avatar a where a.user_id = $1 and ($2 or exists (select 1 ${FROM} where u.id = $1 and ${LISTED}))`, [id, own]);
    return r ? c.body(r.img, 200, { 'Content-Type': 'image/webp', 'Cache-Control': own ? 'private, max-age=300' : 'public, max-age=300' }) : c.notFound();
  });
  app.get('/logo/:id', async c => {
    const [r] = await q(`select b.logo from brand b join "user" u on u.id = b.user_id where u.id = $1 and b.logo is not null and not u.suspended and ${PLAN} = 'institution'`, [c.req.param('id')]);
    return r ? c.body(r.logo, 200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300' }) : c.notFound();
  });

  app.post('/api/count/:id', async c => {
    if (limited('count' + c.get('ip'), 1200)) return no(c, 'slow', 429);
    const id = c.req.param('id'), b = await json(c), k = b.k, { level, r } = await look(c, id);
    if (!['visit', 'pick', 'save', 'share'].includes(k)) return no(c, 'fields');
    if (level != 'open') return c.json({ ok: true });
    const col = { visit: 'visits', save: 'saves' }[k], add = [];
    if (k == 'visit') add.push(['src', SRC.includes(b.src) ? b.src : 'other'], ['dev', DEV.includes(b.dev) ? b.dev : 'computer'], ['hour', null]);
    if (k == 'save') { if (r.fr.includes(b.frame)) add.push(['frame', String(b.frame)]); if (b.first === true) add.push(['step', 'made']); }
    if (k == 'pick' || k == 'share') add.push(['step', k]);
    if (col) await q(`insert into daily (campaign_id, day, ${col}) values ($1, ${TODAY}, 1) on conflict (campaign_id, day) do update set ${col} = daily.${col} + 1`, [id]);
    if (add.length) await q(`insert into tally (campaign_id, day, kind, key, n) select $1, ${TODAY}, x.kind, coalesce(x.key, extract(hour from now() at time zone 'Asia/Dhaka')::int::text), 1 from unnest($2::text[], $3::text[]) x(kind, key) on conflict (campaign_id, day, kind, key) do update set n = tally.n + 1`, [id, add.map(x => x[0]), add.map(x => x[1])]);
    if (col == 'saves' && mail) {
      const [{ n }] = await q('select sum(saves)::int as n from daily where campaign_id = $1', [id]), m = MILESTONES.findLast(x => n >= x);
      if (m && (await q('update campaign set milestone = $2 where id = $1 and milestone < $2 returning id', [id, m])).length)
        await notify(r.oid, 'mm', `Ek Frame: ${m} photos made / ${m}টি ছবি তৈরি হয়েছে`, `People have made ${m} photos with "${r.title}".\n"${r.title}" দিয়ে ${m}টি ছবি তৈরি হয়েছে।\n\n${baseURL}/stats/${id}`);
    }
    return c.json({ ok: true });
  });
  app.post('/api/reports', async c => {
    if (limited('report' + c.get('ip'), 20)) return no(c, 'slow', 429);
    const b = await json(c), detail = text(b.detail, 1000), email = text(b.email, 200), id = text(b.campaign, 80);
    if (!REASONS.includes(b.reason) || detail == null || email == null || (email && !isMail(email)) || !id) return no(c, 'fields');
    const { level, r } = await look(c, id);
    if (level != 'open' && level != 'manage') return no(c, 'missing', 404);
    await q('insert into report (campaign_id, reason, detail, email) values ($1, $2, $3, $4)', [id, b.reason, detail, email]);
    await notify(r.oid, 'mr', 'Ek Frame: a campaign was reported / ক্যাম্পেইন নিয়ে অভিযোগ এসেছে', `Someone reported "${r.title}". Our team will look at it. You do not need to do anything now.\n"${r.title}" নিয়ে একটি অভিযোগ এসেছে। আমাদের দল দেখবে। এখন আপনার কিছু করতে হবে না।`);
    return c.json({ ok: true });
  });
  app.post('/api/messages', async c => {
    if (limited('message' + c.get('ip'), 10)) return no(c, 'slow', 429);
    const b = await json(c), name = text(b.name, 80), email = text(b.email, 200), body = text(b.body, 1000);
    if (!TOPICS.includes(b.topic) || !name || !email || !isMail(email) || !body) return no(c, 'fields');
    await q('insert into message (topic, name, email, body) values ($1, $2, $3, $4)', [b.topic, name, email, body]);
    return c.json({ ok: true });
  });

  // আয়োজকের জন্য
  // ফরম পড়া ও যাচাই; owner = যাঁর নামে ক্যাম্পেইন, তাঁর প্ল্যানই খাটে
  const readForm = async (c, plan, had) => {
    let b; try { b = await c.req.parseBody({ all: true }); } catch { return { error: 'fields' }; }
    const one = k => Array.isArray(b[k]) ? b[k][0] : b[k], title = text(one('title'), 50), desc = text(one('desc'), 160), cat = one('cat'), vis = one('vis') || 'public';
    const code = vis == 'private' ? text(one('code'), 20) : null;
    if (!title || desc == null || !CATS.includes(cat) || !['public', 'link', 'private'].includes(vis)) return { error: 'fields' };
    if (vis == 'private' && (!code || code.length < 4)) return { error: 'shortcode' };
    if (vis != 'public' && plan == 'starter' && vis != had?.vis) return { error: 'plan', status: 403 };
    let order = []; // ফ্রেমের ক্রম: আগের ফ্রেমের আইডি, আর null মানে পরের নতুন ফাইল
    if (had) try { order = JSON.parse(one('keep') || '[]').filter((x, i, a) => x === null || (had.fr.includes(x) && a.indexOf(x) == i)); } catch { return { error: 'fields' }; }
    const keep = order.filter(x => x !== null);
    const files = [b.frame ?? []].flat();
    if (!keep.length && !files.length) return { error: 'need' };
    if (files.some(f => !(f instanceof File))) return { error: 'fields' };
    if (files.length && keep.length + files.length > MAX_FRAMES[plan]) return { error: plan == 'starter' ? 'plan' : 'many', status: 403 };
    if (files.some(f => f.size > 5 * 1024 * 1024)) return { error: 'big', status: 413 };
    const frames = [];
    for (const f of files) { const x = await readFrame(Buffer.from(await f.arrayBuffer())); if (x.error) return { error: x.error }; frames.push(x); }
    const slots = order.flatMap((x, i) => x === null ? [i] : []).slice(0, frames.length);
    while (slots.length < frames.length) slots.push(order.length + slots.length);
    return { title, desc, cat, vis, code, keep, at: keep.map(x => order.indexOf(x)), frames, slots };
  };
  const tx = async fn => { const db = await pool.connect(); let bad; try { await db.query('begin'); const r = await fn(db); await db.query('commit'); return r; } catch (e) { await db.query('rollback').catch(x => { bad = x; }); throw e; } finally { db.release(bad); } };
  const addFrames = async (db, id, { frames, slots }) => { for (const [i, f] of frames.entries()) await db.query('insert into frame (campaign_id, png, small, pos) values ($1, $2, $3, $4)', [id, f.png, f.small, slots[i]]); };
  app.post('/api/campaigns', async c => {
    const u = await me(c), as = c.req.query('as'), own = !as || as == u.id;
    if (mail && !u.verified) return no(c, 'verify', 403);
    if (!own && !u.teams.some(t => t.id == as)) return no(c, 'missing', 404);
    if (limited('publish' + u.id, 20)) return no(c, 'slow', 429);
    const b = await readForm(c, own ? u.plan : 'institution');
    if (b.error) return no(c, b.error, b.status);
    const hint = b.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-+$/, '');
    const id = (hint ? hint + '-' : '') + [...randomBytes(7)].map(x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
    await tx(async db => {
      await db.query('insert into campaign (id, owner_id, title, description, category, visibility, code) values ($1, $2, $3, $4, $5, $6, $7)', [id, own ? u.id : as, b.title, b.desc, b.cat, b.vis, b.code]);
      await addFrames(db, id, b);
    });
    return c.json((await look(c, id)).r, 201);
  });
  app.put('/api/campaigns/:id', async c => {
    const id = c.req.param('id'), { mine, r } = await look(c, id);
    if (!mine) return no(c, 'missing', 404);
    if (limited('publish' + (await me(c)).id, 60)) return no(c, 'slow', 429);
    const [{ plan }] = await q(`select ${PLAN} as plan from "user" u where u.id = $1`, [r.oid]), b = await readForm(c, plan, r);
    if (b.error) return no(c, b.error, b.status);
    await tx(async db => {
      await db.query('update campaign set title = $2, description = $3, category = $4, visibility = $5, code = $6 where id = $1', [id, b.title, b.desc, b.cat, b.vis, b.code]);
      await db.query('delete from frame where campaign_id = $1 and not (id = any($2))', [id, b.keep]);
      await db.query('update frame set pos = ($3::int[])[array_position($2::int[], id)] where campaign_id = $1', [id, b.keep, b.at]);
      await addFrames(db, id, b);
    });
    return c.json((await look(c, id)).r);
  });
  app.get('/api/mine', async c => {
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    return c.json(await q(`select ${COLS}, c.paused, c.hidden, c.visibility as vis, c.code, d.tv, d.ts ${FROM}
      cross join lateral (select coalesce(sum(visits), 0)::int as tv, coalesce(sum(saves), 0)::int as ts from daily where campaign_id = c.id) d
      where ${MANAGES('$1')} order by c.created_at desc`, [u.id]));
  });
  // ফলাফল: ফ্রি প্ল্যানে ৭ দিন, পেইড প্ল্যানে এক বছর পর্যন্ত আর বিস্তারিত
  app.get('/api/stats', async c => {
    const u = await me(c), one = c.req.query('id');
    if (!u) return no(c, 'login', 401);
    const list = await q(`select c.id, c.title, ${PLAN} as plan ${FROM} where ${MANAGES('$1')} and ($2::text is null or c.id = $2)`, [u.id, one || null]);
    if (one && !list.length) return no(c, 'missing', 404);
    const paid = (one ? list[0].plan : u.plan) != 'starter', want = +c.req.query('days'), n = paid ? RANGE.includes(want) ? want : 30 : 7, ids = list.map(x => x.id);
    const span = `campaign_id = any($1) and day > ${TODAY} - $2::int`, group = kind => q(`select key, sum(n)::int as n from tally where ${span} and kind = $3 group by key order by n desc`, [ids, n, kind]);
    const [days, [prev], [total], step, detail] = await Promise.all([
      q(`select g.d::date::text as day, coalesce(sum(d.visits), 0)::int as v, coalesce(sum(d.saves), 0)::int as s from generate_series(${TODAY} - $2::int + 1, ${TODAY}, interval '1 day') g(d) left join daily d on d.day = g.d::date and d.campaign_id = any($1) group by g.d order by g.d`, [ids, n]),
      q(`select coalesce(sum(visits), 0)::int as v, coalesce(sum(saves), 0)::int as s from daily where campaign_id = any($1) and day > ${TODAY} - 2 * $2::int and day <= ${TODAY} - $2::int`, [ids, n]),
      q('select coalesce(sum(visits), 0)::int as v, coalesce(sum(saves), 0)::int as s from daily where campaign_id = any($1)', [ids]),
      group('step'),
      paid ? Promise.all([group('src'), group('dev'), group('hour'), one ? group('frame') : [], one ? [] : q(`select c.id, c.title, sum(d.saves)::int as n from daily d join campaign c on c.id = d.campaign_id where d.campaign_id = any($1) and d.day > ${TODAY} - $2::int group by c.id having sum(d.saves) > 0 order by n desc limit 8`, [ids, n])]) : null]);
    const map = a => Object.fromEntries(a.map(x => [x.key, x.n])), st = map(step);
    return c.json({ id: one || '', n, days, prev, total, made: st.made || 0, detail: detail && { pick: st.pick || 0, share: st.share || 0, src: map(detail[0]), dev: map(detail[1]), hour: map(detail[2]), frame: map(detail[3]), top: detail[4] } });
  });
  // নিজের সব তথ্য এক ফাইলে
  app.get('/api/export', async c => {
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    const [campaigns, daily, tally, orders, team] = await Promise.all([
      q('select id, title, description, category, visibility, code, paused, created_at from campaign where owner_id = $1 order by created_at', [u.id]),
      q('select d.campaign_id, d.day::text, d.visits, d.saves from daily d join campaign c on c.id = d.campaign_id where c.owner_id = $1 order by 1, 2', [u.id]),
      q('select t.campaign_id, t.day::text, t.kind, t.key, t.n from tally t join campaign c on c.id = t.campaign_id where c.owner_id = $1 order by 1, 2', [u.id]),
      q('select cycle, amount, ref, state, created_at from plan_order where user_id = $1 order by created_at', [u.id]),
      q('select email from team where owner_id = $1', [u.id])]);
    return c.json({ profile: { name: u.name, email: u.email, about: u.bio || '', plan: u.plan, planUntil: u.until }, campaigns, daily, details: tally, orders, team }, 200, { 'Content-Disposition': 'attachment; filename="ek-frame-data.json"', 'Cache-Control': 'no-store' });
  });
  app.patch('/api/campaigns/:id', async c => {
    const u = await me(c), b = await json(c), id = c.req.param('id');
    if (!u) return no(c, 'login', 401);
    if (typeof b.paused != 'boolean') return no(c, 'fields');
    if (!(await look(c, id)).mine) return no(c, 'missing', 404);
    await q('update campaign set paused = $2 where id = $1', [id, b.paused]);
    return c.json({ ok: true });
  });
  app.delete('/api/campaigns/:id', async c => {
    const id = c.req.param('id');
    if (!await me(c)) return no(c, 'login', 401);
    if (!(await look(c, id)).mine) return no(c, 'missing', 404);
    await q('delete from campaign where id = $1', [id]);
    return c.json({ ok: true });
  });

  // প্ল্যান, ব্র্যান্ড, দল, পছন্দ
  for (const p of ['/api/orders', '/api/prefs', '/api/brand', '/api/team', '/api/avatar']) app.use(p, async (c, next) => await me(c) ? next() : no(c, 'login', 401));
  app.post('/api/orders', async c => {
    const u = await me(c), b = await json(c), ref = text(b.ref, 60);
    if (!Object.hasOwn(PRICES, b.cycle ?? '') || ref == null) return no(c, 'fields');
    if (mail && !u.verified) return no(c, 'verify', 403);
    if (limited('order' + u.id, 20)) return no(c, 'slow', 429);
    await q(`insert into plan_order (user_id, cycle, amount, ref) values ($1, $2, $3, $4) on conflict (user_id) where state = 'pending' do update set cycle = excluded.cycle, amount = excluded.amount, ref = excluded.ref`, [u.id, b.cycle, PRICES[b.cycle], ref]);
    return c.json({ ok: true });
  });
  app.delete('/api/orders', async c => { await q(`update plan_order set state = 'cancelled' where user_id = $1 and state = 'pending'`, [(await me(c)).id]); return c.json({ ok: true }); });
  app.post('/api/prefs', async c => {
    const b = await json(c);
    if (typeof b.mm != 'boolean' || typeof b.mr != 'boolean') return no(c, 'fields');
    await q('update "user" set "mailMilestone" = $2, "mailReport" = $3 where id = $1', [(await me(c)).id, b.mm, b.mr]);
    return c.json({ ok: true });
  });
  app.post('/api/avatar', async c => {
    const u = await me(c);
    if (limited('avatar' + u.id, 30)) return no(c, 'slow', 429);
    let b; try { b = await c.req.parseBody(); } catch { return no(c, 'fields'); }
    const img = b.img instanceof File && b.img.size ? await readAvatar(Buffer.from(await b.img.arrayBuffer())) : null;
    if (!img) return no(c, 'badlogo');
    await q('insert into avatar (user_id, img) values ($1, $2) on conflict (user_id) do update set img = excluded.img, at = excluded.at', [u.id, img]);
    return c.json({ ok: true });
  });
  app.delete('/api/avatar', async c => { await q('delete from avatar where user_id = $1', [(await me(c)).id]); return c.json({ ok: true }); });
  app.post('/api/brand', async c => {
    const u = await me(c);
    if (u.plan != 'institution') return no(c, 'plan', 403);
    if (limited('brand' + u.id, 60)) return no(c, 'slow', 429);
    let b; try { b = await c.req.parseBody(); } catch { return no(c, 'fields'); }
    const colour = String(b.colour || '').toLowerCase(), file = b.logo instanceof File && b.logo.size ? b.logo : null;
    if (!/^#[0-9a-f]{6}$/.test(colour)) return no(c, 'fields');
    const logo = file && await readLogo(Buffer.from(await file.arrayBuffer()));
    if (file && !logo) return no(c, 'badlogo');
    await q('insert into brand (user_id, colour, logo) values ($1, $2, $3) on conflict (user_id) do update set colour = excluded.colour, logo = case when $4 then null else coalesce(excluded.logo, brand.logo) end', [u.id, colour, logo, b.drop == '1']);
    return c.json({ ok: true });
  });
  app.post('/api/team', async c => {
    const u = await me(c), b = await json(c), id = /^\d{1,18}$/.test(b.id) ? b.id : null;
    if (b.act == 'add') {
      const email = text(b.email, 200)?.toLowerCase();
      if (u.plan != 'institution') return no(c, 'plan', 403);
      if (!email || !isMail(email) || email == u.email) return no(c, 'fields');
      if ((await q('select count(*)::int as n from team where owner_id = $1', [u.id]))[0].n >= 10) return no(c, 'teamfull');
      const r = await q('insert into team (owner_id, email) values ($1, $2) on conflict do nothing returning id', [u.id, email]);
      if (r.length && mail && !limited('invite' + u.id, 20)) mail(email, 'Ek Frame: you are invited to a team / দলে আমন্ত্রণ', `${u.name} invited you to manage their campaigns on Ek Frame. Log in or sign up with this email, then open Settings.\n${u.name} তাঁদের ক্যাম্পেইন পরিচালনায় আপনাকে আমন্ত্রণ জানিয়েছেন। এই ইমেইলে লগ ইন বা সাইন আপ করে সেটিংস খুলুন।\n\n${baseURL}/settings`).catch(e => console.error('mail failed:', e.message));
      return c.json({ ok: true });
    }
    let r = [];
    if (id && b.act == 'accept' && (!mail || u.verified)) r = await q('update team set member_id = $2 where id = $1 and email = $3 and member_id is null returning id', [id, u.id, u.email]);
    if (id && b.act == 'remove') r = await q('delete from team where id = $1 and (owner_id = $2 or member_id = $2 or (email = $3 and member_id is null)) returning id', [id, u.id, u.email]);
    if (b.act == 'leave') r = await q('delete from team where owner_id = $1 and member_id = $2 returning id', [text(b.id, 80), u.id]);
    return r.length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });

  // অ্যাডমিন
  app.use('/api/admin', async (c, next) => { const u = await me(c); if (u?.role != 'admin') return no(c, 'missing', 404); await next(); });
  app.get('/api/admin', async c => {
    const like = '%' + (text(c.req.query('q'), 80) || '').replace(/[\\%_]/g, '\\$&') + '%';
    const [reports, campaigns, users, messages, orders, [sum], days] = await Promise.all([
      q(`select r.id::text, r.reason, r.detail, r.email, r.state, c.id as cid, c.title, array(select f.id from frame f where f.campaign_id = c.id order by f.pos, f.id) as fr ${FROM} join report r on r.campaign_id = c.id order by r.state = 'open' desc, r.created_at desc limit 100`),
      q(`select ${COLS}, c.hidden, c.paused ${FROM} where c.title ilike $1 or u.name ilike $1 or u.email ilike $1 order by c.created_at desc limit 100`, [like]),
      q(`select u.id, u.name, u.email, u.role, u.suspended, ${PLAN} as plan, u."planUntil" as until from "user" u where u.name ilike $1 or u.email ilike $1 order by u."createdAt" desc limit 100`, [like]),
      q('select id::text, topic, name, email, body, done from message order by done, created_at desc limit 100'),
      q(`select o.id::text, o.cycle, o.amount, o.ref, o.state, u.name, u.email from plan_order o join "user" u on u.id = o.user_id where u.name ilike $1 or u.email ilike $1 or o.ref ilike $1 order by o.state = 'pending' desc, o.created_at desc limit 100`, [like]),
      q(`select (select count(*)::int from "user") as users, (select count(*)::int from "user" where "createdAt" > now() - interval '30 days') as fresh,
        (select count(*)::int ${FROM} where ${OPEN}) as live, (select count(*)::int from "user" u where ${PLAN} <> 'starter') as paying,
        (select coalesce(sum(amount), 0)::int from plan_order where state = 'paid' and (paid_at at time zone 'Asia/Dhaka') >= date_trunc('month', now() at time zone 'Asia/Dhaka')) as income,
        (select count(*)::int from plan_order where state = 'pending') as orders, (select count(*)::int from report where state = 'open') as reports, (select count(*)::int from message where not done) as messages`),
      q(`select g.d::date::text as day, coalesce(sum(d.visits), 0)::int as v, coalesce(sum(d.saves), 0)::int as s from generate_series(${TODAY} - 29, ${TODAY}, interval '1 day') g(d) left join daily d on d.day = g.d::date group by g.d order by g.d`)]);
    return c.json({ reports, campaigns, users, messages, orders, sum, days });
  });
  const ACT = {
    keep: id => q(`update report set state = 'kept' where id = $1::bigint returning id`, [id]),
    remove: async id => { const r = await q(`update report set state = 'removed' where id = $1::bigint returning campaign_id`, [id]); if (r.length) await q('update campaign set hidden = true where id = $1', [r[0].campaign_id]); return r; },
    reopen: async id => {
      const r = await q(`with old as (select id, state from report where id = $1::bigint) update report r set state = 'open' from old where r.id = old.id returning r.campaign_id, old.state`, [id]);
      if (r[0]?.state == 'removed') await q(`update campaign set hidden = false where id = $1 and not exists (select 1 from report where campaign_id = $1 and state = 'removed')`, [r[0].campaign_id]);
      return r;
    },
    hide: id => q('update campaign set hidden = true where id = $1 returning id', [id]),
    show: id => q('update campaign set hidden = false where id = $1 returning id', [id]),
    suspend: async id => { const r = await q(`update "user" set suspended = true where id = $1 and role <> 'admin' returning id`, [id]); if (r.length) await q('delete from "session" where "userId" = $1', [id]); return r; },
    restore: id => q('update "user" set suspended = false where id = $1 returning id', [id]),
    done: id => q('update message set done = true where id = $1::bigint returning id', [id]),
    // টাকা মিলিয়ে দেখার পর: মেয়াদ চলমান থাকলে তার শেষ থেকে বাড়ে
    paid: async id => {
      const r = await tx(async db => {
        const { rows: [o] } = await db.query(`update plan_order set state = 'paid', paid_at = now() where id = $1::bigint and state = 'pending' returning user_id, cycle`, [id]);
        if (!o) return [];
        return (await db.query(`update "user" u set "planUntil" = case when ${PLAN} = 'institution' then u."planUntil" else greatest(now(), case when ${PLAN} = 'organiser' then u."planUntil" end) + $2::interval end, plan = case when ${PLAN} = 'institution' then plan else 'organiser' end where u.id = $1 returning u.id`, [o.user_id, o.cycle == 'y' ? '1 year' : '1 month'])).rows;
      });
      if (r.length) await notify(r[0].id, null, 'Ek Frame: your plan is active / আপনার প্ল্যান চালু হয়েছে', `Your Organiser plan is active.\nআপনার আয়োজক প্ল্যান চালু হয়েছে।\n\n${baseURL}/plan`);
      return r;
    },
    unpaid: id => q(`update plan_order set state = 'cancelled' where id = $1::bigint and state = 'pending' returning id`, [id]),
    // উপহার বা হাতে দেওয়া এক মাস
    month: id => q(`update "user" u set plan = 'organiser', "planUntil" = greatest(now(), case when ${PLAN} = 'organiser' then u."planUntil" end) + interval '1 month' where id = $1 and ${PLAN} <> 'institution' returning id`, [id]),
    institution: id => q(`update "user" set plan = 'institution', "planUntil" = null where id = $1 returning id`, [id]),
    starter: id => q(`update "user" set plan = 'starter', "planUntil" = null where id = $1 returning id`, [id]),
    undone: id => q('update message set done = false where id = $1::bigint returning id', [id]),
  };
  app.post('/api/admin', async c => {
    const b = await json(c), numeric = ['keep', 'remove', 'reopen', 'done', 'undone', 'paid', 'unpaid'].includes(b.act);
    if (!Object.hasOwn(ACT, b.act ?? '') || typeof b.id != 'string' || (numeric && !/^\d{1,18}$/.test(b.id))) return no(c, 'fields');
    return (await ACT[b.act](b.id)).length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });
  // প্রতি ঘণ্টায় চলে: মেয়াদ শেষের ৩ দিন আগে আর শেষ হলে একবার করে জানায়
  app.remind = async () => {
    const soon = await q(`update "user" set "warnedFor" = "planUntil" where plan = 'organiser' and "planUntil" between now() and now() + interval '3 days' and "warnedFor" is distinct from "planUntil" returning id`);
    const over = await q(`update "user" set "endedFor" = "planUntil" where plan = 'organiser' and "planUntil" between now() - interval '3 days' and now() and "endedFor" is distinct from "planUntil" returning id`);
    for (const x of soon) await notify(x.id, null, 'Ek Frame: your plan ends soon / আপনার প্ল্যানের মেয়াদ শেষ হচ্ছে', `Your Organiser plan ends within 3 days. Extend it to keep detailed results and photos without our mark.\nআপনার আয়োজক প্ল্যানের মেয়াদ ৩ দিনের মধ্যে শেষ হবে। বিস্তারিত ফলাফল ও চিহ্নছাড়া ছবি রাখতে মেয়াদ বাড়ান।\n\n${baseURL}/plan`);
    for (const x of over) await notify(x.id, null, 'Ek Frame: your plan has ended / আপনার প্ল্যানের মেয়াদ শেষ', `Your Organiser plan has ended. Your campaigns and links still work, and your results are kept.\nআপনার আয়োজক প্ল্যানের মেয়াদ শেষ। ক্যাম্পেইন ও লিংক আগের মতোই চলবে, ফলাফলও রাখা আছে।\n\n${baseURL}/plan`);
  };
  // প্রতি ঘণ্টায় চলে: মেয়াদ শেষ হওয়া লগ ইন ও লিংকের তথ্য মোছে
  app.tidy = async () => {
    await q('delete from "session" where "expiresAt" < now()');
    await q('delete from "verification" where "expiresAt" < now()');
    await q('delete from "rateLimit" where "lastRequest" < $1', [Date.now() - 86400e3]);
  };
  app.all('/api/*', c => no(c, 'missing', 404));

  // পেজ
  app.get('/health', async c => { await q('select 1'); return c.text('ok'); });
  app.get('/robots.txt', c => c.text('User-agent: *\nDisallow: /api/\nDisallow: /dashboard\nDisallow: /admin\n'));
  for (const f of FILES) app.get('/' + f, c => c.body(files[f], 200, { 'Content-Type': TYPES[f.split('.')[1]], 'Cache-Control': 'no-cache' }));
  const page = async (c, status, m = {}) => {
    const u = await me(c), url = baseURL + c.req.path, title = m.title ? m.title + ' · Ek Frame' : 'Ek Frame', desc = m.desc || 'Photo frames for the days and causes people share.';
    const boot = { user: await self(u), mail: !!mail, google: !!google, payNote, prices: PRICES, list: await q(`select ${COLS} ${FROM} where ${LISTED} order by c.created_at desc limit 60`) };
    const head = `<base href="/"><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Ek Frame"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}">${m.img ? `<meta property="og:image" content="${esc(m.img)}"><meta property="og:image:width" content="1080"><meta property="og:image:height" content="1080"><meta name="twitter:card" content="summary_large_image">` : ''}${status == 404 || m.noindex ? '<meta name="robots" content="noindex">' : ''}<script type="application/json" id="boot">${JSON.stringify(boot).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ')}</script>`;
    return c.html(shell.replace('<title>Ek Frame</title>', () => `<title>${esc(title)}</title>${head}`), status, { 'Cache-Control': 'no-store' });
  };
  app.get('/', c => page(c, 200));
  app.get('/c/:id', async c => {
    const id = c.req.param('id');
    if (BUILTIN.includes(id)) return page(c, 200);
    const { level, r } = await look(c, id);
    if (level == 'open' || (level == 'manage' && r.vis != 'private' && !r.paused && !r.hidden)) return page(c, 200, r.vis == 'private' ? {} : { title: r.title, desc: r.desc || undefined, img: `${baseURL}/og/${r.id}/${r.fr[0]}.jpg`, noindex: r.vis != 'public' });
    return page(c, level ? 200 : 404, { noindex: true });
  });
  app.get('/u/:id', async c => { const [r] = await q(`select u.name, u.bio ${FROM} where u.id = $1 and ${LISTED} limit 1`, [c.req.param('id')]); return page(c, r ? 200 : 404, r && { title: r.name, desc: r.bio }); });
  app.get('/:p{stats|report|edit}/:id', c => page(c, 200));
  app.get('/:p', c => page(c, PAGES.includes(c.req.param('p')) ? 200 : 404));
  app.notFound(c => page(c, 404));
  return app;
}
