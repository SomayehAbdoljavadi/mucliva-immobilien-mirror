import image01 from '@/assets/references/reference-01.webp';
import small01 from '@/assets/references/reference-01-640.webp';
import image02 from '@/assets/references/reference-02.webp';
import small02 from '@/assets/references/reference-02-640.webp';
import image03 from '@/assets/references/reference-03.webp';
import small03 from '@/assets/references/reference-03-640.webp';
import image04 from '@/assets/references/reference-04.webp';
import small04 from '@/assets/references/reference-04-640.webp';
import image05 from '@/assets/references/reference-05.webp';
import small05 from '@/assets/references/reference-05-640.webp';
import image06 from '@/assets/references/reference-06.webp';
import small06 from '@/assets/references/reference-06-640.webp';
import image07 from '@/assets/references/reference-07.webp';
import small07 from '@/assets/references/reference-07-640.webp';
import image08 from '@/assets/references/reference-08.webp';
import small08 from '@/assets/references/reference-08-640.webp';
import image09 from '@/assets/references/reference-09.webp';
import small09 from '@/assets/references/reference-09-640.webp';
import image10 from '@/assets/references/reference-10.webp';
import small10 from '@/assets/references/reference-10-640.webp';
import image11 from '@/assets/references/reference-11.webp';
import small11 from '@/assets/references/reference-11-640.webp';
import image12 from '@/assets/references/reference-12.webp';
import small12 from '@/assets/references/reference-12-640.webp';
import image13 from '@/assets/references/reference-13.webp';
import small13 from '@/assets/references/reference-13-640.webp';
import image14 from '@/assets/references/reference-14.webp';
import small14 from '@/assets/references/reference-14-640.webp';
import image15 from '@/assets/references/reference-15.webp';
import small15 from '@/assets/references/reference-15-640.webp';
export type ImageClassification = 'verified_original' | 'representative' | 'ai_generated';
export type ReferenceImage = { src: string; small: string; classification: ImageClassification; alt: { de: string; en: string } };
export type ReferenceProperty = { id: string; propertyType: string; category: 'apartment' | 'house' | 'other'; city: string; district: string; roomCount: number | null; status: 'sold'; images: ReferenceImage[]; featured: boolean; displayOrder: number };
// Only sanitized public facts. Never add addresses, individual prices or client details here.
export const referenceSettings = { aggregateVolume: 6848000, showAggregateVolume: true };
export const referenceProperties: ReferenceProperty[] = [
  { id: '01', propertyType: 'Immobilie in Garching', category: 'other', city: 'Garching', district: '', roomCount: null, status: 'sold', featured: false, displayOrder: 1, images: [{ src: image01, small: small01, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: Immobilie – Garching; keine Originalaufnahme', en: 'Illustration: Property – Garching; not the actual sold property' } }] },
  { id: '02', propertyType: '1-Zimmer-Apartment', category: 'apartment', city: 'München', district: '', roomCount: 1, status: 'sold', featured: false, displayOrder: 2, images: [{ src: image02, small: small02, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 1-Zimmer-Apartment – München; keine Originalaufnahme', en: 'Illustration: One-room apartment – Munich; not the actual sold property' } }] },
  { id: '03', propertyType: '3-Zimmer-Wohnung', category: 'apartment', city: 'München', district: '', roomCount: 3, status: 'sold', featured: false, displayOrder: 3, images: [{ src: image03, small: small03, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 3-Zimmer-Wohnung – München; keine Originalaufnahme', en: 'Illustration: Three-room apartment – Munich; not the actual sold property' } }] },
  { id: '04', propertyType: '1-Zimmer-Wohnung', category: 'apartment', city: 'Neufahrn', district: '', roomCount: 1, status: 'sold', featured: false, displayOrder: 4, images: [{ src: image04, small: small04, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 1-Zimmer-Wohnung – Neufahrn; keine Originalaufnahme', en: 'Illustration: One-room apartment – Neufahrn; not the actual sold property' } }] },
  { id: '05', propertyType: 'Reihenmittelhaus', category: 'house', city: 'Neufahrn', district: '', roomCount: null, status: 'sold', featured: true, displayOrder: 5, images: [{ src: image05, small: small05, classification: 'representative', alt: { de: 'Symbolbild: Reihenmittelhaus – Neufahrn; keine Originalaufnahme', en: 'Illustration: Mid-terrace house – Neufahrn; not the actual sold property' } }] },
  { id: '06', propertyType: 'Doppelhaushälfte', category: 'house', city: 'Gröbenzell', district: '', roomCount: null, status: 'sold', featured: true, displayOrder: 6, images: [{ src: image06, small: small06, classification: 'representative', alt: { de: 'Symbolbild: Doppelhaushälfte – Gröbenzell; keine Originalaufnahme', en: 'Illustration: Semi-detached house – Gröbenzell; not the actual sold property' } }] },
  { id: '07', propertyType: '2-Zimmer-Erdgeschosswohnung', category: 'apartment', city: 'München', district: 'Berg am Laim', roomCount: 2, status: 'sold', featured: false, displayOrder: 7, images: [{ src: image07, small: small07, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 2-Zimmer-Erdgeschosswohnung – München – Berg am Laim; keine Originalaufnahme', en: 'Illustration: Two-room ground-floor apartment – Munich – Berg am Laim; not the actual sold property' } }] },
  { id: '08', propertyType: '1-Zimmer-Wohnung', category: 'apartment', city: 'München', district: 'Pasing', roomCount: 1, status: 'sold', featured: false, displayOrder: 8, images: [{ src: image08, small: small08, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 1-Zimmer-Wohnung – München – Pasing; keine Originalaufnahme', en: 'Illustration: One-room apartment – Munich – Pasing; not the actual sold property' } }] },
  { id: '09', propertyType: '4-Zimmer-Wohnung', category: 'apartment', city: 'München', district: 'Neuperlach', roomCount: 4, status: 'sold', featured: false, displayOrder: 9, images: [{ src: image09, small: small09, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 4-Zimmer-Wohnung – München – Neuperlach; keine Originalaufnahme', en: 'Illustration: Four-room apartment – Munich – Neuperlach; not the actual sold property' } }] },
  { id: '10', propertyType: '2-Zimmer-Wohnung', category: 'apartment', city: 'München', district: 'Bogenhausen', roomCount: 2, status: 'sold', featured: false, displayOrder: 10, images: [{ src: image10, small: small10, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 2-Zimmer-Wohnung – München – Bogenhausen; keine Originalaufnahme', en: 'Illustration: Two-room apartment – Munich – Bogenhausen; not the actual sold property' } }] },
  { id: '11', propertyType: '3-Zimmer-Wohnung', category: 'apartment', city: 'München', district: 'Moosach', roomCount: 3, status: 'sold', featured: false, displayOrder: 11, images: [{ src: image11, small: small11, classification: 'representative', alt: { de: 'Symbolbild: 3-Zimmer-Wohnung – München – Moosach; keine Originalaufnahme', en: 'Illustration: Three-room apartment – Munich – Moosach; not the actual sold property' } }] },
  { id: '12', propertyType: '3-Zimmer-Etagenwohnung', category: 'apartment', city: 'München', district: 'Nymphenburg', roomCount: 3, status: 'sold', featured: true, displayOrder: 13, images: [{ src: image12, small: small12, classification: 'representative', alt: { de: 'Symbolbild: 3-Zimmer-Etagenwohnung – München – Nymphenburg; keine Originalaufnahme', en: 'Illustration: Three-room apartment – Munich – Nymphenburg; not the actual sold property' } }] },
  { id: '13', propertyType: '3-Zimmer-Wohnung', category: 'apartment', city: 'Neufahrn', district: '', roomCount: 3, status: 'sold', featured: false, displayOrder: 12, images: [{ src: image13, small: small13, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 3-Zimmer-Wohnung – Neufahrn; keine Originalaufnahme', en: 'Illustration: Three-room apartment – Neufahrn; not the actual sold property' } }] },
  { id: '14', propertyType: '2-Zimmer-Erdgeschosswohnung', category: 'apartment', city: 'München', district: 'Bogenhausen', roomCount: 2, status: 'sold', featured: false, displayOrder: 14, images: [{ src: image14, small: small14, classification: 'ai_generated', alt: { de: 'KI-generierte Visualisierung: 2-Zimmer-Erdgeschosswohnung – München – Bogenhausen; keine Originalaufnahme', en: 'Illustration: Two-room ground-floor apartment – Munich – Bogenhausen; not the actual sold property' } }] },
  { id: '15', propertyType: '3-Zimmer-Wohnung', category: 'apartment', city: 'München', district: 'Westpark', roomCount: 3, status: 'sold', featured: false, displayOrder: 15, images: [{ src: image15, small: small15, classification: 'representative', alt: { de: 'Symbolbild: 3-Zimmer-Wohnung – München – Westpark; keine Originalaufnahme', en: 'Illustration: Three-room apartment – Munich – Westpark; not the actual sold property' } }] },
];
export function referenceStatistics(language: 'de' | 'en') {
 return [
  { label: 'Erfolgreiche Verkäufe', text: String(referenceProperties.length) },
  ...(referenceSettings.showAggregateVolume ? [{ label: 'Verkaufsvolumen', text: language === 'de' ? `${(referenceSettings.aggregateVolume / 1000000).toFixed(1).replace('.', ',')} Mio. €` : `€${(referenceSettings.aggregateVolume / 1000000).toFixed(1)} million` }] : []),
  { label: 'Verkäufe in München', text: String(referenceProperties.filter(p => p.city === 'München').length) },
 ];
}
export type ReferencesSearch = { category?: string; location?: string; shown?: number };
export function validateReferencesSearch(raw: Record<string, unknown>): ReferencesSearch {
  return { ...(typeof raw['category'] === 'string' ? { category: raw['category'] } : {}), ...(typeof raw['location'] === 'string' ? { location: raw['location'] } : {}), ...(typeof raw['shown'] === 'number' && Number.isFinite(raw['shown']) ? { shown: raw['shown'] } : {}) };
}
export function filterReferences(category = '', location = '') {
  return referenceProperties.filter(p => (!['apartment','house','other'].includes(category) || p.category === category) &&
    (!['munich','surrounding','Garching','Neufahrn','Gröbenzell'].includes(location) || (location === 'munich' ? p.city === 'München' : location === 'surrounding' ? p.city !== 'München' : p.city === location))).sort((a, b) => a.displayOrder - b.displayOrder);
}
export function visibleReferenceCount(shown = 6) { return Math.max(6, Math.min(15, Math.floor(shown / 6) * 6)); }
export function referencesHead(language: 'de' | 'en') {
 const path = language === 'de' ? '/referenzen' : '/en/references';
 const title = language === 'de' ? 'Erfolgreich verkaufte Immobilien in München | MUCLIVA' : 'Successfully Sold Properties in Munich | MUCLIVA';
 const description = language === 'de' ? 'Entdecken Sie ausgewählte Verkaufsreferenzen unseres Teammitglieds Kiarash Pahlevani in München, Garching, Neufahrn und Gröbenzell.' : 'Explore selected property sales handled by our team member Kiarash Pahlevani in Munich and the surrounding area.';
 return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: 'https://mucliva.de' + path }, { property: 'og:locale', content: language === 'de' ? 'de_DE' : 'en_GB' }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: 'https://mucliva.de' + path }, { rel: 'alternate', hrefLang: 'de', href: 'https://mucliva.de/referenzen' }, { rel: 'alternate', hrefLang: 'en', href: 'https://mucliva.de/en/references' }, { rel: 'alternate', hrefLang: 'x-default', href: 'https://mucliva.de/referenzen' }] };
}
