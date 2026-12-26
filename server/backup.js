// ডেটাবেসের পুরো কপি: npm run backup
// কপি পরখ করে তবেই জায়গায় বসায়, আর পুরোনো কপির শেষ কয়েকটা রাখে।
import { execFile } from 'node:child_process';
import { chmod, mkdir, readdir, rename, stat, unlink } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile), NAME = /^ek-frame-\d{8}T\d{6}Z\.dump$/;

export async function backup({ url, dir, keep = 14 }) {
  if (!url) throw new Error('DATABASE_URL is missing.');
  if (!(keep >= 1)) throw new Error('BACKUP_KEEP must be 1 or more.');
  // পাসওয়ার্ড কমান্ডের লাইনে নয়, পরিবেশে যায়
  const u = new URL(url), env = { ...process.env, PGHOST: decodeURIComponent(u.hostname), PGPORT: u.port || '5432', PGUSER: decodeURIComponent(u.username), PGPASSWORD: decodeURIComponent(u.password), PGDATABASE: decodeURIComponent(u.pathname.slice(1)) };
  if (u.searchParams.get('sslmode')) env.PGSSLMODE = u.searchParams.get('sslmode');
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const file = join(dir, `ek-frame-${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}.dump`), part = file + '.part';
  try {
    await run('pg_dump', ['--format=custom', '--no-owner', '--no-privileges', '--file=' + part], { env });
    await chmod(part, 0o600);
    const { stdout } = await run('pg_restore', ['--list', part], { env, maxBuffer: 1e7 });
    if (!/TABLE DATA public user /.test(stdout)) throw new Error('The copy has no accounts table, so it was not kept.');
    await rename(part, file);
  } catch (e) { await unlink(part).catch(() => {}); throw e.code == 'ENOENT' ? new Error('pg_dump was not found. Install the PostgreSQL client tools.') : e; }
  for (const f of (await readdir(dir)).filter(f => NAME.test(f)).sort().slice(0, -keep)) await unlink(join(dir, f));
  return { file, size: (await stat(file)).size };
}

if (import.meta.url == pathToFileURL(process.argv[1] || '').href) {
  try {
    const r = await backup({ url: process.env.DATABASE_URL, dir: resolve(process.env.BACKUP_DIR || 'backups'), keep: +(process.env.BACKUP_KEEP || 14) });
    console.log(`Saved ${r.file} (${(r.size / 1048576).toFixed(1)} MB)`);
  } catch (e) { console.error('Backup failed:', e.stderr || e.message); process.exit(1); }
}
