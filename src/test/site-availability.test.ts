import { describe, expect, it } from 'vitest';
import { canonicalPublicRedirect, isPrivatePreviewUrl, shouldBlockPublicRequest, maintenanceResponse } from '@/lib/site-availability';

describe('owner-authorized public restoration', () => {
  it.each(['https://mucliva.de', 'https://www.mucliva.de', 'https://mucliva-brand-refresh.lovable.app', 'https://project--909ad7b8-9907-45fc-a877-62bee1bbccf8.lovable.app'])('allows every restored public path on %s', origin => {
    for (const path of ['/', '/en', '/immobilien', '/en/properties', '/kontakt', '/en/contact', '/mehdi', '/kiarash-pahlevani', '/en/mehdi', '/en/kiarash', '/api/public/inquiry', '/api/public/valuation-checklist', '/_serverFn/test', '/downloads/cards/MUCLIVA_MehdiMardi.vcf']) expect(shouldBlockPublicRequest(`${origin}${path}`)).toBe(false);
  });
  it.each(['http://localhost:8080/en', 'https://id-preview--909ad7b8-9907-45fc-a877-62bee1bbccf8.lovable.app/en', 'https://id-preview-6--909ad7b8-9907-45fc-a877-62bee1bbccf8.lovable.app', 'https://id-preview-a123--909ad7b8-9907-45fc-a877-62bee1bbccf8.lovable.app', 'https://project--909ad7b8-9907-45fc-a877-62bee1bbccf8-dev.lovable.app', 'https://live--909ad7b8-9907-45fc-a877-62bee1bbccf8.workspace.lovable.app'])('keeps private previews accessible: %s', url => {
    expect(shouldBlockPublicRequest(url)).toBe(false);
  });
  it('rejects deceptive preview names and unrelated projects', () => {
    expect(isPrivatePreviewUrl('https://id-preview--another-project.lovable.app')).toBe(false);
    expect(isPrivatePreviewUrl('https://id-preview--909ad7b8-9907-45fc-a877-62bee1bbccf8.lovable.app.attacker.example')).toBe(false);
    expect(isPrivatePreviewUrl('https://mucliva.de/?host=localhost')).toBe(false);
  });
  it('returns 503 without caching or indexability', () => {
    const response = maintenanceResponse();
    expect(response.status).toBe(503);
    expect(response.headers.get('Cache-Control')).toBe('no-store, max-age=0');
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
  });
  it.each(['/', '/kontakt', '/en/contact', '/mehdi', '/en/mehdi', '/kiarash-pahlevani', '/en/kiarash'])('redirects www preserving path and query: %s', path => {
    const response = canonicalPublicRedirect(`https://www.mucliva.de${path}?source=card`);
    expect(response?.status).toBe(308);
    expect(response?.headers.get('Location')).toBe(`https://mucliva.de${path}?source=card`);
  });
  it('does not redirect the apex or private preview', () => {
    expect(canonicalPublicRedirect('https://mucliva.de/en')).toBeUndefined();
    expect(canonicalPublicRedirect('http://localhost:8080/en')).toBeUndefined();
  });
});