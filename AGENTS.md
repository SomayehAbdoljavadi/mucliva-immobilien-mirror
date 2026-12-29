<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep brand colors in semantic global CSS tokens and map them to Tailwind; shared controls inherit these roles to prevent page-specific palette drift.
- Use distinct TanStack leaf routes for public pages with the shared header/footer in the root; each page owns metadata and semantic content.
- Centralize editable listings, team profiles, district descriptions and photography in the site data module; only verified listings and team records may populate catalogs.
- Keep wizard drafts only in the root React provider during navigation, never persistent browser storage, so personal data does not remain on shared devices.
- Public inquiry intake is write-only through a validated server function with signed anti-spam challenge, honeypot and atomic per-email rate limiting; inquiry records have no browser read grants.
- Store submitted inquiries in Lovable Cloud first; the internal notification email is sent afterwards from the same server function and its failure must never undo or hide the stored inquiry. Visitor-facing copy never promises email delivery.
- Prebundle the shared React, Slot and discovered client dependency graph at startup; this prevents late optimizer passes from mixing React instances in an open preview.
- The site is German (default, unprefixed URLs) and English (/en/* via the i18n-routes map); language comes from the URL so SSR and hydration match. Components write German text through t() and German paths through the localized Link; English lives in the translations catalog, and legal pages keep German as authoritative. Only non-personal theme, language and notice-dismissal flags may be persisted.
- Brand images rendered on the site are bundled files imported from src/assets, not Lovable asset pointers: production also deploys to a self-hosted Cloudflare Worker that does not serve /__l5e/ asset URLs.
- Digital business cards share one component and a central person-data module; QR codes always encode the permanent production URL so printed or shared codes never point to preview hosts.

- The self-hosted mucliva.de Worker has no server secrets, so its forms post to the Lovable-hosted /api/public/inquiry (CORS limited to mucliva.de); intake logic lives once in src/lib/inquiries.server.ts and both paths call it.
- Seller checklist generation uses a dedicated streaming Gateway server endpoint and shared validated schema; one-use signed challenges and atomic private quotas bound public usage, while property descriptions and results remain transient to avoid storing seller details.
- Keep the reversible availability gate disabled during normal operation; only explicit owner shutdown requests enable it. Canonical www redirects preserve paths and queries; preview access and email settings stay unchanged.

- Keep professional sales references in the sanitized references module, separate from available listings; never store confidential source addresses or individual prices in public assets or code.
