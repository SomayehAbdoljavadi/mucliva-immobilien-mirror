// Owner explicitly requested restoration on December 17, 2026.
export const PUBLIC_SITE_OFFLINE = false;
const projectId = '909ad7b8-9907-45fc-a877-62bee1bbccf8';

export function isPrivatePreviewUrl(url: string): boolean {
  const hostname = new URL(url).hostname.toLowerCase();
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]') return true;
  if (hostname === `project--${projectId}-dev.lovable.app`) return true;
  if (hostname === `live--${projectId}.lovable.app`) return true;
  // Only this project's preview hosts, not arbitrary preview-looking domains.
  const preview = new RegExp(`^id-preview(?:-[a-z0-9]+)?--${projectId}\\.lovable\\.app$`);
  const branded = new RegExp(`^live--${projectId}(?:-thr_[a-z0-9]+)?\\.[a-z0-9-]+\\.lovable\\.app$`);
  return preview.test(hostname) || branded.test(hostname);
}

export function shouldBlockPublicRequest(url: string): boolean {
  return PUBLIC_SITE_OFFLINE && !isPrivatePreviewUrl(url);
}

export function canonicalPublicRedirect(url: string): Response | undefined {
  const destination = new URL(url);
  if (destination.hostname.toLowerCase() !== 'www.mucliva.de') return undefined;
  destination.hostname = 'mucliva.de';
  destination.protocol = 'https:';
  destination.port = '';
  return Response.redirect(destination.href, 308);
}

export function maintenanceResponse(): Response {
  return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Website temporarily unavailable</title></head><body><main><h1>Website temporarily unavailable</h1></main></body></html>', {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, max-age=0', 'Retry-After': '86400', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}