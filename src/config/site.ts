/**
 * Single source of truth for company facts.
 * Anything still unknown stays as a [PLACEHOLDER] until the client delivers it.
 */
export const site = {
  name: 'Demiri Trockenbau UG',
  shortName: 'Demiri',
  claim: 'Alles aus einer Hand.',
  url: 'https://www.example.de', // [DOMAIN] – also update `site` in astro.config.mjs
  description:
    'Demiri Trockenbau UG – Trockenbau, Dämmung, Sanierung und Bodenverlegung. Präziser Innenausbau für Neubau, Umbau und Renovierung. Alles aus einer Hand.',

  phone: '[TELEFON]',
  /** E.164 format for tel: links, e.g. +4917612345678 */
  phoneHref: '[TELEFON]',
  email: '[E-MAIL]',
  region: '[REGION]',

  address: {
    street: '[STRASSE]',
    postalCode: '[PLZ]',
    city: '[ORT]',
    country: 'DE',
  },
  /** Areas served – used in JSON-LD `areaServed`. */
  areaServed: ['[REGION]'],

  legal: {
    managingDirector: '[GESCHÄFTSFÜHRER]',
    registerCourt: '[REGISTERGERICHT]',
    registerNumber: '[HRB-NUMMER]',
    vatId: '[USt-IdNr.]',
  },

  social: {
    instagram: 'https://www.instagram.com/demiri.trockenbau.ug/',
  },
} as const;

export const nav = [
  { label: 'Leistungen', href: '/#leistungen' },
  { label: 'Referenzen', href: '/#referenzen' },
  { label: 'Karriere', href: '/#karriere' },
  { label: 'Kontakt', href: '/#kontakt' },
] as const;

export const services = [
  {
    title: 'Trockenbau & Gipskarton',
    text: 'Trennwände, Vorsatzschalen, abgehängte Decken und Lichtvouten.',
  },
  { title: 'Dämmung', text: 'Wärme- und Schallschutz für Wände, Decken und Dach.' },
  { title: 'Sanierung', text: 'Entkernung und Neuaufbau von Bestandsräumen.' },
  { title: 'Neubau', text: 'Kompletter Innenausbau für neue Häuser und Wohnungen.' },
  {
    title: 'Umbau & Renovierung',
    text: 'Neue Grundrisse und Modernisierung bestehender Räume.',
  },
  { title: 'Bodenverlegung', text: 'Parkett, Fischgrät, Vinyl und Laminat.' },
] as const;

/** Options for the "Leistung" select in the contact form. */
export const inquiryTypes = [...services.map((s) => s.title), 'Bewerbung', 'Sonstiges'] as const;

/** True while a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (v: string) => v.startsWith('[') && v.endsWith(']');
