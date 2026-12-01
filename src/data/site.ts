import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  brandName: 'VALEORA',
  descriptor: 'Bespoke Interior Architecture & Spatial Design',
  primaryCtaLabel: 'Begin a Commission',
  primaryCtaTo: '/contact',
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ],
  studios: [
    {
      city: 'Milan',
      address: 'Via Solferino 18, 20121 Milano MI',
      phone: '+39 02 8941 2210',
      email: 'milan@valeora.studio',
      hours: 'Mon to Fri, 09:00 to 18:30 CET',
    },
    {
      city: 'London',
      address: '24 Mount Street, Mayfair, London W1K 2TH',
      phone: '+44 20 7946 0821',
      email: 'london@valeora.studio',
      hours: 'Mon to Fri, 09:00 to 18:00 GMT',
    },
    {
      city: 'New York',
      address: '458 Broome Street, SoHo, NY 10013',
      phone: '+1 212 555 0194',
      email: 'newyork@valeora.studio',
      hours: 'Mon to Fri, 09:30 to 18:30 EST',
    },
  ],
  colophonNote: 'VALEORA Atelier. Architectural interiors in stone, timber, and quiet light.',
};

export const editorialManifesto = {
  eyebrow: 'Spatial Philosophy',
  headline: 'Rooms shaped by proportion, stone, and the passage of daylight.',
  paragraphs: [
    'VALEORA approaches interior architecture from the structure inward. Every threshold, column rhythm, and joinery reveal is resolved before a single object enters the room.',
    'Working across private residences, elevated penthouses, and intimate hospitality sanctuaries, our studio pairs classical material permanence with calm contemporary restraint.',
  ],
  image: '/sequence_frames/frame_0200.webp',
  imageAlt: 'Travertine stepping stones crossing a still water court framed by fluted timber columns',
  caption: 'Water Court Threshold, Sky Pavilion Residence',
};

export const closingPlate = {
  headline: 'Every enduring space begins with a quiet conversation.',
  subline: 'We accept a limited number of private residential and hospitality commissions each year.',
  image: '/sequence_frames/frame_0565.webp',
  imageAlt: 'Honed oak dining table, Calacatta marble island, and backlit walnut cabinetry at dusk',
};
