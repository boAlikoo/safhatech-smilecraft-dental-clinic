import { Hourglass, MessagesSquare, Plus, Sofa, Users } from 'lucide-react';
import { SectionTitle } from './Sections.jsx';
import { numbered } from './content.js';

export function ServiceTicker({ services, lang }) {
  const names = services.map((service) => service.name[lang]);
  return <div className="ticker" aria-hidden="true">
    <div className="ticker-track">{[0, 1].map((copy) => <ul key={copy}>
      {names.map((name) => <li key={name}>{name}<svg viewBox="0 0 24 12"><path d="M2 2c5 9 15 9 20 0" /></svg></li>)}
    </ul>)}</div>
  </div>;
}

export function About({ business, lang, t }) {
  const points = numbered(t, (n) => ['aboutPoint' + n]).map(([point]) => point);
  return <section className="section about-section" id="about" aria-labelledby="about-heading">
    <div className="shell about-grid">
      <div className="about-copy">
        <SectionTitle eyebrow={t.aboutEyebrow} title={t.aboutTitle} id="about-heading" />
        <p className="about-lead" data-reveal>{t.aboutLead}</p>
        <p className="muted" data-reveal>{t.aboutBody}</p>
        <ul className="about-points" data-reveal>{points.map((point, index) => <li key={point}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{point}</li>)}</ul>
      </div>
      {business.storefront && <figure className="about-photo" data-reveal>
        <span className="about-block" aria-hidden="true" />
        <div className="photo-clip"><img src={business.storefront.image} alt={business.storefront.alt[lang]} loading="lazy" /></div>
      </figure>}
    </div>
  </section>;
}

const whyIcons = [Hourglass, MessagesSquare, Sofa, Users];

export function Why({ t }) {
  const items = numbered(t, (n) => ['why' + n + 'Title', 'why' + n + 'Text']);
  return <section className="section why-section" id="why" aria-labelledby="why-heading">
    <div className="shell why-grid">
      <div className="why-head"><SectionTitle eyebrow={t.whyEyebrow} title={t.whyTitle} id="why-heading" /></div>
      <ol className="why-list">{items.map(([title, text], index) => {
        const Icon = whyIcons[index % whyIcons.length];
        return <li key={title} data-reveal style={{ '--i': index }}>
          <span className="why-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.75} /></span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>;
      })}</ol>
    </div>
  </section>;
}

export function Journey({ t }) {
  const steps = numbered(t, (n) => ['step' + n + 'Title', 'step' + n + 'Text']);
  return <section className="section journey-section" id="journey" aria-labelledby="journey-heading">
    <div className="shell">
      <div className="journey-head">
        <SectionTitle eyebrow={t.journeyEyebrow} title={t.journeyTitle} id="journey-heading" />
        <p className="muted journey-note" data-reveal>{t.journeyNote}</p>
      </div>
      <div className="journey-track" data-reveal data-steps={steps.length}>
        <svg className="journey-curve" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M125 20 C 300 110, 700 110, 875 20" pathLength="1" />
        </svg>
        <ol className="journey-steps" style={{ '--count': steps.length }}>{steps.map(([title, text], index) => <li key={title} style={{ '--i': index }}>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <h3>{title}</h3><p>{text}</p>
        </li>)}</ol>
      </div>
    </div>
  </section>;
}

export function Faq({ t }) {
  const items = numbered(t, (n) => ['faq' + n + 'Q', 'faq' + n + 'A']);
  return <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
    <div className="shell faq-grid">
      <SectionTitle eyebrow={t.faqEyebrow} title={t.faqTitle} id="faq-heading" />
      <div className="faq-list" data-reveal>{items.map(([question, answer], index) => <details key={question} name="faq" open={index === 0}>
        <summary><span>{question}</span><Plus className="faq-icon" size={20} aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>)}</div>
    </div>
  </section>;
}
