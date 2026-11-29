'use client';
import { useEffect, useRef, useState } from 'react';
import { Wind, Wrench, Route, Sparkles, Settings, MessageCircle, RefreshCw, MapPin, Menu, X, Check, Plus, Mail } from 'lucide-react';
import data from '../data/catalog.json';
const icons = { Wrench, Route, Sparkles, Settings, MessageCircle, RefreshCw };

export default function Home() {
  const [lang, setLang] = useState(data.defaultLanguage);
  const [menu, setMenu] = useState(false);
  const [selection, setSelection] = useState('');
  const [status, setStatus] = useState('');
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const submitting = useRef(false);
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

  function requestService(id = '') {
    setSelection(id);
    setStatus('');
    formRef.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    nameRef.current.focus({ preventScroll: true });
  }
  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const digits = values.phone.replace(/\D/g, '').length;
    if (values.name.trim().length < 2 || /[\r\n]/.test(values.name) || !/^\+?[\d\s()\-]{7,25}$/.test(values.phone) || digits < 7 || digits > 15) {
      setStatus('invalid');
      return;
    }
    submitting.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, language: lang }),
      });
      if (!response.ok) throw new Error('delivery');
      form.reset();
      setSelection('');
      setStatus('success');
    } catch { setStatus('error'); }
    finally { submitting.current = false; }
  }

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
          return <article className="service-card" key={service.id}><Icon className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true" /><h3>{tr(service.title)}</h3><p>{tr(service.description)}</p><button className="service-link" onClick={() => requestService(service.id)} aria-label={tr(service.title) + ' — ' + t('serviceAction')}>{t('serviceAction')}<Plus size={20} aria-hidden="true" /></button></article>;
        })}</div>
        <p className="price-note">{t('priceNote')}</p>
      </section>
      <section id="approach" className="approach section"><div className="container approach-grid"><div><div className="eyebrow">{t('approach')}</div><h2>{t('approachTitle')}</h2><p className="approach-intro">{t('approachText')}</p><div className="air-lines" aria-hidden="true"><Wind strokeWidth={.6} /></div></div><div className="principles">{[1, 2, 3].map(i => <article key={i}><Check size={22} aria-hidden="true" /><div><h3>{t('benefit' + i)}</h3><p>{t('benefit' + i + 'Text')}</p></div></article>)}</div></div></section>
      <section id="steps" className="section container"><div className="section-heading"><div><div className="eyebrow">{t('steps')}</div><h2>{t('stepsTitle')}</h2></div></div><div className="steps-grid">{data.steps.map((step, i) => <article key={i}><div className="step-line"><span /><i /></div><h3>{tr(step.title)}</h3><p>{tr(step.description)}</p></article>)}</div></section>
      <section className="container coverage"><div className="coverage-copy"><div className="eyebrow">{t('coverage')}</div><h2>{t('coverageTitle')}</h2><p>{t('coverageText')}</p><span className="coverage-note"><MapPin size={18} aria-hidden="true" />{t('coverageNote')}</span></div><div className="coverage-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="location-mark"><MapPin size={38} strokeWidth={1.4} /><span>{t('region')}</span></div></div></section>
      <section className="section container faq-section"><div><div className="eyebrow">{t('faq')}</div><h2>{t('faqTitle')}</h2></div><div>{data.faq.map((item, i) => <details key={i}><summary>{tr(item.question)}<Plus size={20} aria-hidden="true" /></summary><p>{tr(item.answer)}</p></details>)}</div></section>
      <section id="contact" ref={formRef} className="contact section"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow">{t('request')}</div><h2>{t('formTitle')}</h2><p>{t('formIntro')}</p><a className="email" href={'mailto:' + data.contacts.email}><Mail size={20} aria-hidden="true" />{data.contacts.email}</a><span className="contact-location"><MapPin size={18} aria-hidden="true" />{t('region')}</span></div>
        <form onSubmit={submit} noValidate className="contact-form" aria-busy={status === 'sending'}>
          <div className="form-row"><label>{t('name')} *<input name="name" ref={nameRef} autoComplete="name" required minLength={2} maxLength={80} placeholder={t('name')} disabled={status === 'sending'} /></label><label>{t('phone')} *<input name="phone" type="tel" autoComplete="tel" required maxLength={25} placeholder={t('phonePlaceholder')} disabled={status === 'sending'} /></label></div>
          <label>{t('selection')}<select name="selection" value={selection} onChange={e => setSelection(e.target.value)} disabled={status === 'sending'}><option value="">{t('choose')}</option>{data.services.map(s => <option key={s.id} value={s.id}>{tr(s.title)}</option>)}</select></label>
          <label>{t('comment')} <span className="muted">({t('optional')})</span><textarea name="comment" rows={4} maxLength={2000} placeholder={t('placeholder')} disabled={status === 'sending'} /></label>
          <div className="honeypot" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
          <button className="button" type="submit" disabled={status === 'sending'}>{t(status === 'sending' ? 'sending' : 'send')}</button><p className="privacy">{t('privacy')}</p><div className={'status ' + status} role="status" aria-live="polite">{status && status !== 'sending' ? t(status) : ''}</div>
        </form>
      </div></section>
    </main>
    <footer id="contacts"><div className="container footer-top"><div><a className="logo" href="#"><Wind aria-hidden="true" />{data.brand}</a><p>{t('footer')}</p></div><div><h3>{t('contacts')}</h3><a href={'mailto:' + data.contacts.email}>{data.contacts.email}</a>{data.contacts.phone && <a href={'tel:' + data.contacts.phone}>{data.contacts.phone}</a>}</div><div><h3>{t('region')}</h3><p>{t('contactNote')}</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {data.brand}</span><span>{t('rights')}</span></div></footer>
  </>;
}
