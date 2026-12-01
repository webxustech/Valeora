import type { CommissionPhase, ServiceDiscipline } from '../types/content';

export const serviceDisciplines: readonly ServiceDiscipline[] = [
  {
    id: 'spatial-architecture',
    title: 'Spatial Architecture',
    summary: 'Structural reconfiguration, volume proportioning, and daylight choreography from shell to finish.',
    editorialBody:
      'We reimagine interior floorplans from the structural grid outward, aligning sightlines, ceiling datums, and threshold transitions so every room feels effortless and inevitable.',
    deliverables: [
      'Architectural feasibility and spatial planning',
      'Interior structural coordination and staircase geometry',
      'Full technical drawing packages and elevation details',
    ],
    image: '/sequence_frames/frame_0400.webp',
    imageAlt: 'Double-height marble salon showing spiral staircase and architectural sightlines',
  },
  {
    id: 'interior-architecture',
    title: 'Interior Architecture',
    summary: 'Cohesive material specification across stone masonry, mineral plaster, acoustic ceilings, and glazing.',
    editorialBody:
      'Every surface is curated as a single architectural composition. We source quarry-matched slabs, bespoke mineral lime washes, and architectural lighting integrated invisibly into the envelope.',
    deliverables: [
      'Quarry-level stone and timber selection',
      'Architectural lighting design and dusk-to-dawn dimming scenes',
      'Wet-area monoliths, kitchens, and hearth design',
    ],
    image: '/images/project-villa-solis.webp',
    imageAlt: 'Travertine arches and lime-plaster Mediterranean living courtyard',
  },
  {
    id: 'bespoke-millwork',
    title: 'Bespoke Millwork & Furniture',
    summary: 'Custom cabinetry, fluted timber panelling, wine galleries, and editioned studio furniture.',
    editorialBody:
      'Working alongside master cabinetmakers in northern Italy and northern Europe, we detail every shadow gap, bronze pull, and fluted stave to millimeter precision.',
    deliverables: [
      'Custom kitchen islands, wine walls, and dressing libraries',
      'One-of-one stone plinths, dining tables, and upholstered forms',
      'Workshop prototyping and finish sign-off',
    ],
    image: '/sequence_frames/frame_0565.webp',
    imageAlt: 'Bespoke walnut wine gallery, Calacatta marble island, and honed oak dining table',
  },
  {
    id: 'hospitality-turnkey',
    title: 'Hospitality & Turnkey Curation',
    summary: 'End-to-end art direction, object procurement, and site realization for boutique hotels and penthouses.',
    editorialBody:
      'From initial guest arrival choreography through final linen, ceramics, and contemporary art placement, we steward the entire realization until the space is ready to inhabit.',
    deliverables: [
      'Boutique hotel public spaces, suites, and spa sanctuaries',
      'Global procurement, logistics, and white-glove installation',
      'Art advisory and final editorial styling',
    ],
    image: '/images/project-hotel-verona.webp',
    imageAlt: 'Vaulted terracotta plaster boutique hotel lobby with travertine reception desk',
  },
];

export const commissionPhases: readonly CommissionPhase[] = [
  {
    id: 'phase-01',
    step: 'Phase I',
    title: 'Spatial Brief & Site Study',
    duration: 'Weeks 1 to 4',
    description:
      'We study the building envelope, solar orientation, architectural constraints, and how you intend to live or host within the space.',
    milestone: 'Approved spatial masterplan and circulation diagram.',
  },
  {
    id: 'phase-02',
    step: 'Phase II',
    title: 'Concept & Material Board',
    duration: 'Weeks 5 to 10',
    description:
      'Physical stone slabs, fluted timber sections, mineral plaster samples, and lighting temperature studies are assembled into a tactile monograph.',
    milestone: 'Signed physical material palette and 3D spatial elevation review.',
  },
  {
    id: 'phase-03',
    step: 'Phase III',
    title: 'Technical Architecture & Millwork',
    duration: 'Weeks 11 to 20',
    description:
      'Complete construction documentation, quarry slab allocation, bespoke joinery shop drawings, and MEP lighting coordination.',
    milestone: 'Tender-ready architectural drawing set and craftsman commissioning.',
  },
  {
    id: 'phase-04',
    step: 'Phase IV',
    title: 'Site Stewardship & Handover',
    duration: 'Realization',
    description:
      'Regular site inspections alongside contractors and artisans, concluding with bespoke furniture placement, lighting calibration, and handover.',
    milestone: 'Turnkey completion and final architectural walkthrough.',
  },
];
