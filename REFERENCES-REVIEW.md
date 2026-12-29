# Professional references — preview review

Do not publish until the owner approves. No DNS, email, hosting settings or business-card data were changed.

## Routes
- German: /referenzen
- English: /en/references

## Editing future references
The sanitized public dataset is `src/lib/references.ts`. Add a unique ID, confirmed public property type/category/city/district, confirmed room count or null, sold status, display order, featured flag, and images. Keep confidential source documents outside the repository. Never add an individual price, street address, client detail, precise coordinates, or inferred amenities.

Bundle optimized WebP images in `src/assets/references/`, with a 640px responsive variant. Local imports intentionally preserve compatibility with the existing self-hosted Worker. Set image classification to `representative`, `ai_generated`, or `verified_original`; only use the last after confirming authenticity, mapping and usage rights. Supply German and English alt text. Each image is individually classified, so galleries can mix classifications safely. Multiple images automatically enable previous/next buttons, arrow keys and swipe. No gallery controls show for the current one-image records.

Add any new property-type translations to `src/lib/translations.ts`. Only the dynamic filter matching-results count is displayed. Do not add career totals, sales statistics or aggregate transaction volume to the public website or structured data.

## Image provenance
All rendered assets use `reference-NN.webp` and `reference-NN-640.webp`. The five uploaded originals were PNG, not WebP; they were encoded to WebP without modifying their visual composition. No original property photographs have been verified.

| ID | Image source | Classification |
| --- | --- | --- |
| 01 | Newly generated Garching facade detail | ai_generated |
| 02 | Regenerated grey-and-white compact urban studio | ai_generated |
| 03 | Regenerated sage-green kitchen and dining area | ai_generated |
| 04 | Regenerated blue-accented sleeping studio | ai_generated |
| 05 | Uploaded Sunlit Townhouse Garden Patio-3 | representative |
| 06 | Uploaded Sunny Modern House and Garden-4 | representative |
| 07 | Regenerated moss-green garden-facing interior, Berg am Laim | ai_generated |
| 08 | Regenerated charcoal/walnut compact Pasing apartment | ai_generated |
| 09 | Regenerated navy-sofa family apartment with bookshelves | ai_generated |
| 10 | Regenerated classic walnut Bogenhausen interior | ai_generated |
| 11 | Uploaded Airy Scandinavian Living Room Retreat-1 | representative |
| 12 | Uploaded Scandinavian Living Room with Autumn Views-5 | representative |
| 13 | Regenerated blue-and-white family kitchen/dining area | ai_generated |
| 14 | Regenerated terracotta/stone ground-floor interior | ai_generated |
| 15 | Uploaded Sunlit Scandinavian Living Room-2 | representative |

Nine replacement images were generated independently via the Lovable media CLI. Property 01 was retained. Supplied images 05/06/11/12/15 and their responsive variants are byte-for-byte unchanged. The source TXT was neither committed nor uploaded to public storage. Only sanitized property facts are in public code; aggregate transaction volume has been removed.

## Verification
- Latest automatic build check passed; 61 tests passed.
- Browser checked German/English routes, both language-switch directions, six-at-a-time loading (6/12/15), combined filters, empty results, reset, URL reload persistence, each location and all 15 images/disclosures.
- Checked 375, 390, 768, 1024, 1440 and 1920px without horizontal overflow; correct 1/2/3-column layouts.
- Checked navigation, footer, homepage featured IDs 05/06/12, valuation/contact links, keyboard focus, hover, dark theme and reduced motion.
- All four existing bilingual business cards returned 200 and rendered their correct names. Contact fields remained interactive; no real submission or notification email was sent for this frontend-only request.
- Sitemap includes both new paths; metadata uses mucliva.de canonical and hreflang URLs. No available-offer structured data was added.
- Final browser checks reported no page or console errors.

## Remaining owner review
Approve the visual presentation and professional attribution before publishing. Confirm image authenticity, mapping and usage rights before replacing any disclosure with verified-original status. The owner subsequently requested removal of all statistics and public aggregate volume. Actual multi-image gallery interactions await a future verified image set; only one image per record is supplied now.

## December 29 image refinement
The owner approved the page design and aggregate statistics. Only generated imagery, statistics and localized labels were refined. IDs 12 and 13 exchange display positions to separate similar supplied living rooms; facts and image mapping remain unchanged. Homepage featured IDs remain 05/06/12.

The original counters could show lower intermediate values despite correct data. Counters now show final approved totals immediately, without count-up: DE 15 / 6,8 Mio. € / 10; EN 15 / €6.8 million / 10. Native language switching, reload, scroll, reduced motion, six viewport widths and German/English browser PDF text were checked. No individual transaction amounts are exposed. Full-portfolio visual review shows fifteen distinct images. Nothing is published.

## Final visual refinement (December 29)
The owner approved diversity, arrangement, design, statistics and brand consistency. Images 02, 04 and 08 were re-rendered from their previous versions as brighter, tidier, more welcoming variants with the same rooms and character (02 warmer neutrals, light wood and a plant; 04 neatly made bed and morning light; 08 daylight with the dark wood kept as contrast). Images 09 and 14 received exposure and colour-balance corrections only, with no regeneration. All other images, including property 01 and supplied 05/06/11/12/15, are byte-for-byte unchanged.

Disclosure labels are now small white text on a semi-transparent charcoal background, bottom right, always visible; the SOLD badge is unchanged. Property 01 is titled "Immobilie in Garching" / "Property in Garching". The introduction uses the owner's concise wording with one supporting note; the duplicate subtitle under the heading was removed, and the attribution below the statistics stays. Nothing is published.

## Selected examples wording (latest December 29 request)
The entire statistics banner, explanatory sentence, styles and public aggregate data are removed. Exact owner-supplied bilingual introductions describe selected examples from Kiarash’s broader career; homepage attribution now does the same. Filters sit directly below the introduction. All property records, images, badges, disclosures and unrelated settings are preserved. Preview only; no publication. Earlier statistics notes above describe superseded versions.

Latest verification: 60 tests pass; automatic build check passed. German and English portfolio and homepage checks passed, including exact copy, no statistics, 6/12/15 loading, combined filters/reset, disclosures, gold note border, 1280/768/390px layouts and no horizontal overflow or browser errors. All 30 reference WebP files match their pre-change fingerprints.
