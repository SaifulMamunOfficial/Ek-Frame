// সার্ভারের পরীক্ষা। TEST_DATABASE_URL-এর ডেটাবেস প্রতিবার খালি করা হয়।
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), sharp = require('sharp');
const URL_ = process.env.TEST_DATABASE_URL, BASE = 'http://localhost:3999';
let pool, app, mails = [], png, solid;
class Person {
  jar = {};
  async go(path, { method = 'GET', body, origin = BASE, form } = {}) {
    const headers = { cookie: Object.entries(this.jar).map(([k, v]) => k + '=' + v).join('; ') };
    if (method != 'GET' && origin) headers.origin = origin;
    if (body !== undefined) headers['content-type'] = 'application/json';
    const r = await app.request(BASE + path, { method, headers, body: form ?? (body === undefined ? undefined : JSON.stringify(body)) });
    for (const s of r.headers.getSetCookie()) { const [k, ...v] = s.split(';')[0].split('='); this.jar[k] = v.join('='); }
    return { status: r.status, h: r.headers, text: async () => r.text(), json: async () => r.json() };
  }
  post(p, body, o) { return this.go(p, { method: 'POST', body, ...o }); }
  async join(name, verify = true) {
    this.email = name.toLowerCase() + '@example.com';
    const r = await this.post('/api/auth/sign-up/email', { name, email: this.email, password: 'long-password-1' });
    assert.equal(r.status, 200, await r.text());
    if (verify) await pool.query('update "user" set "emailVerified" = true where email = $1', [this.email]);
    this.id = (await (await this.go('/api/me')).json()).id;
    return this;
  }
  publish(o = {}, frame = png, path = '/api/campaigns', method = 'POST') { const f = new FormData(); for (const [k, v] of Object.entries({ title: 'Batch Reunion', desc: 'Come along', cat: 'campus', ...o })) f.set(k, v); for (const x of [frame ?? []].flat()) f.append('frame', new File([x], 'f.png', { type: 'image/png' })); return this.go(path, { method, form: f }); }
}
before(async () => {
  assert.ok(URL_ && /test/.test(URL_), 'Set TEST_DATABASE_URL to a database with "test" in its name');
  const { connect, migrate } = await import('../server/db.js'), { makeAuth } = await import('../server/auth.js'), { makeApp } = await import('../server/app.js');
  pool = connect(URL_);
  await pool.query('drop schema public cascade; create schema public');
  await Promise.all([migrate(pool), migrate(pool)]);
  const mail = async (to, subject, text) => { mails.push({ to, text }); };
  app = await makeApp({ pool, secret: 's'.repeat(40), baseURL: BASE, mail, ipOf: () => '10.0.0.1', limits: false, auth: makeAuth({ pool, secret: 's'.repeat(40), baseURL: BASE, mail, rateLimit: false }) });
  const hole = Buffer.from('<svg width="900" height="900"><circle cx="450" cy="450" r="300"/></svg>');
  const base = sharp({ create: { width: 900, height: 900, channels: 4, background: '#0c3b40' } });
  png = await base.clone().composite([{ input: hole, blend: 'dest-out' }]).png().toBuffer();
  solid = await base.png().toBuffer();
});
after(() => pool?.end());

