'use client';
import { useRef, useState } from 'react';
import data from '../data/catalog.json';

export default function ContactForm({ lang, initialSelection = '', focusName = false }) {
  const [selection, setSelection] = useState(initialSelection);
  const [status, setStatus] = useState('');
  const submitting = useRef(false);
  const tr = value => value[lang];
  const t = key => tr(data.ui[key]);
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
  return (
        <form onSubmit={submit} noValidate className="contact-form" aria-busy={status === 'sending'}>
          <div className="form-row"><label>{t('name')} *<input name="name" autoFocus={focusName} autoComplete="name" required minLength={2} maxLength={80} placeholder={t('name')} disabled={status === 'sending'} /></label><label>{t('phone')} *<input name="phone" type="tel" autoComplete="tel" required maxLength={25} placeholder={t('phonePlaceholder')} disabled={status === 'sending'} /></label></div>
          <label>{t('selection')}<select name="selection" value={selection} onChange={e => setSelection(e.target.value)} disabled={status === 'sending'}><option value="">{t('choose')}</option>{data.services.map(s => <option key={s.id} value={s.id}>{tr(s.title)}</option>)}</select></label>
          <label>{t('comment')} <span className="muted">({t('optional')})</span><textarea name="comment" rows={4} maxLength={2000} placeholder={t('placeholder')} disabled={status === 'sending'} /></label>
          <div className="honeypot" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
          <button className="button" type="submit" disabled={status === 'sending'}>{t(status === 'sending' ? 'sending' : 'send')}</button><p className="privacy">{t('privacy')}</p><div className={'status ' + status} role="status" aria-live="polite">{status && status !== 'sending' ? t(status) : ''}</div>
        </form>
  );
}
