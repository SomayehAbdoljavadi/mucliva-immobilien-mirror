# Professional references — preview review

Do not publish until the owner approves. No DNS, email, hosting settings or business-card data were changed.

## Routes
- German: /referenzen
- English: /en/references

## Editing future references
The sanitized public dataset is `src/lib/references.ts`. Add a unique ID, confirmed public property type/category/city/district, confirmed room count or null, sold status, display order, featured flag, and images. Keep confidential source documents outside the repository. Never add an individual price, street address, client detail, precise coordinates, or inferred amenities.

Bundle optimized WebP images in `src/assets/references/`, with a 640px responsive variant. Local imports intentionally preserve compatibility with the existing self-hosted Worker. Set image classification to `representative`, `ai_generated`, or `verified_original`; only use the last after confirming authenticity, mapping and usage rights. Supply German and English alt text. Each image is individually classified, so galleries can mix classifications safely. Multiple images automatically enable previous/next buttons, arrow keys and swipe. No gallery controls show for the current one-image records.

Add any new property-type translations to `src/lib/translations.ts`. Counts are calculated from the dataset. `referenceSettings.aggregateVolume` is the independently approved aggregate; update it separately when references change. Set `showAggregateVolume` to false to hide it. It is not derived from individual prices.

## Image provenance
All rendered assets use `reference-NN.webp` and `reference-NN-640.webp`. The five uploaded originals were PNG, not WebP; they were encoded to WebP without modifying their visual composition. No original property photographs have been verified.

| ID | Image source | Classification |
| --- | --- | --- |
| 01 | Newly generated Garching facade detail | ai_generated |
| 02 | Newly generated compact Munich one-room apartment | ai_generated |
| 03 | Newly generated Munich living/dining area | ai_generated |
| 04 | Newly generated Neufahrn studio | ai_generated |
| 05 | Uploaded Sunlit Townhouse Garden Patio-3 | representative |
| 06 | Uploaded Sunny Modern House and Garden-4 | representative |
| 07 | Newly generated ground-floor living area, Berg am Laim | ai_generated |
| 08 | Newly generated compact Pasing apartment | ai_generated |
| 09 | Newly generated Neuperlach family living/dining area | ai_generated |
| 10 | Newly generated Bogenhausen living room | ai_generated |
| 11 | Uploaded Airy Scandinavian Living Room Retreat-1 | representative |
| 12 | Uploaded Scandinavian Living Room with Autumn Views-5 | representative |
| 13 | Newly generated Neufahrn family living area | ai_generated |
| 14 | Newly generated distinct Bogenhausen ground-floor living room | ai_generated |
| 15 | Uploaded Sunlit Scandinavian Living Room-2 | representative |

Ten individual generation jobs used the Lovable media CLI, with uploaded images as visual references. The source TXT was neither committed nor uploaded to public storage. Only sanitized city/district facts and the approved aggregate EUR 6,848,000 are in public code.

## Verification
- Production build succeeded; 58 tests passed.
- Browser checked German/English routes, both language-switch directions, six-at-a-time loading (6/12/15), combined filters, empty results, reset, URL reload persistence, each location and all 15 images/disclosures.
- Checked 375, 390, 768, 1024, 1440 and 1920px without horizontal overflow; correct 1/2/3-column layouts.
- Checked navigation, footer, homepage featured IDs 05/06/12, valuation/contact links, keyboard focus, hover, dark theme and reduced motion.
- All four existing bilingual business cards returned 200 and rendered their correct names. Contact fields remained interactive; no real submission or notification email was sent for this frontend-only request.
- Sitemap includes both new paths; metadata uses mucliva.de canonical and hreflang URLs. No available-offer structured data was added.
- Final browser checks reported no page or console errors.

## Remaining owner review
Approve the visual presentation and professional attribution before publishing. Confirm image authenticity, mapping and usage rights before replacing any disclosure with verified-original status. Confirm whether to retain the approved aggregate volume on publication. Actual multi-image gallery interactions await a future verified image set; only one image per record is supplied now.