test('accounts', async t => {
  const a = await new Person().join('Anika', false);
  await t.test('duplicate and weak sign ups are refused', async () => {
    assert.notEqual((await new Person().post('/api/auth/sign-up/email', { name: 'X', email: a.email, password: 'long-password-1' })).status, 200);
    assert.notEqual((await new Person().post('/api/auth/sign-up/email', { name: 'X', email: 'x@example.com', password: 'short' })).status, 200);
    assert.notEqual((await new Person().post('/api/auth/sign-up/email', { name: 'n'.repeat(81), email: 'y@example.com', password: 'long-password-1' })).status, 200);
  });
  await t.test('nobody can make themselves admin', async () => {
    const e = new Person(); await e.post('/api/auth/sign-up/email', { name: 'Eve', email: 'eve@example.com', password: 'long-password-1', role: 'admin' });
    await e.post('/api/auth/sign-in/email', { email: 'eve@example.com', password: 'long-password-1' });
    await e.post('/api/auth/update-user', { role: 'admin' });
    assert.equal((await pool.query(`select count(*)::int n from "user" where role = 'admin'`)).rows[0].n, 0);
    assert.equal((await e.go('/api/admin')).status, 404);
  });
  await t.test('publishing waits for the email check', async () => {
    assert.equal((await (await a.publish()).json()).error, 'verify');
    const link = mails.find(m => m.to == a.email).text.match(/https?:\S+verify-email\S+/)[0];
    await a.go(link.replace(BASE, ''));
    assert.equal((await a.publish()).status, 201);
  });
  await t.test('reset works once and logs other devices out', async () => {
    mails = []; await new Person().post('/api/auth/request-password-reset', { email: a.email });
    const unknown = await new Person().post('/api/auth/request-password-reset', { email: 'nobody@example.com' });
    assert.equal(unknown.status, 200); assert.equal(mails.length, 1);
    const token = decodeURIComponent(mails[0].text.match(/token=(\S+)/)[1]), p = new Person();
    assert.equal((await p.post('/api/auth/reset-password', { token, newPassword: 'another-pass-2' })).status, 200);
    assert.notEqual((await p.post('/api/auth/reset-password', { token, newPassword: 'another-pass-3' })).status, 200);
    assert.equal(await (await a.go('/api/me')).json(), null);
    assert.notEqual((await p.post('/api/auth/sign-in/email', { email: a.email, password: 'long-password-1' })).status, 200);
    assert.equal((await p.post('/api/auth/sign-in/email', { email: a.email, password: 'another-pass-2' })).status, 200);
  });
  await t.test('passwords are not stored as typed', async () => {
    const r = await pool.query('select password from account'); assert.ok(r.rows.every(x => x.password && !x.password.includes('pass')));
  });
});

test('campaigns', async t => {
  const a = await new Person().join('Babul'), b = await new Person().join('Chitra'), v = new Person();
  const { id, fr: [n] } = await (await a.publish({ title: '২০১৬ ব্যাচ <script>alert(1)</script>' })).json();
  await t.test('bad input is refused', async () => {
    assert.equal((await v.publish()).status, 401);
    for (const [o, f, e] of [[{ title: ' ' }, png, 'fields'], [{ title: 'x'.repeat(51) }, png, 'fields'], [{ cat: 'x' }, png, 'fields'], [{}, null, 'need'], [{}, solid, 'solid'], [{}, Buffer.from('nope'), 'badpng'], [{}, await sharp(png).jpeg().toBuffer(), 'type'], [{}, await sharp(png).resize(900, 500, { fit: 'fill' }).png().toBuffer(), 'square']]) assert.equal((await (await a.publish(o, f)).json()).error, e);
    assert.equal((await a.publish({}, Buffer.alloc(5.5 * 1024 * 1024))).status, 413);
    assert.equal((await a.publish({}, Buffer.alloc(7 * 1024 * 1024))).status, 413);
  });
  await t.test('permanent page with a safe title and share picture', async () => {
    const r = await v.go('/c/' + id), h = await r.text(); assert.equal(r.status, 200);
    assert.ok(!h.includes('<script>alert')); assert.ok(h.includes(`${BASE}/og/${id}/${n}.jpg`)); assert.ok(r.h.get('content-security-policy').includes("script-src 'self'"));
    const og = await v.go(`/og/${id}/${n}.jpg`); assert.equal(og.h.get('content-type'), 'image/jpeg');
    assert.equal((await v.go(`/f/${id}/${n}.png`)).status, 200); assert.equal((await v.go(`/s/${id}/${n}.webp`)).status, 200);
    assert.equal((await v.go('/c/none')).status, 404); assert.equal((await v.go('/nothing/here')).status, 404);
  });
  await t.test('search finds it, wildcards are literal', async () => {
    assert.equal((await (await v.go('/api/campaigns?q=' + encodeURIComponent('ব্যাচ'))).json())[0].id, id);
    assert.equal((await (await v.go('/api/campaigns?q=%25')).json()).length, 0);
  });
  await t.test('counts add up, the owner is not counted', async () => {
    await Promise.all([1, 2, 3].map(() => v.post('/api/count/' + id, { k: 'visit' }))); await v.post('/api/count/' + id, { k: 'save' }); await a.post('/api/count/' + id, { k: 'visit' });
    const m = (await (await a.go('/api/mine')).json()).find(x => x.id == id); assert.equal(m.tv, 3); assert.equal(m.ts, 1);
  });
  await t.test('only the owner can pause or delete', async () => {
    const p = (who, o) => who.go('/api/campaigns/' + id, { method: 'PATCH', body: { paused: true }, ...o });
    assert.equal((await p(b)).status, 404); assert.equal((await p(v)).status, 401); assert.equal((await p(a, { origin: 'https://evil.example' })).status, 403); assert.equal((await p(a, { origin: null })).status, 403);
    assert.equal((await p(a)).status, 200);
    for (const u of [`/c/${id}`, `/f/${id}/${n}.png`, `/api/campaigns/${id}`]) { assert.equal((await v.go(u)).status, 404, u); assert.equal((await a.go(u)).status, 200, u); }
    assert.equal((await v.go('/api/creators/' + a.id)).status, 404);
    assert.equal((await a.go('/api/campaigns/' + id, { method: 'PATCH', body: { paused: false } })).status, 200);
    assert.equal((await b.go('/api/campaigns/' + id, { method: 'DELETE' })).status, 404); assert.equal((await v.go('/c/' + id)).status, 200);
    assert.equal((await a.go('/api/campaigns/' + id, { method: 'DELETE' })).status, 200); assert.equal((await v.go('/c/' + id)).status, 404);
  });
});

