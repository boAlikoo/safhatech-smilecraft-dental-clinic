import { useState } from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';

export function SectionTitle({ eyebrow, title, id, children }) {
  return <div className="section-title" data-reveal>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 id={id}>{title}</h2>
    {children}
  </div>;
}

export function Services({ services, lang, t, price, choose, booking }) {
  // Filters use the existing optional bilingual "category" field, in configured order.
  const [category, setCategory] = useState('');
  const categories = [...new Map(services.filter((service) => service.category)
    .map((service) => [service.category.en, service.category])).entries()];
  const shown = category ? services.filter((service) => service.category?.en === category) : services;
  return <section className="section services-section" id="services" aria-labelledby="services-heading">
    <div className="shell">
      <div className="services-head">
        <SectionTitle eyebrow={t.serviceEyebrow} title={t.serviceTitle} id="services-heading" />
        <p className="services-note" data-reveal>{t.serviceNote}</p>
      </div>
      {categories.length > 1 && <div className="service-filters" role="group" aria-label={t.services} data-reveal>
        {[['', null], ...categories].map(([id, label]) => <button key={id || 'all'} type="button" aria-pressed={id === category}
          onClick={() => setCategory(id)}>{label ? label[lang] : t.allServices}</button>)}
      </div>}
      <ul className="service-list" key={category}>{shown.map((service, index) => <li key={service.id} className={'service-row' + (service.image ? ' has-image' : '')} style={{ '--i': index }}>
        <span className="service-index" aria-hidden="true">{String(services.indexOf(service) + 1).padStart(2, '0')}</span>
        {service.image && <img className="service-thumb" src={service.image} alt="" loading="lazy" />}
        <div className="service-info">
          {service.category && <p className="service-category">{service.category[lang]}</p>}
          <h3>{service.name[lang]}</h3>
          <p className="service-description">{service.description[lang]}</p>
        </div>
        <div className="service-meta">
          <p><span>{t.from}</span> <bdi dir="ltr">{price(service.priceCents)}</bdi></p>
          <p><Clock3 size={14} aria-hidden="true" /><bdi>{service.duration} {t.minutes}</bdi></p>
        </div>
        {booking && <button type="button" className="service-book" aria-label={t.bookService + ': ' + service.name[lang]}
          onClick={() => choose({ serviceId: service.id })}><span>{t.bookService}</span><ArrowRight className="direction" size={17} aria-hidden="true" /></button>}
      </li>)}</ul>
    </div>
  </section>;
}

// A single-dentist clinic gets a featured profile; more profiles fall back to the grid.
export function Barbers({ barbers, lang, t, choose, booking }) {
  if (barbers.length === 1) return <Dentist dentist={barbers[0]} {...{ lang, t, choose, booking }} />;
  return <section className="section team-section" id="barbers" aria-labelledby="team-heading">
    <div className="shell">
      <div className="team-head">
        <SectionTitle eyebrow={t.barberEyebrow} title={t.barberTitle} id="team-heading" />
        <p className="muted team-note" data-reveal>{t.barberNote}</p>
      </div>
      <div className="profile-grid" data-count={barbers.length}>{barbers.map((barber, index) =>
        <article className="profile" key={barber.id} data-reveal style={{ '--i': index }}>
          <div className="profile-photo"><img src={barber.portrait} alt={barber.name[lang]} decoding="async" /></div>
          <div className="profile-body">
            <p className="profile-role">{barber.role[lang]}</p>
            <h3>{barber.name[lang]}</h3>
            <p className="muted">{barber.description[lang]}</p>
            {barber.years != null && <p className="muted">{t.experience.replace('{years}', barber.years)}</p>}
            {!!barber.specialties?.length && <ul className="specialties">{barber.specialties.map((item) => <li key={item.en}>{item[lang]}</li>)}</ul>}
            {booking && <button type="button" className="text-action" onClick={() => choose({ barberId: barber.id })}>
              {t.withBarber.replace('{name}', barber.name[lang])}<ArrowRight className="direction" size={16} aria-hidden="true" />
            </button>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Dentist({ dentist, lang, t, choose, booking }) {
  return <section className="section team-section dentist-section" id="barbers" aria-labelledby="team-heading">
    <div className="shell dentist-grid">
      <div className="dentist-photo" data-reveal><img src={dentist.portrait} alt={dentist.name[lang]} decoding="async" /></div>
      <div className="dentist-body">
        <SectionTitle eyebrow={t.barberEyebrow} title={t.barberTitle} id="team-heading" />
        <div className="dentist-card" data-reveal>
          <h3>{dentist.name[lang]}</h3>
          <p className="profile-role">{dentist.role[lang]}</p>
          <p className="dentist-bio">{dentist.description[lang]}</p>
          {dentist.years != null && <p className="muted">{t.experience.replace('{years}', dentist.years)}</p>}
          {!!dentist.specialties?.length && <ul className="specialties">{dentist.specialties.map((item) => <li key={item.en}>{item[lang]}</li>)}</ul>}
          {booking && <button type="button" className="button primary" onClick={() => choose({ barberId: dentist.id })}>
            {t.withBarber.replace('{name}', dentist.name[lang])}<ArrowRight className="direction" size={18} aria-hidden="true" />
          </button>}
        </div>
        <p className="muted team-note" data-reveal>{t.barberNote}</p>
      </div>
    </div>
  </section>;
}

// Shown only when settings.features.offers is true and an offer is active.
export function Offers({ offers, lang, t, price, choose, booking }) {
  return <section className="section offer-section" id="offers" aria-label={t.offers}>
    <div className="shell offer-grid" data-count={offers.length}>{offers.map((offer) => <article className="offer-card" key={offer.id}>
      {offer.image && <img src={offer.image} alt="" loading="lazy" />}
      <div>
        <p className="eyebrow">{t.offerEyebrow}</p><h2>{offer.title[lang]}</h2>
        <p className="offer-price"><strong><bdi>{price(offer.priceCents)}</bdi></strong>
          {offer.comparisonPriceCents != null && <del><bdi>{price(offer.comparisonPriceCents)}</bdi></del>}
          <span>{offer.duration} {t.minutes}</span></p>
        <p className="muted">{offer.description[lang]}</p>
        {booking && <button type="button" className="button primary" onClick={() => choose({ offerId: offer.id, serviceId: offer.serviceId })}>{t.claim}</button>}
      </div>
    </article>)}</div>
  </section>;
}
