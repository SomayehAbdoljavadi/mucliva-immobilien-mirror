import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/preferences';
import { cards } from '@/lib/digital-cards';
import { Link } from './localized-link';

const people = [
  { card: cards.mehdi, name: 'Dipl.-Ing. Mehdi Mardi', title: { de: 'Geschäftsführer', en: 'Managing Director' } },
  { card: cards.kiarash, name: 'Kiarash Pahlevani, M.Sc.', title: { de: 'Immobilienberater', en: 'Real Estate Consultant' },
    specialty: { de: 'Spezialist für Immobilienkauf und -verkauf', en: 'Property Buying & Selling Specialist' } },
];

/** Team contact cards at the bottom of the contact page, linking to each digital business card. */
export function TeamContacts() {
  const { language } = useLanguage();
  const en = language === 'en';
  return (
    <section className="section team-contacts" aria-labelledby="team-contacts-heading">
      <div className="container">
        <span className="eyebrow">MUCLIVA IMMOBILIEN</span>
        <h2 id="team-contacts-heading">{en ? 'Your Contacts' : 'Ihre Ansprechpartner'}</h2>
        <p className="team-contacts-sub">{en ? "We're here to assist you personally." : 'Wir sind persönlich für Sie da.'}</p>
        <div className="team-contacts-grid">
          {people.map(({ card, name, title, specialty }) => (
            <Link key={card.slug} to={card.paths.de} className="team-contact-card">
              <span className="team-contact-photo"><img src={card.photo.small} width="640" height="800" loading="lazy"
                alt={en ? `Portrait of ${name}, ${title.en} at MUCLIVA Immobilien` : `Porträt von ${name}, ${title.de} bei MUCLIVA Immobilien`} /></span>
              <div className="team-contact-body">
                <h3>{name}</h3>
                <p className="team-contact-title">{title[language]}</p>
                {specialty && <p className="team-contact-specialty">{specialty[language]}</p>}
                <span className="team-contact-cta">{en ? 'View Contact Profile' : 'Kontaktprofil ansehen'}<ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