test('reports, messages and admin', async t => {
  const a = await new Person().join('Dipu'), boss = await new Person().join('Boss'), v = new Person();
  await pool.query(`update "user" set role = 'admin' where id = $1`, [boss.id]);
  const id = (await (await a.publish({ title: 'Blood drive' })).json()).id, act = (x, i) => boss.post('/api/admin', { act: x, id: i });
  assert.equal((await v.post('/api/reports', { campaign: id, reason: 'zz' })).status, 400);
  assert.equal((await v.post('/api/reports', { campaign: 'none', reason: 'r1' })).status, 404);
  assert.equal((await v.post('/api/reports', { campaign: id, reason: 'r1', detail: 'mine', email: '' })).status, 200);
  assert.equal((await v.post('/api/messages', { topic: 'coT1', name: 'N', email: 'bad', body: 'x' })).status, 400);
  assert.equal((await v.post('/api/messages', { topic: 'coT1', name: 'N', email: 'n@example.com', body: 'Hello' })).status, 200);
  await t.test('admin is closed to others', async () => { for (const p of [v, a]) { assert.equal((await p.go('/api/admin')).status, 404); assert.equal((await p.post('/api/admin', { act: 'hide', id })).status, 404); } });
  await t.test('take down and undo', async () => {
    const d = await (await boss.go('/api/admin')).json(), r = d.reports.find(x => x.cid == id); assert.equal(d.messages.length, 1);
    assert.equal((await act('remove', r.id)).status, 200); assert.equal((await v.go('/c/' + id)).status, 404);
    assert.equal((await act('reopen', r.id)).status, 200); assert.equal((await v.go('/c/' + id)).status, 200);
    assert.equal((await act('constructor', 'x')).status, 400); assert.equal((await act('keep', 'abc')).status, 400);
  });
  await t.test('suspend closes everything, admins are safe', async () => {
    assert.equal((await act('suspend', boss.id)).status, 404); assert.equal((await act('suspend', a.id)).status, 200);
    assert.equal(await (await a.go('/api/me')).json(), null); assert.equal((await v.go('/c/' + id)).status, 404);
    assert.notEqual((await new Person().post('/api/auth/sign-in/email', { email: a.email, password: 'long-password-1' })).status, 200);
    assert.equal((await act('restore', a.id)).status, 200); assert.equal((await v.go('/c/' + id)).status, 200);
  });
  await t.test('deleting an account removes its campaigns', async () => {
    await a.post('/api/auth/sign-in/email', { email: a.email, password: 'long-password-1' });
    assert.notEqual((await a.post('/api/auth/delete-user', { password: 'wrong-password' })).status, 200);
    const r = await a.post('/api/auth/delete-user', { password: 'long-password-1' }); assert.equal(r.status, 200, await r.text());
    assert.equal((await v.go('/c/' + id)).status, 404);
    assert.equal((await pool.query('select count(*)::int n from frame where campaign_id = $1', [id])).rows[0].n, 0);
  });
});

