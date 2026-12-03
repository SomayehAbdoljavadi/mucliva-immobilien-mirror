import { createFileRoute } from '@tanstack/react-router';
import { inquirySchema } from '@/lib/inquiry-schema';
import { createChallenge, processInquiry } from '@/lib/inquiries.server';

// Write-only intake for the self-hosted mucliva.de deployment, which has no server keys.
// Same checks as the server function: signed challenge, honeypot, schema, DB rate limit.
const ALLOWED = new Set(['https://mucliva.de', 'https://www.mucliva.de']);
function cors(request: Request): Record<string, string> {
  const origin = request.headers.get('origin') ?? '';
  return ALLOWED.has(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
    : { Vary: 'Origin' };
}
const json = (request: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors(request) } });

export const Route = createFileRoute('/api/public/inquiry')({
  server: {
    handlers: {
      OPTIONS: ({ request }) => new Response(null, { status: 204, headers: cors(request) }),
      GET: async ({ request }) => {
        const challenge = await createChallenge();
        return challenge ? json(request, { challenge }) : json(request, { error: 'Das Formular ist momentan nicht verfügbar.' }, 503);
      },
      POST: async ({ request }) => {
        const parsed = inquirySchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json(request, { error: parsed.error.issues[0]?.message ?? 'Bitte prüfen Sie Ihre Angaben.' }, 400);
        try { return json(request, await processInquiry(parsed.data)); }
        catch (e) { return json(request, { error: e instanceof Error ? e.message : 'Ihre Anfrage konnte nicht gespeichert werden.' }, 400); }
      },
    },
  },
});
