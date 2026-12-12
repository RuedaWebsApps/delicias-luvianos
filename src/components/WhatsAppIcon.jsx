import React from 'react';

export const PHONE_DISPLAY = '(512) 550-5835';
export const PHONE_DASHED = '512-550-5835';
export const PHONE_HREF = 'tel:+15125505835';
export const WHATSAPP_NUMBER = '15125505835';
export const ADDRESS_STREET = '589 E Rundberg Ln';
export const ADDRESS_FULL = '589 E Rundberg Ln, Austin, TX 78753';
export const MAPS_URL = 'https://maps.google.com/?q=589+E+Rundberg+Ln,+Austin,+TX+78753';
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=589%20E%20Rundberg%20Ln,%20Austin,%20TX%2078753&t=&z=16&ie=UTF8&iwloc=&output=embed';

export function getWhatsAppUrl(lang = 'es', dishName = '') {
  const baseMessage =
    lang === 'en'
      ? dishName
        ? `Hello Delicias Luvianos! I would like to order for takeout: ${dishName}`
        : 'Hello Delicias Luvianos! I would like to place a takeout order.'
      : dishName
        ? `¡Hola Delicias Luvianos! Me gustaría ordenar para llevar: ${dishName}`
        : '¡Hola Delicias Luvianos! Me gustaría hacer un pedido para llevar.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`;
}

export default function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.96-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}
