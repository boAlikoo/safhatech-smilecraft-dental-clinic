import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, Clock3, Instagram, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { timeLabel } from '../utils/schedule.js';
import { whatsappUrl } from '../utils/appointment.js';

// The SMILECRAFT mark: a rounded tile with a smile curve and a small spark.
export function Mark() {
  return <svg className="mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="38" height="38" rx="12" />
    <path d="M10 18c3 8 17 8 20 0" />
    <path d="M28 8v6M25 11h6" />
  </svg>;
}

function Wordmark({ business, lang }) {
  return <a href="#home" className="wordmark"><Mark /><span><strong>{business.wordmark[lang]}</strong><small>{business.signature[lang]}</small></span></a>;
}

export function Header({ business, nav, lang, setLang, currency, setCurrency, settings, booking, t }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={'site-header' + (scrolled ? ' scrolled' : '') + (menu ? ' menu-open' : '')} onKeyDown={(event) => {
    if (event.key === 'Escape' && menu) { setMenu(false); document.getElementById('menu-toggle').focus(); }
  }}>
    <div className="shell header-row">
      <Wordmark business={business} lang={lang} />
      <nav id="main-navigation" className={'site-nav' + (menu ? ' expanded' : '')} aria-label={t.menu}>
        {nav.map((id) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{t[id]}</a>)}
      </nav>
      <div className="header-actions">
        {settings.features.language && <button type="button" className="lang-toggle" lang={lang === 'ar' ? 'en' : 'ar'}
          aria-label={t.language + ': ' + (lang === 'ar' ? 'English' : 'العربية')}
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'EN' : 'ع'}</button>}
        {settings.features.currency && <select className="currency-select" aria-label={t.currency} value={currency} onChange={(event) => setCurrency(event.target.value)}>
          <option>USD</option><option>LBP</option>
        </select>}
        {booking && <a className="button primary header-book" href="#appointment"><CalendarDays size={17} aria-hidden="true" />{t.book}</a>}
        <button type="button" id="menu-toggle" className="icon-button menu-toggle" aria-label={menu ? t.close : t.menu}
          aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </div>
    <span className="scroll-progress" aria-hidden="true" />
  </header>;
}

function contactLinks(business, features, t) {
  if (business.demo) return [];
  const { phone, maps, instagram } = business.contact;
  return [
    [features.phone && phone && 'tel:+' + phone, t.call, Phone],
    [features.whatsapp && whatsappUrl(business), t.chat, MessageCircle],
    [features.instagram && instagram, t.instagram, Instagram],
    [features.maps && maps, t.maps, MapPin],
  ].filter(([url]) => url);
}

// Groups consecutive days with the same hours, e.g. "Monday – Friday".
function hoursRows(hours, locale, t) {
  const dayName = (day) => new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 7 + day)));
  const days = [];
  for (const index of [1, 2, 3, 4, 5, 6, 0]) {
    const value = hours.weekly[index].map(({ opens, closes }) => timeLabel(opens, locale) + ' – ' + timeLabel(closes, locale)).join(' / ') || t.closedDay;
    const previous = days.at(-1);
    if (previous?.value === value) previous.end = index;
    else days.push({ start: index, end: index, value });
  }
  return days.map(({ start, end, value }) => ({ key: start, label: dayName(start) + (start === end ? '' : ' – ' + dayName(end)), value, closed: value === t.closedDay }));
}

