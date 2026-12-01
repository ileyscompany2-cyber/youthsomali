import { PrismaClient } from '@prisma/client';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

// Keep a single pool per serverless process. DATABASE_URL_POOLED is set by
// the Prisma Postgres integration; DATABASE_URL remains the migration URL.
export const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL_POOLED });

export const auth = betterAuth({
  baseURL: process.env.SITE_ORIGIN,
  secret: process.env.SESSION_SECRET,
  database: prismaAdapter(prisma, { provider: 'postgresql' }),
  emailAndPassword: { enabled: true, minPasswordLength: 12, autoSignIn: false },
  rateLimit: { enabled: true, storage: 'database', window: 60, max: 10 },
  // Registration is performed by an administrator script, never via an
  // exposed public sign-up route.
  trustedOrigins: process.env.SITE_ORIGIN ? [process.env.SITE_ORIGIN] : [],
});
