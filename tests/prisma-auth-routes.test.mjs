import test from 'node:test';
import assert from 'node:assert/strict';

process.env.DATABASE_URL_POOLED = 'postgresql://u:p@localhost/db';
process.env.SITE_ORIGIN = 'https://example.com';
process.env.SESSION_SECRET = 'a93f53a9665f2f46c2b0a57095da83e60c71a05b98b805fae66e8045d9ae88f1';
const { default: login } = await import('../api/auth-login.js');
const { default: mode } = await import('../api/auth-mode.js');

test('new login is disabled until explicitly configured', async () => {
  delete process.env.AUTH_PROVIDER;
  const result = await login.fetch(new Request('https://example.com/api/auth-login', { method: 'POST', body: '{}' }));
  assert.equal(result.status, 404);
  assert.equal((await (await mode.fetch()).json()).mode, 'auth0');
});

test('new login rejects methods other than POST', async () => {
  process.env.AUTH_PROVIDER = 'prisma';
  const result = await login.fetch(new Request('https://example.com/api/auth-login'));
  assert.equal(result.status, 405);
  assert.equal((await (await mode.fetch()).json()).mode, 'prisma');
});
