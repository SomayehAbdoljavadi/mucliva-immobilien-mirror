import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/preferences';
import { filterReferences, referenceProperties, referenceSettings, visibleReferenceCount, type ReferenceProperty, type ReferencesSearch, type ImageClassification } from '@/lib/references';
import { Link } from './localized-link';

const attribution = 'Berufliche Verkaufsreferenzen von Kiarash Pahlevani. Einzelne Verkäufe erfolgten vor seiner Tätigkeit bei MUCLIVA.';
const privacyNote = 'Zum Schutz der Privatsphäre zeigen wir bei einzelnen Referenzen Symbolbilder oder KI-generierte Visualisierungen. Diese sind entsprechend gekennzeichnet und zeigen nicht die tatsächlich verkaufte Immobilie.';
export function ImageDisclosure({ classification }: { classification: ImageClassification }) {
 const { t } = useLanguage();
 return classification === 'verified_original' ? null : <span className="reference-disclosure">{t(classification === 'representative' ? 'Symbolbild' : 'KI-generierte Visualisierung')}</span>;
}
export function ReferencePropertyCard({ property, priority = false }: { property: ReferenceProperty; priority?: boolean }) {
 const { t, language } = useLanguage();
 const [index, setIndex] = useState(0);
 const touch = useRef<number | null>(null);
 const image = property.images[index] ?? property.images[0];
 const move = (direction: number) => setIndex(i => (i + direction + property.images.length) % property.images.length);
 if (!image) return null;
 const multiple = property.images.length > 1;
 return <article className="reference-card" data-testid={`reference-${property.id}`}>
  <div className="reference-image" {...(multiple ? { tabIndex: 0, role: 'group', 'aria-label': t('Referenzbilder'), onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1); } }, onTouchStart: (e: React.TouchEvent<HTMLDivElement>) => { touch.current = e.touches[0]?.clientX ?? null; }, onTouchEnd: (e: React.TouchEvent<HTMLDivElement>) => { const end = e.changedTouches[0]?.clientX; if (touch.current !== null && end !== undefined && Math.abs(end - touch.current) > 50) move(end < touch.current ? 1 : -1); touch.current = null; } } : {})}>
   <img src={image.src} srcSet={`${image.small} 640w, ${image.src} 1536w`} sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 1023px) 45vw, 360px" alt={image.alt[language]} width={1536} height={1024} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
   <span className="reference-sold">{t('VERKAUFT')}</span><ImageDisclosure classification={image.classification}/>
   {multiple && <div className="reference-gallery"><Button variant="premium" size="icon" aria-label={t('Vorheriges Bild')} onClick={() => move(-1)}><ChevronLeft/></Button><span>{index + 1} / {property.images.length}</span><Button variant="premium" size="icon" aria-label={t('Nächstes Bild')} onClick={() => move(1)}><ChevronRight/></Button></div>}
  </div>
  <div className="reference-caption"><span className="reference-location">{t(property.city)}{property.district && ` – ${property.district}`}</span><h3>{t(property.propertyType)}</h3></div>
 </article>;
}
export function ReferencesStatistics() {
 const { t, language } = useLanguage();
 const section = useRef<HTMLDivElement>(null);
 const [progress, setProgress] = useState(1);
 useEffect(() => {
  if (!section.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0; let started = false;
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(e => e.isIntersecting) || started) return;
   started = true; observer.disconnect(); const start = performance.now();
   const tick = (now: number) => { const next = Math.min(1, (now - start) / 950); setProgress(1 - Math.pow(1 - next, 3)); if (next < 1) frame = requestAnimationFrame(tick); };
   frame = requestAnimationFrame(tick);
  }, { threshold: 0.3 });
  observer.observe(section.current); return () => { observer.disconnect(); cancelAnimationFrame(frame); };
 }, []);
 const count = referenceProperties.length; const munich = referenceProperties.filter(p => p.city === 'München').length;
 const volume = referenceSettings.aggregateVolume / 1000000;
 const values = [{ value: count, label: 'Erfolgreiche Verkäufe', text: (n: number) => String(Math.round(n)) }, ...(referenceSettings.showAggregateVolume ? [{ value: volume, label: 'Verkaufsvolumen', text: (n: number) => language === 'de' ? `${n.toFixed(1).replace('.', ',')} Mio. €` : `€${n.toFixed(1)}M` }] : []), { value: munich, label: 'Verkäufe in München', text: (n: number) => String(Math.round(n)) }];
 return <div className="reference-stats-wrap" ref={section}><div className="reference-stats" style={{ gridTemplateColumns: `repeat(${values.length}, minmax(0, 1fr))` }}>{values.map(v => <div key={v.label}><span className="reference-stat-number" aria-hidden="true">{v.text(v.value * progress)}</span><span className="sr-only">{v.text(v.value)}</span><span className="reference-stat-label">{t(v.label)}</span></div>)}</div><p className="reference-stat-note">{t('Die Kennzahlen beziehen sich auf die dargestellten beruflichen Referenzen von Kiarash Pahlevani.')}</p></div>;
}
export function ReferencesCTA() {
 const { t } = useLanguage();
 return <section className="reference-cta"><div className="container"><span className="eyebrow">{t('IHR NÄCHSTER SCHRITT')}</span><h2>{t('Möchten auch Sie Ihre Immobilie erfolgreich verkaufen?')}</h2><p>{t('Wir begleiten Sie persönlich und mit regionaler Marktkenntnis durch den gesamten Verkaufsprozess – von der ersten Bewertung bis zum erfolgreichen Abschluss.')}</p><div className="reference-cta-actions"><Button variant="premium" asChild><Link to="/bewertung">{t('Immobilie bewerten')}<ArrowUpRight/></Link></Button><Button variant="outline" asChild><Link to="/kontakt">{t('Persönliche Beratung')}<ArrowUpRight/></Link></Button></div></div></section>;
}
export function ReferencesPage({ search, onChange }: { search: ReferencesSearch; onChange: (next: ReferencesSearch) => void }) {
 const { t } = useLanguage();
 const category = ['apartment','house','other'].includes(search.category ?? '') ? search.category ?? '' : '';
 const location = ['munich','surrounding','Garching','Neufahrn','Gröbenzell'].includes(search.location ?? '') ? search.location ?? '' : '';
 const filtered = filterReferences(category, location); const shown = visibleReferenceCount(search.shown);
 return <div className="page-enter references-page"><section className="reference-intro container"><div><span className="eyebrow">{t('REFERENZEN')}</span><h1>{t('Erfolgreich verkauft')}</h1><p className="reference-subtitle">{t('Ausgewählte Verkaufsreferenzen in München und Umgebung.')}</p></div><div className="reference-intro-copy"><p>{t('Hinter jeder Immobilie steht eine persönliche Geschichte. Entdecken Sie ausgewählte Immobilienverkäufe, die unser Teammitglied Kiarash Pahlevani im Laufe seiner beruflichen Tätigkeit erfolgreich begleitet hat.')}</p><p className="reference-attribution">{t(attribution)}</p></div></section><div className="container"><ReferencesStatistics/></div><section className="reference-portfolio container" aria-label={t('Referenzen')}><div className="reference-filters"><div className="reference-type-filters" role="group" aria-label={t('Immobilienart')}>{[['','Alle Immobilien'],['apartment','Wohnungen'],['house','Häuser'],['other','Sonstige']].map(([value = '', label = '']) => <button key={value} type="button" aria-pressed={category === value} onClick={() => onChange({ ...search, category: value, shown: 6 })}>{t(label)}</button>)}</div><label className="reference-location-filter">{t('Standort')}<select value={location} onChange={e => onChange({ ...search, location: e.target.value, shown: 6 })}>{[['','Alle Standorte'],['munich','München'],['surrounding','Umland'],['Garching','Garching'],['Neufahrn','Neufahrn'],['Gröbenzell','Gröbenzell']].map(([value = '', label = '']) => <option key={value} value={value}>{t(label)}</option>)}</select></label></div><div className="reference-results"><span role="status" aria-live="polite">{filtered.length} {t('passende Referenzen')}</span><Button variant="ghost" size="sm" onClick={() => onChange({})}>{t('Filter zurücksetzen')}</Button></div><div className="reference-grid">{filtered.slice(0, shown).map((p, i) => <ReferencePropertyCard key={p.id} property={p} priority={i === 0}/>)}</div>{!filtered.length && <p className="reference-empty">{t('Keine passenden Referenzen.')}</p>}{shown < filtered.length && <div className="reference-more"><Button variant="outline" onClick={() => onChange({ ...search, shown: shown + 6 })}>{t('Weitere Referenzen anzeigen')}<ArrowUpRight/></Button></div>}<p className="reference-privacy-note">{t(privacyNote)}</p></section><ReferencesCTA/></div>;
}
export function FeaturedReferences() {
 const { t } = useLanguage();
 return <section className="section featured-references"><div className="container"><div className="section-intro"><div><span className="eyebrow">{t('REFERENZEN')}</span><h2>{t('Erfolgreich verkauft')}</h2></div><Link className="text-link" to="/referenzen">{t('Alle Referenzen entdecken')}<ArrowUpRight size={16}/></Link></div><p className="reference-attribution">{t(attribution)}</p><div className="reference-grid">{referenceProperties.filter(p => p.featured).map(p => <ReferencePropertyCard key={p.id} property={p}/>)}</div><p className="reference-privacy-note">{t(privacyNote)}</p></div></section>;
}
