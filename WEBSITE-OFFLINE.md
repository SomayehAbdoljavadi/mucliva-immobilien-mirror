# Public restoration and reversible maintenance

The owner explicitly requested restoration on December 17, 2026. Maintenance is disabled. Live checks confirmed HTTP 200 without maintenance/noindex headers for mucliva.de and the published Lovable URL: homepage, English homepage, both contact pages and both bilingual digital cards. Browser checks confirmed language switching and the live intake challenge. www.mucliva.de still returns HTTP 522 and needs the hosting action below.

## Application control

`src/lib/site-availability.ts` contains `PUBLIC_SITE_OFFLINE = false`. The protected submission-function permissions have been restored for service_role only. The application redirects www.mucliva.de to https://mucliva.de with HTTP 308, preserving the path and query when the request reaches the application. The following describes the retained, inactive maintenance mechanism: The server entry and request middleware return a plain **Website temporarily unavailable** response with HTTP 503, no-store and noindex headers for public requests, before page rendering or form handlers. This project's exact private preview host patterns and localhost remain accessible. No email settings, DNS records, existing content or inquiry records are changed.

Restore only on an explicit owner request: set `PUBLIC_SITE_OFFLINE` to `false`, run the availability tests with the expected restored state, save and publish the change. Restore each separately hosted deployment as well. Do not silently roll back the code or remove content.

## Remaining www hosting action

mucliva.de is not connected to this Lovable project's domain hosting. Cloudflare serves the website independently. The repository workflow mirrors main to `SomayehAbdoljavadi/mucliva-immobilien-mirror` but contains no hosting deployment step. Exact Cloudflare application/deployment controls cannot be verified from this repository; there is no accessible Cloudflare connection in this session. Cloudflare app deployment is not supported by the Lovable connector.

In the existing Cloudflare account for mucliva.de, fix the www hostname's route/origin or configure a permanent redirect for all www requests to https://mucliva.de, preserving path and query. The apex is already verified online; do not replace its working deployment unnecessarily. Keep all other deployment settings and email records unchanged. The application already has the redirect, but www's HTTP 522 means requests do not reach it. This session did not deploy the separate Cloudflare application.

After fixing www, verify its homepage, /en/contact and /en/kiarash redirect to the matching apex paths, including query strings. Do not call the entire restoration complete until those live redirects pass. No email settings or email DNS have been changed.

## Seller checklist

The property-description checklist is retained in the source and private valuation-page preview. Real German apartment and English house generations, tick-off states and text downloads were verified. It is available again with public intake restored.