import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Header, Contact, Footer } from './components/Layout.jsx';
import { areaLabel } from './components/content.js';
import { Barbers, Offers, Services } from './components/Sections.jsx';
import { About, Faq, Journey, ServiceTicker, Why } from './components/Story.jsx';
import { Gallery } from './components/Dialogs.jsx';
import Appointment from './components/Appointment.jsx';
import { useReveal } from './components/motion.js';
import business from './data/business.json';
import serviceData from './data/services.json';
import barberData from './data/barbers.json';
import offerData from './data/offers.json';
import gallery from './data/gallery.json';
import hours from './data/hours.json';
import settings from './data/settings.json';
import theme from './data/theme.json';
import en from './locales/en.json';
import ar from './locales/ar.json';
import { activeOffers, activeOrdered, blankRequest, eligibleBarbers, offerComparisonPrice, priceLabel } from './utils/appointment.js';
import { businessClock, openingStatus, requestTimes, timeLabel } from './utils/schedule.js';

const storageKey = 'safhatech:' + business.id + ':preferences';
const { features, appointment: policy, exchangeRate } = settings;
const services = activeOrdered(serviceData);
const barbers = features.barbers ? activeOrdered(barberData) : [];
const offers = features.offers ? offerData : [];
const themeStyle = Object.fromEntries(Object.entries(theme).map(([key, value]) => ['--shop-' + key, value]));

function initialPreferences() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

