/**
 * WhatsApp deep links, one prefilled message per action button.
 * Source: tecnico/whatsapp.csv. Keep messages in sync with that file.
 */
export const WHATSAPP_NUMBER = '244942649399';
export const WHATSAPP_DISPLAY = '+244 942 649 399';

export const WHATSAPP_MESSAGES = {
  quote: 'Olá! Quero um orçamento ABT Studio.',
  demo: 'Olá! Quero ver a demo do meu negócio.',
  challenge: 'Olá! Quero propor um desafio ABT Desafios.',
  partner: 'Olá! Quero ser parceiro do Africa Builds Tech.',
  news2027: 'Olá! Quero receber as novidades 2027.',
  challengeOrPartner: 'Olá! Quero propor um desafio ou uma parceria.',
  demoRestaurant: 'Olá! Quero a demo do meu restaurante.',
  demoShop: 'Olá! Quero a demo da minha loja.',
  immersiveHotel: 'Olá! Quero um site imersivo para o meu hotel.',
  immersiveCompany: 'Olá! Quero um site imersivo para a minha empresa.',
  eventComms: 'Olá! Quero comunicar um evento.',
  participate: 'Olá! Quero participar no ABT Desafios.',
};

export function whatsappLink(keyOrMessage) {
  const text = WHATSAPP_MESSAGES[keyOrMessage] || keyOrMessage || '';
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
