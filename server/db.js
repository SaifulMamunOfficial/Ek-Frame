import pg from 'pg';
import { readdir, readFile } from 'node:fs/promises';

export function connect(url) {
  if (!url) throw new Error('DATABASE_URL is missing. Copy .env.example to .env and fill it in.');
  const pool = new pg.Pool({ connectionString: url, max: 10 });
  pool.on('error', e => console.error('database connection lost:', e.message));
  return pool;
}

// নতুন .sql ফাইলগুলো ক্রমানুসারে একবার করে চলে
export async function migrate(pool) {
  const dir = new URL('./migrations/', import.meta.url), c = await pool.connect();
  try {
    await c.query('select pg_advisory_lock(7072001)');
    await c.query('create table if not exists migration (name text primary key, ran_at timestamptz not null default now())');
    const done = new Set((await c.query('select name from migration')).rows.map(r => r.name));
    for (const name of (await readdir(dir)).filter(f => f.endsWith('.sql')).sort()) {
      if (done.has(name)) continue;
      await c.query('begin');
      try {
        await c.query(await readFile(new URL(name, dir), 'utf8'));
        await c.query('insert into migration (name) values ($1)', [name]);
        await c.query('commit');
      } catch (e) { await c.query('rollback'); throw e; }
    }
  } finally {
    await c.query('select pg_advisory_unlock(7072001)').catch(() => {});
    c.release();
  }
}
