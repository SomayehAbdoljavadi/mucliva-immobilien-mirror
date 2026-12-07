# Reversible public maintenance

The owner requested that the public website stay unavailable until they explicitly request restoration.

## Application control

`src/lib/site-availability.ts` contains `PUBLIC_SITE_OFFLINE = true`. The server entry and request middleware return a plain **Website temporarily unavailable** response with HTTP 503, no-store and noindex headers for public requests, before page rendering or form handlers. This project's exact private preview host patterns and localhost remain accessible. No email settings, DNS records, existing content or inquiry records are changed.

Restore only on an explicit owner request: set `PUBLIC_SITE_OFFLINE` to `false`, run the availability tests with the expected restored state, save and publish the change. Restore each separately hosted deployment as well. Do not silently roll back the code or remove content.

## Separate mucliva.de hosting — owner action required

mucliva.de is not connected to this Lovable project's domain hosting. Cloudflare serves the website independently. The repository workflow mirrors main to `SomayehAbdoljavadi/mucliva-immobilien-mirror` but contains no hosting deployment step. Exact Cloudflare application/deployment controls cannot be verified from this repository; there is no accessible Cloudflare connection in this session. Cloudflare app deployment is not supported by the Lovable connector.

In the existing hosting account, identify the application and production deployment serving `mucliva.de` and `www.mucliva.de`. Preserve the current deployment/version and all existing configuration. Enable an all-path, all-method maintenance response at that hosting layer, covering both hostnames, downloadable files, APIs, form submissions, and any alternate public address of the same application. It must return the plain text **Website temporarily unavailable**, HTTP 503 and Cache-Control no-store; do not use a homepage-only redirect or a browser-side banner. Do not modify MX/SPF/DKIM/DMARC, mail accounts, nameservers or notify.mucliva.de. Revert the maintenance control or reactivate the preserved deployment only after the owner requests restoration.

Before calling the shutdown complete, independently check both hostnames, German/English direct pages, digital cards, downloadable vCards/PDFs, and POST form endpoints. Also verify the Lovable published URL separately. Static files may be served by the hosting edge before application middleware: if still public, the hosting owner must block those at the hosting layer or use Lovable's Unpublish control as a fallback (this preserves the editor/preview but does not show the requested custom 503 page).

## Private seller checklist

The property-description checklist is retained in the source and private valuation-page preview. Real German apartment and English house generations, tick-off states and text downloads were verified. It must not be publicly exposed while maintenance is enabled.