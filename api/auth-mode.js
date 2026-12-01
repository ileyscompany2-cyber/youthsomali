export default {
  async fetch() {
    return Response.json({ mode: process.env.AUTH_PROVIDER === 'prisma' ? 'prisma' : 'auth0' }, { headers: { 'Cache-Control': 'no-store' } });
  },
};
