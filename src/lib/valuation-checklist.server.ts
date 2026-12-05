import { GatewayError, streamResponse } from '@lovable.dev/ai-gateway';
import { checklistInputSchema, checklistSchema, checklistJsonSchema, checklistInstructions, type ChecklistEvent } from './valuation-checklist';

const origins = new Set(['https://mucliva.de', 'https://www.mucliva.de', 'https://mucliva-brand-refresh.lovable.app']);
function allowed(request: Request) {
  const origin = request.headers.get('origin');
  return !!origin && (origin === new URL(request.url).origin || origins.has(origin));
}
function headers(request: Request) {
  const origin = request.headers.get('origin') ?? '';
  return { 'Cache-Control': 'no-store', Vary: 'Origin', ...(allowed(request) ? {
    'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  } : {}) };
}
const json = (request: Request, body: unknown, status = 200) => Response.json(body, { status, headers: headers(request) });
async function sign(secret: string, text: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text))), b => b.toString(16).padStart(2, '0')).join('');
}
async function validChallenge(secret: string, challenge: string) {
  const [timestamp, nonce, signature, extra] = challenge.split('.');
  const age = Date.now() - Number(timestamp);
  if (!timestamp || !nonce || !signature || extra || !/^[a-f0-9]{64}$/.test(signature) || !Number.isFinite(age) || age < 1500 || age > 600000) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, new Uint8Array(signature.match(/.{2}/g)?.map(s => parseInt(s, 16)) ?? []), new TextEncoder().encode(`valuation:${timestamp}.${nonce}`));
}

export async function handleChecklist(request: Request): Promise<Response> {
  if (!allowed(request)) return json(request, { error: 'origin' }, 403);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: headers(request) });
  const secret = process.env['SUPABASE_SERVICE_ROLE_KEY'];
  if (!secret) return json(request, { error: 'unavailable' }, 503);
  if (request.method === 'GET') {
    const payload = `${Date.now()}.${crypto.randomUUID()}`;
    return json(request, { challenge: `${payload}.${await sign(secret, `valuation:${payload}`)}` });
  }
  // Read with a byte limit even when no Content-Length is sent.
  const reader = request.body?.getReader();
  if (!reader) return json(request, { error: 'invalid' }, 400);
  let size = 0;
  let body = '';
  const decoder = new TextDecoder();
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    size += chunk.value.byteLength;
    if (size > 16000) { await reader.cancel(); return json(request, { error: 'invalid' }, 413); }
    body += decoder.decode(chunk.value, { stream: true });
  }
  body += decoder.decode();
  let input: unknown;
  try { input = JSON.parse(body); } catch { return json(request, { error: 'invalid' }, 400); }
  const parsed = checklistInputSchema.safeParse(input);
  if (!parsed.success) return json(request, { error: 'invalid' }, 400);
  if (!await validChallenge(secret, parsed.data.challenge)) return json(request, { error: 'challenge' }, 400);
  // The trusted edge network identifier is hashed; the browser cannot supply its own quota key.
  const network = request.headers.get('cf-connecting-ip') ?? 'local-development';
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: claimed, error } = await supabaseAdmin.rpc('claim_valuation_checklist', {
    p_network: await sign(secret, `network:${network}`), p_nonce: await sign(secret, parsed.data.challenge),
  });
  if (error) { console.error('Checklist guard unavailable'); return json(request, { error: 'unavailable' }, 503); }
  if (!claimed) return json(request, { error: 'limit' }, 429);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let connected = true;
      const send = (event: ChecklistEvent) => { if (connected) { try { controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`)); } catch { connected = false; } } };
      send({ type: 'progress', phase: 'preparing' });
      try {
        const result = await streamResponse({
          model: 'openai/gpt-6-astra',
          instructions: checklistInstructions(parsed.data.language),
          input: [{ role: 'user', content: JSON.stringify({ property_description: parsed.data.description }) }],
          reasoning: { effort: 'low' },
          text: { format: { type: 'json_schema', name: 'valuation_preparation', strict: true, schema: checklistJsonSchema } },
        });
        let text = '';
        let completed = false;
        let refused = false;
        for await (const event of result) {
          if (event.type === 'response.output_text.delta') {
            if (!text) send({ type: 'progress', phase: 'writing' });
            text += event.delta;
          }
          if (event.type === 'response.refusal.delta' || event.type === 'response.refusal.done') refused = true;
          if (event.type === 'response.completed') completed = true;
          if (event.type === 'response.failed' || event.type === 'response.incomplete' || event.type === 'error') throw new Error('Incomplete model response');
        }
        if (refused) send({ type: 'error', code: 'refused' });
        else if (!completed) send({ type: 'error', code: 'generation' });
        else send({ type: 'done', checklist: checklistSchema.parse(JSON.parse(text)) });
      } catch (error) {
        if (error instanceof GatewayError) {
          console.error('Checklist gateway failure', { code: error.code, outcome: error.outcome, recovery: error.recovery, ids: error.ids });
          send({ type: 'error', code: error.code === 'payment_required' ? 'credits' : error.code === 'rate_limited' ? 'busy' : 'generation' });
        } else { console.error('Checklist response failed'); send({ type: 'error', code: 'generation' }); }
      } finally { if (connected) { try { controller.close(); } catch { /* visitor left; generation still drained */ } } }
    },
  });
  return new Response(stream, { headers: { ...headers(request), 'Content-Type': 'application/x-ndjson; charset=utf-8', 'X-Content-Type-Options': 'nosniff' } });
}