test('plans and private campaigns', async t => {
  const a = await new Person().join('Farida'), boss = await new Person().join('Chief'), v = new Person(), w = await new Person().join('Gazi');
  await pool.query(`update "user" set role = 'admin' where id = $1`, [boss.id]);
  const act = (x, i) => boss.post('/api/admin', { act: x, id: i }), me = async p => (await p.go('/api/me')).json(), err = async r => (await r).json().then(x => x.error);
  await t.test('free plan limits hold on the server', async () => {
    assert.equal(await err(a.publish({}, [png, png])), 'plan'); assert.equal(await err(a.publish({ vis: 'link' })), 'plan'); assert.equal(await err(a.publish({ vis: 'private', code: 'abcd' })), 'plan');
    assert.equal((await a.post('/api/brand', undefined, { form: new FormData() })).status, 403); assert.equal((await a.post('/api/team', { act: 'add', email: 'x@example.com' })).status, 403);
  });
  await t.test('a plan starts only when an admin confirms payment', async () => {
    assert.equal((await a.post('/api/orders', { cycle: 'z' })).status, 400); assert.equal((await v.post('/api/orders', { cycle: 'm' })).status, 401);
    await a.post('/api/orders', { cycle: 'm', ref: 'TX1' }); await a.post('/api/orders', { cycle: 'y', ref: 'TX2', amount: 1 });
    assert.equal((await me(a)).plan, 'starter');
    const o = (await (await boss.go('/api/admin')).json()).orders.filter(x => x.email == a.email); assert.equal(o.length, 1); assert.equal(o[0].amount, 2990); assert.equal(o[0].ref, 'TX2');
    const [x, y] = await Promise.all([act('paid', o[0].id), act('paid', o[0].id)]); assert.deepEqual([x.status, y.status].sort(), [200, 404]);
    const u = await me(a), days = (new Date(u.until) - Date.now()) / 864e5; assert.equal(u.plan, 'organiser'); assert.ok(days > 364 && days < 367, String(days));
  });
  let c;
  await t.test('several frames, edit keeps order', async () => {
    assert.equal(await err(a.publish({}, Array(9).fill(png))), 'many');
    c = await (await a.publish({ title: 'Many' }, [png, png, png])).json(); assert.equal(c.fr.length, 3); assert.equal(c.mark, false);
    const put = (p, o, f = null) => p.publish({ title: 'Edited', ...o }, f, '/api/campaigns/' + c.id, 'PUT');
    assert.equal((await put(w, { keep: JSON.stringify(c.fr) })).status, 404); assert.equal((await put(v, {})).status, 401); assert.equal(await err(put(a, { keep: '[]' })), 'need');
    const e = await (await put(a, { keep: JSON.stringify([c.fr[2], c.fr[0], 999999]) }, png)).json();
    const e2 = await (await put(a, { keep: JSON.stringify([null, e.fr[1], e.fr[0]]) }, png)).json(); assert.deepEqual(e2.fr.slice(1), [e.fr[1], e.fr[0]]); assert.equal(e2.fr.length, 3); await put(a, { keep: JSON.stringify([e.fr[0], e.fr[1], e2.fr[0]]) }); e.fr = [e.fr[0], e.fr[1], e2.fr[0]];
    assert.deepEqual(e.fr.slice(0, 2), [c.fr[2], c.fr[0]]); assert.equal(e.fr.length, 3); assert.equal(e.title, 'Edited'); assert.equal((await v.go(`/f/${c.id}/${c.fr[1]}.png`)).status, 404); c = e;
  });
  await t.test('link-only is not listed, private needs the code', async () => {
    const put = o => a.publish({ title: 'Edited', keep: JSON.stringify(c.fr), ...o }, null, '/api/campaigns/' + c.id, 'PUT'), listed = async () => (await (await v.go('/api/campaigns?q=Edited')).json()).length;
    assert.equal(await listed(), 1); await put({ vis: 'link' }); assert.equal(await listed(), 0); assert.equal((await v.go('/c/' + c.id)).status, 200); assert.equal((await v.go('/api/creators/' + a.id)).status, 404);
    assert.equal(await err(put({ vis: 'private', code: 'abc' })), 'shortcode'); await put({ vis: 'private', code: 'মিলন২৬' });
    assert.deepEqual(await (await v.go('/api/campaigns/' + c.id)).json(), { id: c.id, locked: true }); assert.ok(!(await (await v.go('/c/' + c.id)).text()).includes('Edited')); assert.equal((await v.go(`/f/${c.id}/${c.fr[0]}.png`)).status, 404); assert.equal((await v.go(`/og/${c.id}/${c.fr[0]}.jpg`)).status, 404); assert.equal((await v.post('/api/reports', { campaign: c.id, reason: 'r1' })).status, 404);
    assert.equal((await v.post('/api/open/' + c.id, { code: 'wrong' })).status, 403); assert.equal((await v.post('/api/open/' + c.id, { code: 'মিলন২৬' })).status, 200);
    const o = await (await v.go('/api/campaigns/' + c.id)).json(); assert.equal(o.title, 'Edited'); assert.equal(o.code, undefined); assert.equal((await v.go(`/f/${c.id}/${c.fr[0]}.png`)).status, 200);
    await put({ vis: 'private', code: 'changed1' }); assert.ok((await (await v.go('/api/campaigns/' + c.id)).json()).locked);
  });
  await t.test('an ended plan falls back to free', async () => {
    await pool.query(`update "user" set "planUntil" = now() - interval '1 hour' where id = $1`, [a.id]); assert.equal((await me(a)).plan, 'starter'); assert.equal(await err(a.publish({}, [png, png])), 'plan');
    assert.equal((await a.publish({ title: 'Still mine', keep: JSON.stringify(c.fr), vis: 'private', code: 'changed1' }, null, '/api/campaigns/' + c.id, 'PUT')).status, 200);
  });
  await t.test('institution: brand and team', async () => {
    await act('institution', a.id); const f = new FormData(); f.set('colour', '#AA3355'); f.set('logo', new File([solid], 'l.png')); assert.equal((await a.go('/api/brand', { method: 'POST', form: f })).status, 200); assert.equal((await v.go('/logo/' + a.id)).status, 200);
    const bad = new FormData(); bad.set('colour', 'red;}'); assert.equal((await a.go('/api/brand', { method: 'POST', form: bad })).status, 400);
    await a.post('/api/team', { act: 'add', email: w.email.toUpperCase() }); const inv = (await me(w)).invites[0]; assert.equal(inv.name, 'Farida');
    assert.equal((await w.go('/api/campaigns/' + c.id)).status, 200); assert.equal((await w.go('/api/campaigns/' + c.id, { method: 'DELETE' })).status, 404); assert.equal((await boss.post('/api/team', { act: 'accept', id: inv.id })).status, 404);
    assert.equal((await w.post('/api/team', { act: 'accept', id: inv.id })).status, 200); assert.ok((await (await w.go('/api/mine')).json()).some(x => x.id == c.id));
    assert.equal((await (await w.publish({ title: 'By team' }, [png, png], '/api/campaigns?as=' + a.id)).json()).oname, 'Farida'); assert.equal((await boss.publish({}, png, '/api/campaigns?as=' + a.id)).status, 404);
    await act('starter', a.id); assert.equal((await (await w.go('/api/mine')).json()).length, 0); assert.equal((await v.go('/logo/' + a.id)).status, 404); await act('institution', a.id);
    assert.equal((await w.post('/api/team', { act: 'leave', id: a.id })).status, 200); assert.equal((await (await w.go('/api/mine')).json()).length, 0);
  });
  await t.test('milestone and report emails respect choices', async () => {
    const id = (await (await a.publish({ title: 'Count me' })).json()).id; await pool.query('insert into daily values ($1, current_date - 1, 0, 99)', [id]); mails = [];
    await Promise.all([1, 2, 3].map(() => v.post('/api/count/' + id, { k: 'save' }))); await v.post('/api/reports', { campaign: id, reason: 'r1', email: 'secret@example.com' });
    assert.equal(mails.filter(m => m.to == a.email).length, 2); assert.ok(!mails.some(m => m.text.includes('secret@')));
    await a.post('/api/prefs', { mm: false, mr: false }); mails = []; await v.post('/api/reports', { campaign: id, reason: 'r1' }); assert.equal(mails.length, 0);
  });
  await t.test('changing email needs both addresses', async () => {
    mails = []; assert.equal((await w.post('/api/auth/change-email', { newEmail: 'new@example.com', callbackURL: '/settings' })).status, 200); assert.equal(mails[0].to, w.email); const go = async () => w.go(mails.at(-1).text.match(/https?:\S+verify-email\S+/)[0].replace(BASE, ''));
    await go(); assert.equal((await me(w)).email, w.email); assert.equal(mails.at(-1).to, 'new@example.com'); await go(); assert.equal((await me(w)).email, 'new@example.com');
  });
});

