import { createVercelFunction } from '../server/vercel-handler.js';
import { handler } from '../server/functions/auth-logout.js';
import { session } from '../server/functions/lib/security.js';

const legacy = createVercelFunction(handler);
export default {
  async fetch(request) {
    if (process.env.AUTH_PROVIDER !== 'prisma') return legacy.fetch(request);
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    try {
      await session({ headers: Object.fromEntries(request.headers.entries()) }, true);
      const { auth } = await import('../server/prisma-auth.js');
      return auth.handler(new Request(new URL('/api/auth/sign-out', request.url), request));
    } catch { return Response.json({ error: 'Not authorized' }, { status: 401 }); }
  },
};
