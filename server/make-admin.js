// কাউকে অ্যাডমিন করা: npm run admin -- name@example.com
import { connect } from './db.js';
const email = process.argv[2]?.toLowerCase(), pool = connect(process.env.DATABASE_URL);
if (!email) { console.error('Give an email: npm run admin -- name@example.com'); process.exit(1); }
const r = await pool.query(`update "user" set role = 'admin' where email = $1`, [email]);
console.log(r.rowCount ? `${email} is now an admin.` : `No account uses ${email}. Sign up first.`);
await pool.end();