export default function App() {
  const [preferences, setPreferences] = useState(initialPreferences);
  const [form, setForm] = useState(blankRequest);
  const [now, setNow] = useState(() => new Date());
  const [dockVisible, setDockVisible] = useState(false);
  const heroBooking = useRef(null);
  const lang = features.language && ['en', 'ar'].includes(preferences.lang) ? preferences.lang : settings.defaultLanguage;
  const currency = features.currency && ['USD', 'LBP'].includes(preferences.currency) ? preferences.currency : settings.defaultCurrency;
  const locale = lang === 'ar' ? 'ar-LB' : 'en-US';
  const t = lang === 'ar' ? ar : en;
  const price = (cents) => priceLabel(cents, currency, locale, exchangeRate);
  const clock = businessClock(now, business.timezone);
  const open = openingStatus(hours, clock);
  const active = activeOffers(offers, services, clock.date).map((offer) => {
    const service = services.find(({ id }) => id === offer.serviceId);
    return { ...offer, duration: service.duration, comparisonPriceCents: offerComparisonPrice(offer, service) };
  });
  const booking = features.appointments && services.length > 0;
  const showGallery = features.gallery && gallery.length > 0;
  const nav = ['about', services.length && 'services', barbers.length && 'barbers', active.length && 'offers', 'journey',
    showGallery && 'gallery', 'faq', 'contact'].filter(Boolean);

  useReveal();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = business.name[lang] + ' | ' + business.signature[lang];
    try {
      localStorage.setItem(storageKey, JSON.stringify({ lang, currency }));
    } catch {
      // Preferences remain available in this tab when storage is blocked.
    }
  }, [lang, currency]);

  useEffect(() => {
    const refresh = () => setNow(new Date());
    let timer;
    function tick() {
      refresh();
      timer = setTimeout(tick, 60000 - (Date.now() % 60000));
    }
    tick();
    document.addEventListener('visibilitychange', refresh);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', refresh); };
  }, []);

  // The mobile booking dock appears once the hero button scrolls away
  // and hides again while the appointment form itself is on screen.
  // The top margin ignores the strip hidden under the sticky header.
  useEffect(() => {
    const formSection = document.getElementById('appointment');
    if (!booking || !heroBooking.current || !formSection || !('IntersectionObserver' in window)) return undefined;
    const onScreen = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => onScreen.set(entry.target, entry.isIntersecting));
      setDockVisible(!onScreen.get(heroBooking.current) && !onScreen.get(formSection));
    }, { rootMargin: '-110px 0px 0px 0px' });
    observer.observe(heroBooking.current);
    observer.observe(formSection);
    return () => observer.disconnect();
  }, [booking]);

  function choose(selection) {
    setForm((current) => {
      const next = { ...current, ...selection };
      if (selection.serviceId) {
        next.offerId = selection.offerId ?? '';
        if (!eligibleBarbers(barbers, next.serviceId).some(({ id }) => id === next.barberId)) next.barberId = '';
      } else if (selection.barberId && !eligibleBarbers(barbers, next.serviceId).some(({ id }) => id === selection.barberId)) {
        next.serviceId = '';
        next.offerId = '';
      }
      const duration = services.find(({ id }) => id === next.serviceId)?.duration;
      if (!requestTimes(hours, clock, next.date, duration, policy).includes(next.time)) next.time = '';
      return next;
    });
    const target = document.getElementById('appointment-heading');
    requestAnimationFrame(() => { target?.focus({ preventScroll: true }); target?.scrollIntoView(); });
  }

  return <div className="site" style={themeStyle}>
    <a className="skip" href="#content">{t.skip}</a>
    <Header {...{ business, nav, lang, currency, settings, booking, t }}
      setLang={(value) => setPreferences((current) => ({ ...current, lang: value }))}
      setCurrency={(value) => setPreferences((current) => ({ ...current, currency: value }))} />
    <main id="content">
      <section className="hero" id="home" aria-labelledby="hero-heading">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="kicker-line" aria-hidden="true" />{business.signature[lang]}</p>
            <h1 id="hero-heading">{business.hero.title.map((line, index) =>
              <span className="hero-line" key={line.en} style={{ '--i': index }}><span>{line[lang]}</span></span>)}</h1>
            <svg className="smile-arc" viewBox="0 0 320 40" aria-hidden="true" focusable="false">
              <path d="M6 8 C 80 44, 240 44, 314 8" pathLength="1" />
            </svg>
            <p className="hero-description">{business.hero.description[lang]}</p>
            <div className="hero-actions">
              {booking ? <a ref={heroBooking} href="#appointment" className="button primary"><CalendarDays size={18} aria-hidden="true" />{t.book}</a> :
                <a href="#contact" className="button primary">{t.contact}</a>}
              {!!services.length && <a href="#services" className="text-action">{t.explore}<ArrowRight className="direction" size={17} aria-hidden="true" /></a>}
            </div>
          </div>
          <div className="hero-visual">
            <span className="hero-disc" aria-hidden="true" />
            <span className="hero-ring" aria-hidden="true" />
            <div className="hero-arch"><img src={business.hero.image} alt={business.hero.alt[lang]} fetchPriority="high" /></div>
            {features.status && <p className={'status-card' + (open ? ' is-open' : '')} role="status">
              <span className="status-dot" aria-hidden="true" />
              <span><strong>{open ? t.open : t.closed}</strong>
                {open && <bdi>{timeLabel(open.opens, locale)} – {timeLabel(open.closes, locale)}</bdi>}</span>
            </p>}
            <p className="place-card">{areaLabel(business, lang)}</p>
          </div>
        </div>
      </section>
      {!!services.length && <ServiceTicker {...{ services, lang }} />}
      <About {...{ business, lang, t }} />
      {!!services.length && <Services {...{ services, lang, t, price, choose, booking }} />}
      {!!barbers.length && <Barbers {...{ barbers, lang, t, choose, booking }} />}
      {!!active.length && <Offers {...{ offers: active, lang, t, price, choose, booking }} />}
      <Why t={t} />
      <Journey t={t} />
      {showGallery && <Gallery images={gallery} {...{ lang, t }} />}
      {booking && <Appointment {...{ form, setForm, business, services, barbers, offers, active, hours, clock, policy, open, lang, locale, currency, rate: exchangeRate, price, t }} />}
      <Faq t={t} />
      <Contact {...{ business, hours, settings, lang, locale, open, t }} />
    </main>
    <Footer {...{ business, settings, nav, lang, t }} />
    {booking && <div className={'booking-dock' + (dockVisible ? ' visible' : '')} aria-hidden={!dockVisible}>
      <a className="button primary" href="#appointment" tabIndex={dockVisible ? undefined : -1}><CalendarDays size={18} aria-hidden="true" />{t.dockLabel}</a>
    </div>}
  </div>;
}
