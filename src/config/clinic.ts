import type { Locale } from '@/i18n/routing';

/**
 * Single source of truth for clinic facts. Every page, link and structured-data
 * block reads from here. Only put verified information in this file.
 */
export const clinic = {
  name: { fr: 'Clinique Ennasr Chlef', ar: 'عيادة النصر الشلف', en: 'Clinique Ennasr Chlef' },
  address: {
    fr: 'Hay Ennasr - Radar - Zone 11 - Chlef',
    ar: 'حي النصر - الرادار - المنطقة 11 - ولاية الشلف',
    en: 'Hay Ennasr - Radar - Zone 11 - Chlef, Algeria',
  } satisfies Record<Locale, string>,
  phones: [
    { display: '0558 42 42 42', tel: '+213558424242' },
    { display: '020 65 31 31', tel: '+21320653131' },
  ],
  email: 'clinique.ennasr.chlef@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/clinique_ennasr_chlef?hvrq=MWJ1Zjc4dmY1Y2Z5Mw==',
    facebook: 'https://www.facebook.com/clinique.ennasr.chlef',
  },
  /**
   * The clinic's mobile number, used for every WhatsApp button. The owner asked for a
   * working link; still confirm that this number has an active WhatsApp account.
   * Override with NEXT_PUBLIC_WHATSAPP_NUMBER (digits only), or set null to hide the buttons.
   */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '213558424242') as string | null,
  /**
   * TO CONFIRM WITH THE CLINIC: paste the share link of the official Google Maps
   * listing. While null, map links run a search on the clinic's name and city.
   */
  googleMapsUrl: null as string | null,
} as const;

/**
 * Shows clearly labelled placeholder cards (doctors, partner logos) where the clinic
 * has not supplied data yet. Set to false to publish without them.
 */
export const showPlaceholders = true;

export const primaryPhone = clinic.phones[0];

const mapQuery = encodeURIComponent('Clinique Ennasr, Hay Ennasr, Radar, Chlef, Algérie');
export const mapLinks = {
  view: clinic.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  embed: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
};

export function whatsappLink(text?: string): string | null {
  if (!clinic.whatsapp) return null;
  const base = `https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
