import { whatsappLink } from './whatsapp';
import { trackLead } from './analytics';

const ENDPOINT = import.meta.env.REACT_APP_FORM_ENDPOINT || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{8,}$/;

export function validateLead(values, messages) {
  const errors = {};
  if (!values.name || !values.name.trim()) errors.name = messages.required;
  if (!values.contact || !values.contact.trim()) errors.contact = messages.required;
  else if (!EMAIL_RE.test(values.contact.trim()) && !PHONE_RE.test(values.contact.trim())) errors.contact = messages.invalidContact;
  if (!values.message || !values.message.trim()) errors.message = messages.required;
  if (!values.consent) errors.consent = messages.consentRequired;
  return errors;
}

/**
 * Send a lead to the admin endpoint. Without an endpoint (static hosting
 * before the admin is connected) we fall back to WhatsApp with the
 * message prefilled, so no request is ever lost.
 * Returns { ok, via: 'endpoint' | 'whatsapp' }.
 */
export async function submitLead(values, { origin, fetchImpl = typeof fetch !== 'undefined' ? fetch : null } = {}) {
  if (values.website) return { ok: true, via: 'honeypot' }; // bots fill hidden fields
  const payload = {
    name: values.name.trim(),
    contact: values.contact.trim(),
    type: values.type,
    message: values.message.trim(),
    consent: true,
    consentAt: new Date().toISOString(),
    origin,
  };

  if (ENDPOINT && fetchImpl) {
    const res = await fetchImpl(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    trackLead(payload.type, { via: 'endpoint' });
    return { ok: true, via: 'endpoint' };
  }

  const text = `Olá! ${payload.type}.\n\n${payload.message}\n\n${payload.name} · ${payload.contact}\n(${origin})`;
  trackLead(payload.type, { via: 'whatsapp' });
  return { ok: true, via: 'whatsapp', url: whatsappLink(text) };
}
