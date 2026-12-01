export type LightMode = 'morning' | 'golden' | 'nocturne';

export type ProjectCategory = 'All' | 'Residential' | 'Hospitality' | 'Penthouse' | 'Atelier';

export type HeroBeatAnchor = 'lead-bottom' | 'trail-top' | 'trail-bottom';

export interface NavItem {
  label: string;
  to: string;
}

export interface StudioLocation {
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface SiteConfig {
  brandName: string;
  descriptor: string;
  primaryCtaLabel: string;
  primaryCtaTo: string;
  navigation: readonly NavItem[];
  studios: readonly StudioLocation[];
  colophonNote: string;
}

export interface HeroRoomBeat {
  id: string;
  roomLabel: string;
  shortLabel: string;
  frameStart: number;
  frameEnd: number;
  anchorFrame: number;
  progressStart: number;
  progressEnd: number;
  jumpProgress: number;
  anchor: HeroBeatAnchor;
  headline: string;
  subline: string;
  isGreet?: boolean;
}

export interface MaterialSwatchSet {
  morning: string;
  golden: string;
  nocturne: string;
}

export interface MaterialSpecimen {
  id: string;
  name: string;
  category: string;
  provenance: string;
  finish: string;
  thicknessSpec: string;
  description: string;
  pairings: readonly string[];
  image: string;
  imageAlt: string;
  swatches: MaterialSwatchSet;
}

export interface ProjectMonograph {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  floorArea: string;
  primaryMaterial: string;
  materials: readonly string[];
  summary: string;
  coverImage: string;
  coverAlt: string;
  aspect: 'wide' | 'portrait';
  gallery: readonly {
    src: string;
    alt: string;
    caption: string;
  }[];
  narrative: readonly string[];
}

export interface ServiceDiscipline {
  id: string;
  title: string;
  summary: string;
  editorialBody: string;
  deliverables: readonly string[];
  image: string;
  imageAlt: string;
}

export interface CommissionPhase {
  id: string;
  step: string;
  title: string;
  duration: string;
  description: string;
  milestone: string;
}

export interface CommissionInquiryPayload {
  fullName: string;
  email: string;
  projectType: string;
  location: string;
  scale: string;
  timeline: string;
  brief: string;
  companyWebsite?: string;
}

export type CommissionFormStatus = 'idle' | 'submitting' | 'submitted' | 'error';
