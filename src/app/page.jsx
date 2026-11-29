'use client';
import { useEffect, useRef, useState } from 'react';
import { Wind, Wrench, Route, Sparkles, Settings, MessageCircle, RefreshCw, MapPin, Menu, X, Check, Plus, Mail } from 'lucide-react';
import data from '../data/catalog.json';
import ContactForm from '../components/contact-form';
const icons = { Wrench, Route, Sparkles, Settings, MessageCircle, RefreshCw };

export default function Home() {
  const [lang, setLang] = useState(data.defaultLanguage);
  const [menu, setMenu] = useState(false);
  const [request, setRequest] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const tr = value => value[lang];
  const t = key => tr(data.ui[key]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('olvexa-language') || localStorage.getItem('aircare-language');
      if (data.languages.includes(saved)) setLang(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('olvexa-language', lang); } catch {}
  }, [lang]);
  useEffect(() => {
    const escape = event => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);

  useEffect(() => {
    if (!request) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [request]);

  function requestService(id, opener) {
    openerRef.current = opener;
    setRequest({ id });
  }
  function closeRequest() { setRequest(null); }


  return <>
    <a className="skip-link" href="#main">{t('skip')}</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#" aria-label={data.brand}><Wind aria-hidden="true" />{data.brand}</a>
        <nav id="navigation" aria-label={t('navLabel')} className={menu ? 'navigation open' : 'navigation'}>
          {['services', 'approach', 'contacts'].map(key => <a key={key} href={'#' + key} onClick={() => setMenu(false)}>{t(key)}</a>)}
        </nav>
        <div className="header-actions">
          <div className="languages" aria-label={t('language')}>{data.languages.map(l => <button key={l} lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
          <a href="#contact" className="button header-cta">{t('request')}</a>
          <button className="menu-toggle" aria-label={menu ? t('close') : t('menu')} aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
    <main id="main" className="overflow-x-clip">
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow">{t('tag')}</div>
          <h1>{t('hero')}<br /><span>{t('heroAccent')}</span></h1>
          <p className="hero-intro">{t('intro')}</p>
          <div className="hero-actions"><a className="button" href="#contact">{t('cta')}</a><a className="text-link" href="#services">{t('explore')}</a></div>
          <div className="hero-location"><MapPin size={18} aria-hidden="true" /><span>{t('region')}</span></div>
        </div>
        <div className="hero-visual">
          <img className="room-image" src="/room.jpg" alt={t('imageAlt')} fetchPriority="high" />
          <img className="air-unit" src="/conditioner.svg" alt="" />
          <div className="visual-caption"><Wind size={30} aria-hidden="true" /><span>{t('imageLabel')}</span></div>
          <div className="visual-foot">{t('heroNote')}</div>
        </div>
      </section>
      <div className="container service-strip">{['install', 'repair', 'clean', 'consult'].map(id => <span key={id}><Check size={16} aria-hidden="true" />{tr(data.services.find(s => s.id === id).title)}</span>)}</div>
      <section id="services" className="section container">
        <div className="section-heading"><div><div className="eyebrow">{t('services')}</div><h2>{t('serviceTitle')}</h2></div><p>{t('serviceIntro')}</p></div>
        <div className="services-grid">{data.services.map(service => {
          const Icon = icons[service.icon];
          return <article className="service-card" key={service.id}><Icon className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true" /><h3>{tr(service.title)}</h3><p>{tr(service.description)}</p><button className="service-link" onClick={event => requestService(service.id, event.currentTarget)} aria-label={tr(service.title) + ' — ' + t('serviceAction')}>{t('serviceAction')}<Plus size={20} aria-hidden="true" /></button></article>;
        })}</div>
        <p className="price-note">{t('priceNote')}</p>
      </section>
      <section id="approach" className="approach section"><div className="container approach-grid"><div><div className="eyebrow">{t('approach')}</div><h2>{t('approachTitle')}</h2><p className="approach-intro">{t('approachText')}</p><div className="air-lines" aria-hidden="true"><Wind strokeWidth={.6} /></div></div><div className="principles">{[1, 2, 3].map(i => <article key={i}><Check size={22} aria-hidden="true" /><div><h3>{t('benefit' + i)}</h3><p>{t('benefit' + i + 'Text')}</p></div></article>)}</div></div></section>
      <section id="steps" className="section container"><div className="section-heading"><div><div className="eyebrow">{t('steps')}</div><h2>{t('stepsTitle')}</h2></div></div><div className="steps-grid">{data.steps.map((step, i) => <article key={i}><div className="step-line"><span /><i /></div><h3>{tr(step.title)}</h3><p>{tr(step.description)}</p></article>)}</div></section>
      <section className="container coverage"><div className="coverage-copy"><div className="eyebrow">{t('coverage')}</div><h2>{t('coverageTitle')}</h2><p>{t('coverageText')}</p><span className="coverage-note"><MapPin size={18} aria-hidden="true" />{t('coverageNote')}</span></div><div className="coverage-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="location-mark"><MapPin size={38} strokeWidth={1.4} /><span>{t('region')}</span></div></div></section>
      <section className="section container faq-section"><div><div className="eyebrow">{t('faq')}</div><h2>{t('faqTitle')}</h2></div><div>{data.faq.map((item, i) => <details key={i}><summary>{tr(item.question)}<Plus size={20} aria-hidden="true" /></summary><p>{tr(item.answer)}</p></details>)}</div></section>
      <section id="contact" className="contact section"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow">{t('request')}</div><h2>{t('formTitle')}</h2><p>{t('formIntro')}</p><a className="email" href={'mailto:' + data.contacts.email}><Mail size={20} aria-hidden="true" />{data.contacts.email}</a><span className="contact-location"><MapPin size={18} aria-hidden="true" />{t('region')}</span></div>
        <ContactForm lang={lang} />
      </div></section>
    </main>
    <dialog ref={dialogRef} className="request-dialog" aria-labelledby="request-title" aria-describedby="request-description"
      onCancel={event => { event.preventDefault(); closeRequest(); }}
      onClick={event => { if (event.target === dialogRef.current) closeRequest(); }}>
      {request && <div className="request-dialog-inner">
        <button className="dialog-close" type="button" onClick={closeRequest} aria-label={t('close')}><X size={22} /></button>
        <div className="dialog-heading">
          <div className="dialog-symbol"><MessageCircle size={27} aria-hidden="true" /></div>
          <div className="eyebrow">{t('request')}</div>
          <h2 id="request-title">{t('modalTitle')}</h2>
          <p id="request-description">{t('modalIntro')}</p>
        </div>
        <ContactForm lang={lang} initialSelection={request.id} focusName />
      </div>}
    </dialog>
    <footer id="contacts"><div className="container footer-top"><div><a className="logo" href="#"><Wind aria-hidden="true" />{data.brand}</a><p>{t('footer')}</p></div><div><h3>{t('contacts')}</h3><a href={'mailto:' + data.contacts.email}>{data.contacts.email}</a>{data.contacts.phone && <a href={'tel:' + data.contacts.phone}>{data.contacts.phone}</a>}</div><div><h3>{t('region')}</h3><p>{t('contactNote')}</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {data.brand}</span><span>{t('rights')}</span></div></footer>
  </>;
}
