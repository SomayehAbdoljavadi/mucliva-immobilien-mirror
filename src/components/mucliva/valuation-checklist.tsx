import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ClipboardList, Download, Loader2, RotateCcw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/preferences';
import { checklistEventSchema, type ValuationChecklist } from '@/lib/valuation-checklist';
import { Link } from './localized-link';
import { SectionHeading } from './editorial';

const errorTexts: Record<string, string> = {
  invalid: 'Bitte beschreiben Sie Ihre Immobilie mit 30 bis 3.000 Zeichen und stimmen Sie der KI-Verarbeitung zu.',
  challenge: 'Die Sicherheitsprüfung ist abgelaufen. Bitte starten Sie die Erstellung erneut.',
  limit: 'Für dieses Netzwerk sind drei Erstellungen pro Stunde möglich. Bitte versuchen Sie es später erneut.',
  credits: 'Die KI-Checkliste ist derzeit nicht verfügbar. Sie können weiterhin eine persönliche Bewertung anfragen.',
  unavailable: 'Die KI-Checkliste ist derzeit nicht verfügbar. Sie können weiterhin eine persönliche Bewertung anfragen.',
  busy: 'Der KI-Dienst ist gerade ausgelastet. Bitte versuchen Sie es später erneut.',
  refused: 'Für diese Beschreibung konnte keine Checkliste erstellt werden. Bitte beschreiben Sie nur Ihre Immobilie.',
  generation: 'Die Erstellung konnte nicht abgeschlossen werden. Ihre Beschreibung bleibt erhalten. Bitte prüfen Sie sie, bevor Sie erneut starten.',
};
function endpoint() {
  return /(^|\.)mucliva\.de$/.test(window.location.hostname)
    ? 'https://mucliva-brand-refresh.lovable.app/api/public/valuation-checklist'
    : '/api/public/valuation-checklist';
}

