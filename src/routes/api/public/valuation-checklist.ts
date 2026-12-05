import { createFileRoute } from '@tanstack/react-router';

async function handle({ request }: { request: Request }) {
  const { handleChecklist } = await import('@/lib/valuation-checklist.server');
  return handleChecklist(request);
}
export const Route = createFileRoute('/api/public/valuation-checklist')({
  server: { handlers: { GET: handle, POST: handle, OPTIONS: handle } },
});