import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { secureHeaders } from 'hono/secure-headers';
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { readFrame, preview } from './frame.js';

const PUB = new URL('../public/', import.meta.url);
const TYPES = { js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8' };
const FILES = ['style.css', 'lang.js', 'live.js', 'pages-text.js', 'frames.js', 'pages.js', 'app.js'];
const PAGES = ['explore', 'create', 'pricing', 'how', 'faq', 'login', 'signup', 'about', 'contact', 'help', 'creators', 'privacy', 'terms', 'rules', 'copyright', 'report', 'guide', 'forgot', 'newpass', 'dashboard', 'stats', 'settings', 'admin'];
const BUILTIN = ['bijoy', 'boishakh', 'rokto', 'milon', 'ekushey', 'eid', 'gach', 'nobin'];
const CATS = ['national', 'festival', 'social', 'campus'], REASONS = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], TOPICS = ['coT1', 'coT2', 'coT3', 'coT4'];
const TODAY = `(now() at time zone 'Asia/Dhaka')::date`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const text = (v, max) => { const s = typeof v == 'string' ? v.replace(/\u0000/g, '').trim() : ''; return s.length <= max ? s : null; };
const isMail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
// খোলা ক্যাম্পেইন: চালু, লুকানো নয়, আর আয়োজক স্থগিত নন
const OPEN = 'not c.paused and not c.hidden and not u.suspended';
const COLS = 'c.id, c.title, c.description as desc, c.category as c, c.owner_id as oid, u.name as oname';
const FROM = 'from campaign c join "user" u on u.id = c.owner_id';

