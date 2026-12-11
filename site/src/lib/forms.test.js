import { validateLead, submitLead } from './forms';

const msgs = { required: 'req', invalidContact: 'bad', consentRequired: 'consent' };
const valid = { name: 'Ana', contact: 'ana@exemplo.ao', type: 'Parceria', message: 'Olá', consent: true };

test('requires name, contact, message and consent', () => {
  expect(validateLead({}, msgs)).toEqual({ name: 'req', contact: 'req', message: 'req', consent: 'consent' });
});

test('accepts e-mail or phone as contact', () => {
  expect(validateLead(valid, msgs)).toEqual({});
  expect(validateLead({ ...valid, contact: '+244 942 649 399' }, msgs)).toEqual({});
  expect(validateLead({ ...valid, contact: 'abc' }, msgs).contact).toBe('bad');
});

test('falls back to WhatsApp without an endpoint and keeps the origin page', async () => {
  const res = await submitLead(valid, { origin: '/pt/contacto' });
  expect(res.via).toBe('whatsapp');
  expect(decodeURIComponent(res.url)).toContain('/pt/contacto');
});

test('silently drops honeypot submissions', async () => {
  const res = await submitLead({ ...valid, website: 'spam' }, { origin: '/pt' });
  expect(res.via).toBe('honeypot');
});