export function ValuationChecklistSection() {
  const { t, language } = useLanguage();
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [pending, setPending] = useState(false);
  const [phase, setPhase] = useState<'preparing' | 'writing'>('preparing');
  const [error, setError] = useState('');
  const [checklist, setChecklist] = useState<ValuationChecklist | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const resultRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const total = checklist?.groups.reduce((sum, group) => sum + group.items.length, 0) ?? 0;

  async function generate(event: FormEvent) {
    event.preventDefault();
    if (busyRef.current) return;
    if (description.trim().length < 30 || !consent || website) { setError(errorTexts['invalid'] ?? ''); return; }
    busyRef.current = true;
    setPending(true); setPhase('preparing'); setError('');
    let gotResult = false;
    try {
      const url = endpoint();
      const challengeResponse = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
      const challengeBody = await challengeResponse.json();
      if (!challengeResponse.ok || typeof challengeBody.challenge !== 'string') throw new Error('unavailable');
      const wait = Number(challengeBody.challenge.split('.')[0]) + 1700 - Date.now();
      if (wait > 0 && wait < 5000) await new Promise(resolve => setTimeout(resolve, wait));
      const response = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, language, consent, website, challenge: challengeBody.challenge }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({ error: 'generation' }));
        throw new Error(typeof body.error === 'string' ? body.error : 'generation');
      }
      const reader = response.body?.getReader();
      if (!reader) throw new Error('generation');
      const decoder = new TextDecoder();
      let buffer = '';
      const consume = (line: string) => {
        if (!line.trim()) return;
        const message = checklistEventSchema.parse(JSON.parse(line));
        if (message.type === 'progress') setPhase(message.phase);
        if (message.type === 'error') throw new Error(message.code);
        if (message.type === 'done') { setChecklist(message.checklist); setChecked(new Set()); gotResult = true; }
      };
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        let newline = buffer.indexOf('\n');
        while (newline >= 0) { consume(buffer.slice(0, newline)); buffer = buffer.slice(newline + 1); newline = buffer.indexOf('\n'); }
      }
      buffer += decoder.decode();
      consume(buffer);
      if (!gotResult) throw new Error('generation');
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (error) {
      const code = error instanceof Error ? error.message : 'generation';
      setError(errorTexts[code] ?? errorTexts['generation'] ?? '');
    } finally { setPending(false); busyRef.current = false; }
  }

  function download() {
    if (!checklist) return;
    const content = [t('MUCLIVA · Ihre Vorbereitung'), checklist.summary, '', ...checklist.groups.flatMap((group, index) => [group.title, ...group.items.map((item, itemIndex) => `${checked.has(`${index}-${itemIndex}`) ? '[x]' : '[ ]'} ${item.task}\n    ${item.reason}`), '']), t('Offene Fragen'), ...checklist.questions.map(question => `• ${question}`), '', t('KI-generierte Orientierung, keine Preisbewertung oder Rechtsberatung. Bitte prüfen Sie die Angaben mit MUCLIVA.')].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `MUCLIVA-${language === 'en' ? 'preparation-checklist' : 'Vorbereitungscheckliste'}.txt`; link.click(); URL.revokeObjectURL(url);
  }

  return <section id="vorbereitung" className="section border-b border-border">
    <div className="container">
      <SectionHeading label={t('PERSÖNLICHE VORBEREITUNG · KI-UNTERSTÜTZT')}>{t('Ihre Immobilie.')}<br/><em>{t('Ihre Vorbereitung.')}</em></SectionHeading>
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <form onSubmit={generate} aria-label={t('Checkliste zur Bewertung vorbereiten')} className="min-w-0">
          <label className="field" htmlFor="checklist-description">
            <span>{t('Beschreiben Sie Ihre Immobilie')} *</span>
            <textarea id="checklist-description" rows={7} minLength={30} maxLength={3000} required disabled={pending} value={description} onChange={event => setDescription(event.target.value)} aria-describedby="checklist-description-note" placeholder={t('Zum Beispiel: Wohnung in Schwabing, 85 m², Baujahr 1985, vermietet, Bad 2019 erneuert. Ein Verkauf ist in sechs Monaten geplant.')} />
          </label>
          <div className="mt-2 flex justify-between gap-4 text-xs text-muted-foreground"><span id="checklist-description-note">{t('Art, Stadtteil, Fläche, Zustand und Verkaufsziel. Keine Namen, Kontaktdaten oder genaue Adresse.')}</span><span className="shrink-0">{description.length} / 3.000</span></div>
          <label className="consent"><input type="checkbox" required disabled={pending} checked={consent} onChange={event => setConsent(event.target.checked)}/><span>{t('Ich stimme zu, dass meine Beschreibung über Lovable AI Gateway von einem KI-Modell verarbeitet wird.')} <Link to="/datenschutz">{t('Datenschutzerklärung')}</Link></span></label>
          <label className="trap-field" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)}/></label>
          <Button type="submit" variant="premium" className="min-h-12 h-auto w-full whitespace-normal px-5 py-3 sm:w-auto" disabled={pending}>{pending ? <><Loader2 className="animate-spin"/>{t('Checkliste wird erstellt …')}</> : <><ClipboardList/>{t(checklist ? 'Checkliste neu erstellen' : 'Meine Checkliste erstellen')}</>}</Button>
          <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck className="mt-1 size-4 shrink-0"/>{t('Beschreibung und Checkliste werden nicht in unserer Datenbank oder im Browserspeicher gespeichert.')}</p>
          {error && <p role="alert" className="form-error">{t(error)}</p>}
        </form>
        <div ref={resultRef} tabIndex={-1} className="min-w-0 border-t border-gold pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label={t('Ihre persönliche Checkliste')} aria-busy={pending}>
          {pending && <p role="status" className="flex items-center gap-3 text-sm text-muted-foreground"><Loader2 className="size-4 shrink-0 animate-spin"/>{t(phase === 'preparing' ? 'Ihre Angaben werden eingeordnet …' : 'Ihre Vorbereitung wird zusammengestellt …')}</p>}
          {!checklist ? <div className="py-8"><ClipboardList className="mb-5 size-8 text-gold"/><h3>{t('Gut vorbereitet ins Gespräch.')}</h3><p className="max-w-md text-sm text-muted-foreground">{t('Unterlagen, nächste Schritte und offene Fragen – abgestimmt auf Ihre Immobilie.')}</p></div> : <>
            <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="mb-3">{t('Ihre persönliche Checkliste')}</h3><Button type="button" variant="ghost" size="icon" title={t('Checkliste herunterladen')} aria-label={t('Checkliste herunterladen')} onClick={download} disabled={pending}><Download/></Button></div>
            <p className="break-words text-sm text-muted-foreground">{checklist.summary}</p>
            <div className="mb-5 flex items-center justify-between gap-3 text-xs"><span aria-live="polite">{checked.size} / {total} {t('erledigt')}</span><Button type="button" variant="ghost" size="sm" disabled={!checked.size || pending} onClick={() => setChecked(new Set())}><RotateCcw/>{t('Zurücksetzen')}</Button></div>
            {checklist.groups.map((group, index) => <div key={index} className="mb-7"><h4 className="mb-3 text-sm font-semibold">{group.title}</h4>{group.items.map((item, itemIndex) => {
              const key = `${index}-${itemIndex}`;
              return <label key={key} className="flex cursor-pointer items-start gap-3 border-b border-border py-3"><input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" checked={checked.has(key)} disabled={pending} onChange={event => setChecked(previous => { const next = new Set(previous); if (event.target.checked) next.add(key); else next.delete(key); return next; })}/><span className="min-w-0 break-words"><span className={`block text-sm font-medium ${checked.has(key) ? 'line-through text-muted-foreground' : ''}`}>{item.task}</span><span className="mt-1 block text-xs text-muted-foreground">{item.reason}</span></span></label>;
            })}</div>)}
            {checklist.questions.length > 0 && <div className="mb-7"><h4 className="text-sm font-semibold">{t('Offene Fragen')}</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-muted-foreground">{checklist.questions.map((question, index) => <li key={index} className="break-words">{question}</li>)}</ul></div>}
            <Button variant="outline" className="h-auto min-h-11 whitespace-normal py-3" asChild><Link to="/kontakt">{t('Mit MUCLIVA besprechen')}<ArrowRight/></Link></Button>
          </>}
          <p className="mt-7 text-xs text-muted-foreground">{t('KI-generierte Orientierung, keine Preisbewertung oder Rechtsberatung. Bitte prüfen Sie die Angaben mit MUCLIVA.')}</p>
        </div>
      </div>
    </div>
  </section>;
}