test('results', async t => {
  const a = await new Person().join('Hasan'), v = new Person(), other = await new Person().join('Other'), boss = await new Person().join('Chief2');
  await pool.query(`update "user" set role = 'admin' where id = $1`, [boss.id]);
  const { id, fr } = await (await a.publish({ title: 'Measured' })).json(), get = async (p, s) => (await p.go('/api/stats' + s)).json(), count = b => v.post('/api/count/' + id, b);
  await count({ k: 'visit', src: 'facebook', dev: 'phone' }); await count({ k: 'visit', src: '<x>', dev: 'phone' }); await count({ k: 'pick' }); await count({ k: 'save', frame: fr[0], first: true }); await count({ k: 'save', frame: 999999 }); await count({ k: 'share' });
  assert.equal((await count({ k: 'drop' })).status, 400); await a.post('/api/count/' + id, { k: 'pick' });
  await pool.query(`insert into daily values ($1, (now() at time zone 'Asia/Dhaka')::date - 8, 10, 5)`, [id]);
  await t.test('free plan sees seven days and no detail, even if it asks', async () => {
    const s = await get(a, '?days=364&id=' + id); assert.equal(s.days.length, 7); assert.equal(s.detail, null); assert.deepEqual(s.days[6], { ...s.days[6], v: 2, s: 2 }); assert.deepEqual(s.prev, { v: 10, s: 5 }); assert.deepEqual(s.total, { v: 12, s: 7 }); assert.equal(s.made, 1);
  });
  await t.test('paid plan sees a year with detail', async () => {
    assert.equal((await boss.post('/api/admin', { act: 'month', id: a.id })).status, 200);
    const s = await get(a, '?days=364&id=' + id), d = s.detail; assert.equal(s.days.length, 364); assert.equal(s.days.reduce((n, x) => n + x.v, 0), 12);
    assert.deepEqual([d.src, d.dev, d.pick, d.share, d.frame], [{ facebook: 1, other: 1 }, { phone: 2 }, 1, 1, { [fr[0]]: 1 }]); assert.equal(Object.values(d.hour)[0], 2);
    const all = await get(a, '?days=30'); assert.equal(all.detail.top[0].title, 'Measured'); assert.equal(all.total.v, 12); assert.equal((await get(a, '?days=5000')).n, 30);
  });
  await t.test('nobody else can read it', async () => { assert.equal((await other.go('/api/stats?id=' + id)).status, 404); assert.equal((await v.go('/api/stats')).status, 401); assert.equal((await get(other, '')).total.v, 0); });
  await t.test('own data export holds no secrets', async () => { const x = await (await a.go('/api/export')).text(); assert.ok(x.includes('Measured') && !/password|token/i.test(x)); assert.ok(!(await (await other.go('/api/export')).text()).includes('Measured')); assert.equal((await v.go('/api/export')).status, 401); });
  await t.test('admin totals and search', async () => { const x = await (await boss.go('/api/admin?q=' + a.email)).json(); assert.equal(x.users.length, 1); assert.equal(x.campaigns.length, 1); assert.ok(x.sum.users >= 4 && x.sum.income >= 2990); assert.equal(x.days.length, 30); });
  await t.test('plan reminders go out once', async () => {
    const mine = () => mails.filter(m => m.to == a.email).length, to = d => pool.query(`update "user" set "planUntil" = now() + $2::interval where id = $1`, [a.id, d]);
    mails = []; await to('2 days'); await app.remind(); await app.remind(); assert.equal(mine(), 1); await to('-1 hour'); await app.remind(); await app.remind(); assert.equal(mine(), 2);
    const u = await (await a.go('/api/me')).json(); assert.equal(u.plan, 'starter'); assert.ok(u.ended); assert.equal((await get(a, '?id=' + id)).detail, null);
  });
});

