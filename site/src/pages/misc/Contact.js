import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Button from '../../components/ui/Button';
import { WHATSAPP_DISPLAY } from '../../lib/whatsapp';
import { submitLead, validateLead } from '../../lib/forms';
import './Contact.css';

export default function Contact() {
  const { t } = useI18n();
  const { pathname, state } = useLocation();
  const p = (k) => t(`pages.contact.${k}`);
  const f = p('form');
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });

  const [values, setValues] = useState({ name: '', contact: '', type: f.types[0], message: '', consent: false, website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateLead(values, f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = document.getElementById(`f-${Object.keys(errs)[0]}`);
      if (first) first.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await submitLead(values, { origin: (state && state.from) || pathname });
      if (res.via === 'whatsapp' && res.url) {
        setStatus('fallback');
        window.open(res.url, '_blank', 'noopener,noreferrer');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const field = (k, label, input) => (
    <div className={`field ${errors[k] ? 'has-error' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <span className="field__error" id={`e-${k}`}>
          {errors[k]}
        </span>
      )}
    </div>
  );
  const aria = (k) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <>
      <PageHero tone="night" title={p('title')} lead={p('lead')} />
      <Section tone="event">
        <div className="contact">
          <aside className="contact__wa">
            <h2>{p('whatsappTitle')}</h2>
            <p>{p('whatsappText')}</p>
            <p className="contact__num">{WHATSAPP_DISPLAY}</p>
            <Button whatsapp="quote" arrow track="contact_whatsapp">
              WhatsApp
            </Button>
          </aside>
          <form className="contact__form" noValidate onSubmit={onSubmit}>
            <h2>{p('formTitle')}</h2>
            {field('name', f.name, <input type="text" autoComplete="name" value={values.name} onChange={set('name')} {...aria('name')} />)}
            {field('contact', f.contact, <input type="text" autoComplete="email" inputMode="email" value={values.contact} onChange={set('contact')} {...aria('contact')} />)}
            {field(
              'type',
              f.type,
              <select value={values.type} onChange={set('type')} {...aria('type')}>
                {f.types.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            )}
            {field('message', f.message, <textarea rows={5} value={values.message} onChange={set('message')} {...aria('message')} />)}
            <div className="hp" aria-hidden="true">
              <label htmlFor="f-website">Website</label>
              <input id="f-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </div>
            <div className={`field field--check ${errors.consent ? 'has-error' : ''}`}>
              <label>
                <input type="checkbox" checked={values.consent} onChange={set('consent')} {...aria('consent')} /> {f.consent}
              </label>
              {errors.consent && (
                <span className="field__error" id="e-consent">
                  {errors.consent}
                </span>
              )}
            </div>
            <Button type="submit" arrow disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.submit}
            </Button>
            <p className="contact__status" role="status" aria-live="polite">
              {status === 'success' && f.success}
              {status === 'fallback' && f.fallback}
              {status === 'error' && f.error}
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}