export async function makeApp({ pool, auth, baseURL, mail, google, ipOf, limits = true }) {
  const app = new Hono(), q = async (sql, a) => (await pool.query(sql, a)).rows;
  const shell = await readFile(new URL('index.html', PUB), 'utf8');
  const files = Object.fromEntries(await Promise.all(FILES.map(async f => [f, await readFile(new URL(f, PUB))])));

  // সহজ সীমা: এক ঠিকানা থেকে ঘণ্টায় কতবার
  const hits = new Map();
  const limited = (key, max) => {
    if (!limits) return false;
    const now = Date.now(), h = hits.get(key);
    if (hits.size > 20000) for (const [k, v] of hits) if (v.end < now) hits.delete(k);
    if (!h || h.end < now) { hits.set(key, { n: 1, end: now + 3600e3 }); return false; }
    return ++h.n > max;
  };
  const no = (c, code, status = 400) => c.json({ error: code }, status);

  app.onError((e, c) => { console.error(e); return c.json({ error: 'server' }, 500); });
  app.use(secureHeaders({
    contentSecurityPolicy: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], fontSrc: ['https://fonts.gstatic.com'], imgSrc: ["'self'", 'blob:', 'data:'], connectSrc: ["'self'"], objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"] },
    strictTransportSecurity: baseURL.startsWith('https:') ? 'max-age=31536000' : false,
  }));
  app.use('/api/campaigns', bodyLimit({ maxSize: 6 * 1024 * 1024, onError: c => no(c, 'big', 413) }));
  app.use('/api/*', async (c, next) => c.req.path == '/api/campaigns' ? next() : bodyLimit({ maxSize: 64 * 1024, onError: c => no(c, 'big', 413) })(c, next));

  const withIp = c => { const h = new Headers(c.req.raw.headers); h.delete('x-ek-ip'); const ip = ipOf(c); if (ip) h.set('x-ek-ip', ip); return h; };
  app.on(['GET', 'POST'], '/api/auth/*', c => auth.handler(new Request(c.req.raw, { headers: withIp(c) })));

  // অন্য সাইট থেকে আসা বদলের অনুরোধ নেওয়া হয় না
  app.use('/api/*', async (c, next) => {
    if (!['GET', 'HEAD'].includes(c.req.method) && c.req.header('origin') != new URL(baseURL).origin) return no(c, 'origin', 403);
    c.set('ip', ipOf(c) || 'unknown');
    c.header('Cache-Control', 'no-store');
    await next();
  });
  const me = async c => {
    const s = await auth.api.getSession({ headers: c.req.raw.headers });
    if (!s) return null;
    const [u] = await q('select id, name, email, "emailVerified" as verified, bio, role, suspended from "user" where id = $1', [s.user.id]);
    return u && !u.suspended ? u : null;
  };
  const json = async c => { try { const b = await c.req.json(); return b && typeof b == 'object' ? b : {}; } catch { return {}; } };

  app.get('/api/me', async c => { const u = await me(c); return c.json(u && { id: u.id, name: u.name, email: u.email, verified: u.verified, bio: u.bio || '', admin: u.role == 'admin' }); });

  // সবার জন্য
  app.get('/api/campaigns', async c => {
    const s = text(c.req.query('q'), 80) || '', cat = c.req.query('c');
    const like = '%' + s.replace(/[\\%_]/g, '\\$&') + '%';
    return c.json(await q(`select ${COLS} ${FROM} where ${OPEN} and ($1 = '%%' or c.title ilike $1 or c.description ilike $1 or u.name ilike $1) and ($2::text is null or c.category = $2) order by c.created_at desc limit 60`, [like, CATS.includes(cat) ? cat : null]));
  });
  app.get('/api/campaigns/:id', async c => {
    const u = await me(c), [r] = await q(`select ${COLS} ${FROM} where c.id = $1 and ((${OPEN}) or c.owner_id = $2 or $3)`, [c.req.param('id'), u?.id ?? '', u?.role == 'admin']);
    return r ? c.json(r) : no(c, 'missing', 404);
  });
  app.get('/api/creators', async c => c.json(await q(`select u.id, u.name, u.bio, (array_agg(c.id order by c.created_at desc))[1:3] as fs ${FROM} where ${OPEN} group by u.id order by max(c.created_at) desc limit 60`)));
  app.get('/api/creators/:id', async c => {
    const id = c.req.param('id'), list = await q(`select ${COLS}, u.bio ${FROM} where ${OPEN} and u.id = $1 order by c.created_at desc limit 60`, [id]);
    return list.length ? c.json({ id, name: list[0].oname, bio: list[0].bio || '', list: list.map(({ bio, ...r }) => r) }) : no(c, 'missing', 404);
  });
  const image = async (c, col, type, map = x => x) => {
    const id = c.req.param('id').replace(/\.\w+$/, '');
    let [r] = await q(`select f.${col} as b ${FROM} join frame f on f.campaign_id = c.id where c.id = $1 and ${OPEN}`, [id]), open = !!r;
    if (!r) { const u = await me(c); if (u) [r] = await q(`select f.${col} as b from campaign c join frame f on f.campaign_id = c.id where c.id = $1 and (c.owner_id = $2 or $3)`, [id, u.id, u.role == 'admin']); }
    if (!r) return c.notFound();
    return c.body(await map(r.b), 200, { 'Content-Type': type, 'Cache-Control': open ? 'public, max-age=300' : 'private, no-store' });
  };
  app.get('/f/:id{[a-z0-9-]+\\.png}', c => image(c, 'png', 'image/png'));
  app.get('/s/:id{[a-z0-9-]+\\.webp}', c => image(c, 'small', 'image/webp'));
  app.get('/og/:id{[a-z0-9-]+\\.jpg}', c => image(c, 'png', 'image/jpeg', preview));

  app.post('/api/count/:id', async c => {
    if (limited('count' + c.get('ip'), 1200)) return no(c, 'slow', 429);
    const col = (await json(c)).k == 'save' ? 'saves' : 'visits', u = await me(c);
    await q(`insert into daily (campaign_id, day, ${col}) select c.id, ${TODAY}, 1 ${FROM} where c.id = $1 and ${OPEN} and c.owner_id <> $2 on conflict (campaign_id, day) do update set ${col} = daily.${col} + 1`, [c.req.param('id'), u?.id ?? '']);
    return c.json({ ok: true });
  });
  app.post('/api/reports', async c => {
    if (limited('report' + c.get('ip'), 20)) return no(c, 'slow', 429);
    const b = await json(c), detail = text(b.detail, 1000), email = text(b.email, 200);
    if (!REASONS.includes(b.reason) || detail == null || email == null || (email && !isMail(email))) return no(c, 'fields');
    const r = await q(`insert into report (campaign_id, reason, detail, email) select c.id, $2, $3, $4 ${FROM} where c.id = $1 and ${OPEN} returning id`, [text(b.campaign, 80), b.reason, detail, email]);
    return r.length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });
  app.post('/api/messages', async c => {
    if (limited('message' + c.get('ip'), 10)) return no(c, 'slow', 429);
    const b = await json(c), name = text(b.name, 80), email = text(b.email, 200), body = text(b.body, 1000);
    if (!TOPICS.includes(b.topic) || !name || !email || !isMail(email) || !body) return no(c, 'fields');
    await q('insert into message (topic, name, email, body) values ($1, $2, $3, $4)', [b.topic, name, email, body]);
    return c.json({ ok: true });
  });

  // আয়োজকের জন্য
  app.post('/api/campaigns', async c => {
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    if (mail && !u.verified) return no(c, 'verify', 403);
    if (limited('publish' + u.id, 20)) return no(c, 'slow', 429);
    let b; try { b = await c.req.parseBody(); } catch { return no(c, 'fields'); }
    const title = text(b.title, 50), desc = text(b.desc, 160);
    if (!title || desc == null || !CATS.includes(b.cat)) return no(c, 'fields');
    if (!(b.frame instanceof File)) return no(c, 'need');
    if (b.frame.size > 5 * 1024 * 1024) return no(c, 'big', 413);
    const f = await readFrame(Buffer.from(await b.frame.arrayBuffer()));
    if (f.error) return no(c, f.error);
    const hint = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-+$/, '');
    const id = (hint ? hint + '-' : '') + [...randomBytes(7)].map(x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
    const db = await pool.connect();
    try {
      await db.query('begin');
      await db.query('insert into campaign (id, owner_id, title, description, category) values ($1, $2, $3, $4, $5)', [id, u.id, title, desc, b.cat]);
      await db.query('insert into frame (campaign_id, png, small) values ($1, $2, $3)', [id, f.png, f.small]);
      await db.query('commit');
    } catch (e) { await db.query('rollback'); throw e; } finally { db.release(); }
    return c.json({ id, title, desc, c: b.cat, oid: u.id, oname: u.name }, 201);
  });
  app.get('/api/mine', async c => {
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    const list = await q(`select ${COLS}, c.paused, c.hidden ${FROM} where u.id = $1 order by c.created_at desc`, [u.id]);
    const days = await q(`select g.d::date::text as day, d.campaign_id as id, d.visits as v, d.saves as s from generate_series(${TODAY} - 13, ${TODAY}, interval '1 day') g(d) left join daily d on d.day = g.d::date and d.campaign_id = any($1) order by g.d`, [list.map(r => r.id)]);
    const dates = [...new Set(days.map(d => d.day))];
    return c.json(list.map(r => ({ ...r, days: dates.map(day => { const x = days.find(d => d.day == day && d.id == r.id); return { day, v: x?.v ?? 0, s: x?.s ?? 0 }; }) })));
  });
  app.patch('/api/campaigns/:id', async c => {
    const u = await me(c), b = await json(c);
    if (!u) return no(c, 'login', 401);
    if (typeof b.paused != 'boolean') return no(c, 'fields');
    const r = await q('update campaign set paused = $3 where id = $1 and owner_id = $2 returning id', [c.req.param('id'), u.id, b.paused]);
    return r.length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });
  app.delete('/api/campaigns/:id', async c => {
    const u = await me(c);
    if (!u) return no(c, 'login', 401);
    const r = await q('delete from campaign where id = $1 and owner_id = $2 returning id', [c.req.param('id'), u.id]);
    return r.length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });

  // অ্যাডমিন
  app.use('/api/admin', async (c, next) => { const u = await me(c); if (u?.role != 'admin') return no(c, 'missing', 404); await next(); });
  app.get('/api/admin', async c => {
    const [reports, campaigns, users, messages] = await Promise.all([
      q(`select r.id::text, r.reason, r.detail, r.email, r.state, c.id as cid, c.title ${FROM} join report r on r.campaign_id = c.id order by r.state = 'open' desc, r.created_at desc limit 100`),
      q(`select ${COLS}, c.hidden, c.paused ${FROM} order by c.created_at desc limit 100`),
      q('select id, name, email, role, suspended from "user" order by "createdAt" desc limit 100'),
      q('select id::text, topic, name, email, body, done from message order by done, created_at desc limit 100')]);
    return c.json({ reports, campaigns, users, messages });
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
    undone: id => q('update message set done = false where id = $1::bigint returning id', [id]),
  };
  app.post('/api/admin', async c => {
    const b = await json(c), numeric = ['keep', 'remove', 'reopen', 'done', 'undone'].includes(b.act);
    if (!Object.hasOwn(ACT, b.act ?? '') || typeof b.id != 'string' || (numeric && !/^\d{1,18}$/.test(b.id))) return no(c, 'fields');
    return (await ACT[b.act](b.id)).length ? c.json({ ok: true }) : no(c, 'missing', 404);
  });
  app.all('/api/*', c => no(c, 'missing', 404));

  // পেজ
  app.get('/health', async c => { await q('select 1'); return c.text('ok'); });
  app.get('/robots.txt', c => c.text('User-agent: *\nDisallow: /api/\nDisallow: /dashboard\nDisallow: /admin\n'));
  for (const f of FILES) app.get('/' + f, c => c.body(files[f], 200, { 'Content-Type': TYPES[f.split('.')[1]], 'Cache-Control': 'no-cache' }));
  const page = async (c, status, m = {}) => {
    const u = await me(c), url = baseURL + c.req.path, title = m.title ? m.title + ' · Ek Frame' : 'Ek Frame', desc = m.desc || 'Photo frames for the days and causes people share.';
    const boot = { user: u && { id: u.id, name: u.name, email: u.email, verified: u.verified, bio: u.bio || '', admin: u.role == 'admin' }, mail: !!mail, google: !!google, list: await q(`select ${COLS} ${FROM} where ${OPEN} order by c.created_at desc limit 60`) };
    const head = `<base href="/"><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Ek Frame"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}">${m.img ? `<meta property="og:image" content="${esc(m.img)}"><meta property="og:image:width" content="1080"><meta property="og:image:height" content="1080"><meta name="twitter:card" content="summary_large_image">` : ''}${status == 404 ? '<meta name="robots" content="noindex">' : ''}<script type="application/json" id="boot">${JSON.stringify(boot).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ')}</script>`;
    return c.html(shell.replace('<title>Ek Frame</title>', () => `<title>${esc(title)}</title>${head}`), status, { 'Cache-Control': 'no-store' });
  };
  app.get('/', c => page(c, 200));
  app.get('/c/:id', async c => {
    const id = c.req.param('id');
    if (BUILTIN.includes(id)) return page(c, 200);
    const [r] = await q(`select ${COLS} ${FROM} where c.id = $1 and ${OPEN}`, [id]);
    if (r) return page(c, 200, { title: r.title, desc: r.desc || undefined, img: `${baseURL}/og/${r.id}.jpg` });
    const u = await me(c), own = u && (await q('select 1 from campaign where id = $1 and (owner_id = $2 or $3)', [id, u.id, u.role == 'admin'])).length;
    return page(c, own ? 200 : 404);
  });
  app.get('/u/:id', async c => { const [r] = await q(`select u.name, u.bio ${FROM} where u.id = $1 and ${OPEN} limit 1`, [c.req.param('id')]); return page(c, r ? 200 : 404, r && { title: r.name, desc: r.bio }); });
  app.get('/:p{stats|report}/:id', c => page(c, 200));
  app.get('/:p', c => page(c, PAGES.includes(c.req.param('p')) ? 200 : 404));
  app.notFound(c => page(c, 404));
  return app;
}
