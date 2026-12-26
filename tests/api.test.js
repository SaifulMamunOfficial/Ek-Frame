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
  publish(o = {}, frame = png) { const f = new FormData(); for (const [k, v] of Object.entries({ title: 'Batch Reunion', desc: 'Come along', cat: 'campus', ...o })) f.set(k, v); if (frame) f.set('frame', new File([frame], 'f.png', { type: 'image/png' })); return this.go('/api/campaigns', { method: 'POST', form: f }); }
}
before(async () => {
  assert.ok(URL_ && /test/.test(URL_), 'Set TEST_DATABASE_URL to a database with "test" in its name');
  const { connect, migrate } = await import('../server/db.js'), { makeAuth } = await import('../server/auth.js'), { makeApp } = await import('../server/app.js');
  pool = connect(URL_);
  await pool.query('drop schema public cascade; create schema public');
  await Promise.all([migrate(pool), migrate(pool)]);
  const mail = async (to, subject, text) => { mails.push({ to, text }); };
  app = await makeApp({ pool, baseURL: BASE, mail, ipOf: () => '10.0.0.1', limits: false, auth: makeAuth({ pool, secret: 's'.repeat(40), baseURL: BASE, mail, rateLimit: false }) });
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
  const id = (await (await a.publish({ title: '২০১৬ ব্যাচ <script>alert(1)</script>' })).json()).id;
  await t.test('bad input is refused', async () => {
    assert.equal((await v.publish()).status, 401);
    for (const [o, f, e] of [[{ title: ' ' }, png, 'fields'], [{ title: 'x'.repeat(51) }, png, 'fields'], [{ cat: 'x' }, png, 'fields'], [{}, null, 'need'], [{}, solid, 'solid'], [{}, Buffer.from('nope'), 'badpng'], [{}, await sharp(png).jpeg().toBuffer(), 'type'], [{}, await sharp(png).resize(900, 500, { fit: 'fill' }).png().toBuffer(), 'square']]) assert.equal((await (await a.publish(o, f)).json()).error, e);
    assert.equal((await a.publish({}, Buffer.alloc(5.5 * 1024 * 1024))).status, 413);
    assert.equal((await a.publish({}, Buffer.alloc(7 * 1024 * 1024))).status, 413);
  });
  await t.test('permanent page with a safe title and share picture', async () => {
    const r = await v.go('/c/' + id), h = await r.text(); assert.equal(r.status, 200);
    assert.ok(!h.includes('<script>alert')); assert.ok(h.includes(`${BASE}/og/${id}.jpg`)); assert.ok(r.h.get('content-security-policy').includes("script-src 'self'"));
    const og = await v.go(`/og/${id}.jpg`); assert.equal(og.h.get('content-type'), 'image/jpeg');
    assert.equal((await v.go(`/f/${id}.png`)).status, 200); assert.equal((await v.go(`/s/${id}.webp`)).status, 200);
    assert.equal((await v.go('/c/none')).status, 404); assert.equal((await v.go('/nothing/here')).status, 404);
  });
  await t.test('search finds it, wildcards are literal', async () => {
    assert.equal((await (await v.go('/api/campaigns?q=' + encodeURIComponent('ব্যাচ'))).json())[0].id, id);
    assert.equal((await (await v.go('/api/campaigns?q=%25')).json()).length, 0);
  });
  await t.test('counts add up, the owner is not counted', async () => {
    await Promise.all([1, 2, 3].map(() => v.post('/api/count/' + id, { k: 'visit' }))); await v.post('/api/count/' + id, { k: 'save' }); await a.post('/api/count/' + id, { k: 'visit' });
    const d = (await (await a.go('/api/mine')).json()).find(x => x.id == id).days; assert.equal(d.length, 14); assert.equal(d[13].v, 3); assert.equal(d[13].s, 1);
  });
  await t.test('only the owner can pause or delete', async () => {
    const p = (who, o) => who.go('/api/campaigns/' + id, { method: 'PATCH', body: { paused: true }, ...o });
    assert.equal((await p(b)).status, 404); assert.equal((await p(v)).status, 401); assert.equal((await p(a, { origin: 'https://evil.example' })).status, 403); assert.equal((await p(a, { origin: null })).status, 403);
    assert.equal((await p(a)).status, 200);
    for (const u of [`/c/${id}`, `/f/${id}.png`, `/api/campaigns/${id}`]) { assert.equal((await v.go(u)).status, 404, u); assert.equal((await a.go(u)).status, 200, u); }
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
