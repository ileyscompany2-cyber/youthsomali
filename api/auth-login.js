import { auth } from '../server/prisma-auth.js';

export default {
  async fetch(request) {
    if (process.env.AUTH_PROVIDER !== 'prisma') return new Response(null, { status: 404 });
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const url = new URL('/api/auth/sign-in/email', request.url);
    return auth.handler(new Request(url, request));
  },
};
