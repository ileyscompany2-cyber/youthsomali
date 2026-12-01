import { auth, prisma } from '../server/prisma-auth.js';

const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = process.env.ADMIN_INITIAL_PASSWORD || '';
if (!email || password.length < 12) {
  console.error('Set ADMIN_EMAIL and an ADMIN_INITIAL_PASSWORD of at least 12 characters.');
  process.exitCode = 1;
} else {
  try {
    await auth.api.signUpEmail({ body: { name: 'Administrator', email, password } });
    console.log('Administrator account created.');
  } catch {
    console.error('Unable to create the account. It may already exist, or the database may be unavailable.');
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}