test('care', async t => {
  const a = await new Person().join('Kona'), v = new Person(), photo = await (await import('sharp')).default({ create: { width: 600, height: 400, channels: 3, background: '#357' } }).withExif({ IFD0: { Copyright: 'SECRETPLACE' } }).jpeg().toBuffer();
  const send = (p, buf) => { const f = new FormData(); f.set('img', new File([buf], 'me.jpg')); return p.go('/api/avatar', { method: 'POST', form: f }); };
  await t.test('profile picture', async () => {
    assert.equal((await send(v, photo)).status, 401); assert.equal((await send(a, Buffer.from('<svg onload=1>'))).status, 400); assert.equal((await send(a, photo)).status, 200);
    assert.equal((await v.go('/a/' + a.id)).status, 404); await a.publish({ title: 'Seen' }); const r = await app.request(BASE + '/a/' + a.id), b = Buffer.from(await r.arrayBuffer()); assert.equal(r.headers.get('content-type'), 'image/webp'); assert.ok(!b.includes('SECRETPLACE'));
    assert.ok((await (await v.go('/api/creators/' + a.id)).json()).av); await a.go('/api/avatar', { method: 'DELETE' }); assert.equal((await v.go('/a/' + a.id)).status, 404);
  });
  await t.test('odd addresses are not server errors', async () => { for (const p of ['/c/%00', '/u/a%00b', '/api/campaigns/%00', '/api/campaigns?q=%00', '/f/x/99999999999999999999.png', '/%', '/c/%E0%A4%A']) assert.ok((await v.go(p)).status < 500, p); });
  await t.test('payment totals outlive a deleted account, the name does not', async () => {
    await pool.query(`insert into plan_order (user_id, cycle, amount, state, paid_at) values ($1, 'm', 4321, 'paid', now()), ($1, 'm', 4322, 'pending', null)`, [a.id]); await pool.query(`update plan_order set ref = 'TRX-KONA' where user_id = $1`, [a.id]); await pool.query('delete from "user" where id = $1', [a.id]);
    assert.equal((await pool.query('select user_id from plan_order where amount = 4321')).rows[0].user_id, null);
    assert.deepEqual((await pool.query('select state, ref from plan_order where amount in (4321, 4322) order by amount')).rows, [{ state: 'paid', ref: '' }, { state: 'cancelled', ref: '' }]);
  });
  await t.test('backup restores into an empty database', async () => {
    const { backup } = await import('../server/backup.js'), { mkdtemp, rm, readdir, writeFile, stat } = await import('node:fs/promises'), { execFileSync } = await import('node:child_process'), { connect } = await import('../server/db.js');
    const dir = await mkdtemp((await import('node:os')).tmpdir() + '/ek-backup-'), url = process.env.TEST_DATABASE_URL, other = new URL(url); other.pathname += '_restore_test';
    try {
      for (const n of ['20200101T000000Z', '20200102T000000Z']) await writeFile(`${dir}/ek-frame-${n}.dump`, 'old'); await writeFile(dir + '/mine.txt', 'keep');
      const r = await backup({ url, dir, keep: 2 }), left = (await readdir(dir)).sort(); assert.equal(left.length, 3); assert.ok(left.includes('mine.txt') && !left.includes('ek-frame-20200101T000000Z.dump')); assert.equal((await stat(r.file)).mode & 0o777, 0o600);
      const name = other.pathname.slice(1); await pool.query(`drop database if exists "${name}"`); await pool.query(`create database "${name}"`);
      execFileSync('pg_restore', ['--no-owner', '--exit-on-error', '--dbname=' + other, r.file]); const p2 = connect(String(other));
      try { for (const x of ['"user"', 'campaign', 'frame', 'daily', 'tally', 'plan_order']) assert.deepEqual((await p2.query(`select count(*), md5(string_agg(t::text, '' order by t::text)) from ${x} t`)).rows, (await pool.query(`select count(*), md5(string_agg(t::text, '' order by t::text)) from ${x} t`)).rows, x); } finally { await p2.end(); await pool.query(`drop database "${name}"`); }
      await assert.rejects(backup({ url: url.replace(/\/[^/]*$/, '/no_such_db'), dir })); assert.equal((await readdir(dir)).length, 3);
    } finally { await rm(dir, { recursive: true }); }
  });
  await t.test('old log ins are cleared, current ones stay', async () => {
    const p = await new Person().join('Mita'); await pool.query(`insert into "session" (id, "expiresAt", token, "updatedAt", "userId") values ('old', now() - interval '1 day', 'old', now(), $1)`, [p.id]);
    await app.tidy(); assert.equal((await pool.query(`select 1 from "session" where id = 'old'`)).rowCount, 0); assert.ok((await (await p.go('/api/me')).json())?.id);
  });
  await t.test('a filled older database upgrades', async () => {
    const { connect } = await import('../server/db.js'), { readFile } = await import('node:fs/promises'), u = new URL(process.env.TEST_DATABASE_URL); u.pathname += '_upgrade_test'; const name = u.pathname.slice(1);
    await pool.query(`drop database if exists "${name}"`); await pool.query(`create database "${name}"`); const old = connect(String(u));
    try {
      const sql = f => readFile(__dirname + '/../server/migrations/' + f, 'utf8'); await old.query('create table migration (name text primary key, ran_at timestamptz not null default now())'); await old.query(await sql('001_start.sql')); await old.query(`insert into migration (name) values ('001_start.sql')`);
      await old.query(`insert into "user" (id, name, email, "emailVerified") values ('u', 'N', 'n@example.com', true)`); await old.query(`insert into campaign (id, owner_id, title, category) values ('c', 'u', 'T', 'social')`); await old.query(`insert into frame (campaign_id, png, small) values ('c', 'a', 'b')`); await old.query(`insert into daily values ('c', '2026-01-02', 7, 3)`);
      const { migrate } = await import('../server/db.js'); await migrate(old); await migrate(old);
      assert.deepEqual((await old.query(`select c.title, c.visibility, u.plan, d.visits, f.pos from campaign c join "user" u on u.id = c.owner_id join daily d on d.campaign_id = c.id join frame f on f.campaign_id = c.id`)).rows, [{ title: 'T', visibility: 'public', plan: 'starter', visits: 7, pos: 0 }]);
    } finally { await old.end(); await pool.query(`drop database "${name}"`); }
  });
  await t.test('wrong codes are limited, right ones are not', async () => {
    const { makeApp } = await import('../server/app.js'), { makeAuth } = await import('../server/auth.js'), o = await new Person().join('Lima'); await pool.query(`update "user" set plan = 'organiser' where id = $1`, [o.id]);
    const { id } = await (await o.publish({ vis: 'private', code: 'right1' })).json(); let ip = '2001:db8:1:2::1';
    const strict = await makeApp({ pool, secret: 's'.repeat(40), baseURL: BASE, mail: null, ipOf: () => ip, auth: makeAuth({ pool, secret: 's'.repeat(40), baseURL: BASE, mail: null, rateLimit: false }) });
    const go = async code => (await strict.request(BASE + '/api/open/' + id, { method: 'POST', headers: { origin: BASE, 'content-type': 'application/json' }, body: JSON.stringify({ code }) })).status;
    for (let i = 0; i < 40; i++) assert.equal(await go('right1'), 200); for (let i = 0; i < 30; i++) { ip = '2001:db8:1:2::' + (i + 1); assert.equal(await go('bad' + i), 403); } assert.equal(await go('right1'), 429); ip = '2001:db8:9:9::1'; assert.equal(await go('right1'), 200);
  });
});
