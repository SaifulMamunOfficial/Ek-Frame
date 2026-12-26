import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
import nodemailer from 'nodemailer';

export function makeMailer({ smtp, from }) {
  if (!smtp) return null;
  const tr = nodemailer.createTransport(smtp);
  return (to, subject, text) => tr.sendMail({ from, to, subject, text });
}

const tidy = u => {
  if (typeof u.name == 'string') {
    u.name = u.name.trim();
    if (!u.name || u.name.length > 80) throw new APIError('BAD_REQUEST', { code: 'BAD_NAME', message: 'Name must be 1 to 80 characters' });
  }
  if (typeof u.bio == 'string') {
    u.bio = u.bio.trim();
    if (u.bio.length > 300) throw new APIError('BAD_REQUEST', { code: 'BAD_BIO', message: 'About text is too long' });
  }
  delete u.image;
  return { data: u };
};

export function makeAuth({ pool, secret, baseURL, mail, google, rateLimit = true }) {
  // মেইল পাঠাতে দেরি বা ভুল হলে উত্তর আটকে থাকে না, আর কোন ইমেইল আছে তা-ও ফাঁস হয় না
  const send = (...a) => { mail(...a).catch(e => console.error('mail failed:', e.message)); };
  const verify = (token, to) => `${baseURL}/api/auth/verify-email?token=${encodeURIComponent(token)}&callbackURL=${encodeURIComponent(baseURL + to)}`;
  return betterAuth({
    database: pool, secret, baseURL, basePath: '/api/auth', trustedOrigins: [baseURL],
    emailAndPassword: {
      enabled: true, minPasswordLength: 8, revokeSessionsOnPasswordReset: true, resetPasswordTokenExpiresIn: 3600,
      ...(mail && { sendResetPassword: async ({ user, token }) => send(user.email, 'Ek Frame: reset your password / পাসওয়ার্ড বদলান',
        `Open this link to choose a new password. It works for one hour.\nনতুন পাসওয়ার্ড দিতে এই লিংক খুলুন। এক ঘণ্টা কাজ করবে।\n\n${baseURL}/newpass?token=${encodeURIComponent(token)}\n\nIf you did not ask for this, ignore this email.\nআপনি না চাইলে এই ইমেইল এড়িয়ে যান।`) }),
    },
    ...(mail && { emailVerification: { sendOnSignUp: true, autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, token }) => send(user.email, 'Ek Frame: confirm your email / ইমেইল নিশ্চিত করুন',
        `Open this link to confirm your email.\nইমেইল নিশ্চিত করতে এই লিংক খুলুন।\n\n${verify(token, '/dashboard')}`) } }),
    ...(google && { socialProviders: { google } }),
    user: {
      additionalFields: {
        bio: { type: 'string', required: false },
        role: { type: 'string', input: false, defaultValue: 'member' },
        suspended: { type: 'boolean', input: false, defaultValue: false },
      },
      deleteUser: { enabled: true },
      // পুরোনো ঠিকানায় সম্মতি, তারপর নতুন ঠিকানায় নিশ্চিতকরণ
      ...(mail && { changeEmail: { enabled: true, sendChangeEmailConfirmation: async ({ user, newEmail, token }) => send(user.email, 'Ek Frame: approve your new email / নতুন ইমেইলে সম্মতি দিন',
        `Your account email is being changed to ${newEmail}. Open this link to approve it.\nআপনার অ্যাকাউন্টের ইমেইল বদলে ${newEmail} করা হচ্ছে। রাজি থাকলে লিংকটি খুলুন।\n\n${verify(token, '/settings')}\n\nIf this was not you, change your password.\nআপনি না করে থাকলে পাসওয়ার্ড বদলে ফেলুন।`) } }),
    },
    databaseHooks: {
      user: { create: { before: async u => tidy(u) }, update: { before: async u => tidy(u) } },
      session: { create: { before: async s => {
        const r = await pool.query('select suspended from "user" where id = $1', [s.userId]);
        if (r.rows[0]?.suspended) throw new APIError('FORBIDDEN', { code: 'SUSPENDED', message: 'This account is suspended' });
      } } },
    },
    rateLimit: { enabled: rateLimit, storage: 'database' },
    advanced: { ipAddress: { ipAddressHeaders: ['x-ek-ip'] } },
  });
}