// Location card. All location data comes from the master structure in business.json:
// the name and address, plus the optional verified Google Maps link in contact.maps
// (shown as "Get directions" when settings.features.maps is on and demo mode is off).
// The street drawing is decorative artwork, not a real map, and is hidden from screen readers.
function LocationCard({ business, directions, lang, t }) {
  return <figure className="map-card" data-reveal>
    <svg viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <rect width="480" height="360" className="map-land" />
      <path className="map-sea" d="M0 0h480v70c-60 22-120 8-170 26s-110 30-170 14S30 92 0 104z" />
      <g className="map-roads">
        <path d="M-10 168c90-10 180 4 260-6s160-30 240-24" />
        <path d="M-10 262c120-18 230 0 330-14s130-18 170-12" />
        <path d="M120 110c-6 80 14 170 4 260" />
        <path d="M300 96c10 90-10 180 8 270" />
        <path d="M400 120c-30 70-26 150-60 240" />
      </g>
      <g className="map-minor">
        <path d="M40 216h180M210 120l40 230M350 200l120 10M60 310l150-40" />
      </g>
      <g className="map-pin" transform="translate(262 196)">
        <circle className="map-pulse" r="30" />
        <circle r="14" />
        <circle r="5" className="map-pin-core" />
      </g>
    </svg>
    <figcaption>
      <strong>{business.name[lang]}</strong><span>{business.address[lang]}</span>
      {directions && <a className="button primary map-directions" href={directions} target="_blank" rel="noopener noreferrer">
        <MapPin size={16} aria-hidden="true" />{t.maps}</a>}
    </figcaption>
  </figure>;
}

export function Contact({ business, hours, settings, lang, locale, open, t }) {
  const all = contactLinks(business, settings.features, t);
  // The directions link lives on the location card; the other actions stay in the list.
  const directions = all.find(([, label]) => label === t.maps)?.[0];
  const links = all.filter(([, label]) => label !== t.maps);
  return <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
    <div className="shell contact-grid">
      <div data-reveal>
        <p className="eyebrow">{t.visit}</p>
        <h2 id="contact-heading">{business.name[lang]}</h2>
        <ul className="contact-list">
          <li><MapPin size={20} aria-hidden="true" /><div><h3>{t.visit}</h3><p>{business.address[lang]}</p></div></li>
          <li><Clock3 size={20} aria-hidden="true" /><div>
            <h3>{t.hours}{settings.features.status && <span className={'mini-status' + (open ? ' is-open' : '')}>{open ? t.open : t.closed}</span>}</h3>
            <dl className="hours">{hoursRows(hours, locale, t).map(({ key, label, value, closed }) =>
              <div key={key} className={closed ? 'closed' : undefined}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl>
          </div></li>
          {business.demo && <li><Phone size={20} aria-hidden="true" /><div>
            <h3>{t.phone} · {t.chat}</h3><p className="muted">{t.phonePlaceholder}</p>
          </div></li>}
        </ul>
        {!!links.length && <div className="contact-actions">{links.map(([url, label, _Icon]) =>
          <a className="button secondary" key={label} href={url} target={url.startsWith('http') ? '_blank' : undefined}
            rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}><_Icon size={16} aria-hidden="true" />{label}</a>)}</div>}
        {business.demo && <p className="demo-note">{t.contactHint}</p>}
        <a className="button primary contact-book" href="#appointment"><CalendarDays size={17} aria-hidden="true" />{t.request}</a>
      </div>
      <div className="map-column">
        <LocationCard {...{ business, directions, lang, t }} />
        {!directions && <p className="muted map-note">{t.mapNote}</p>}
      </div>
    </div>
  </section>;
}

export function Footer({ business, settings, nav, lang, t }) {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-top">
        <p className="footer-tagline">{t.tagline}</p>
        <a href="#appointment" className="footer-cta">{t.book}<ArrowUpRight className="direction" size={20} aria-hidden="true" /></a>
      </div>
      <div className="footer-grid">
        <div><Wordmark business={business} lang={lang} /><p>{business.description[lang]}</p></div>
        <nav aria-label={t.menu}>{nav.map((id) => <a key={id} href={'#' + id}>{t[id]}</a>)}</nav>
        <div><p>{business.address[lang]}</p>{contactLinks(business, settings.features, t).map(([url, label]) =>
          <a key={label} href={url}>{label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
      </div>
      <p className="footer-giant" aria-hidden="true">{business.wordmark.en}</p>
      <p className="copyright">© {new Date().getFullYear()} {business.name[lang]} · {t.concept}</p>
    </div>
  </footer>;
}
