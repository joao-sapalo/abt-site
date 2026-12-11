import { whatsappLink, WHATSAPP_NUMBER } from './whatsapp';

test('builds the quote link exactly as in tecnico/whatsapp.csv', () => {
  expect(whatsappLink('quote')).toBe(
    'https://wa.me/244942649399?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20ABT%20Studio.'
  );
});

test('accepts a free-form message', () => {
  expect(whatsappLink('Olá')).toBe(`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1`);
});

test('returns the bare number link without a message', () => {
  expect(whatsappLink()).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
});
