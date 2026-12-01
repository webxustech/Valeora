import type { MaterialSpecimen } from '../types/content';

export const materialSpecimens: readonly MaterialSpecimen[] = [
  {
    id: 'smoked-teak',
    name: 'Fluted Smoked Teak',
    category: 'Architectural Timber',
    provenance: 'Kiln-cured FSC Burma & Java lineage, hand-milled in Lombardy',
    finish: 'Open-pore matte oil, 18mm vertical flutes',
    thicknessSpec: '32 mm solid stave',
    description:
      'Vertical fluting catches raking daylight across tall structural columns and acoustic wall linings, softening room reverberation while grounding double-height volumes.',
    pairings: ['Honed Roman Travertine', 'Unlacquered Satin Brass'],
    image: '/images/material-teak.webp',
    imageAlt: 'Macro architectural close-up of vertical fluted smoked teak millwork joinery',
    swatches: {
      morning: '#8C6245',
      golden: '#7A4E33',
      nocturne: '#4D2D1E',
    },
  },
  {
    id: 'roman-travertine',
    name: 'Honed Roman Travertine',
    category: 'Monolithic Stone',
    provenance: 'Tivoli quarries, Lazio, vein-cut selection',
    finish: 'Unfilled honed matte with hand-eased arris',
    thicknessSpec: '30 mm slab / 80 mm plinth',
    description:
      'Vein-cut sedimentary banding lends quiet horizontality to water-court stepping stones, monolithic kitchen islands, and fireplace surrounds.',
    pairings: ['Fluted Smoked Teak', 'Patinated Terracotta Plaster'],
    image: '/images/material-travertine.webp',
    imageAlt: 'Macro architectural close-up of honed Roman travertine stone veining',
    swatches: {
      morning: '#E5D5C5',
      golden: '#D8B9A2',
      nocturne: '#8E7364',
    },
  },
  {
    id: 'oxblood-lacquer',
    name: 'Brushed Oxblood Lacquer',
    category: 'Pigmented Joinery',
    provenance: 'Multi-coat hand-rubbed mineral resin, Milan atelier',
    finish: 'Low-sheen satin (15 gloss) over birch substrate',
    thicknessSpec: '22 mm panel',
    description:
      'Deep oxblood pigment anchors intimate salons, dressing libraries, and wine galleries. Under evening light it absorbs glare and deepens into architectural velvet.',
    pairings: ['Calacatta Viola Marble', 'Warm Silk Linen'],
    image: '/images/material-oxblood.webp',
    imageAlt: 'Macro close-up of brushed deep oxblood lacquer and mineral plaster surface',
    swatches: {
      morning: '#6B2F2F',
      golden: '#5D2322',
      nocturne: '#3B1414',
    },
  },
  {
    id: 'terracotta-plaster',
    name: 'Patinated Terracotta Plaster',
    category: 'Lime Mineral Finish',
    provenance: 'Crushed Umbrian clay and slaked marble dust',
    finish: 'Three-coat steel-troweled lime wash',
    thicknessSpec: '4 mm hand-applied',
    description:
      'Breathable mineral lime plaster registers subtle tonal shifts from morning clarity to late-afternoon warmth, eliminating sterile painted drywall.',
    pairings: ['Honed Roman Travertine', 'Aged Bronze Hardware'],
    image: '/images/project-hotel-verona.webp',
    imageAlt: 'Vaulted warm terracotta lime plaster ceiling and travertine gallery lobby',
    swatches: {
      morning: '#D88C72',
      golden: '#B8644B',
      nocturne: '#7C3A2C',
    },
  },
  {
    id: 'calacatta-viola',
    name: 'Calacatta Viola Marble',
    category: 'Sculptural Breccia',
    provenance: 'Carrara Apuan Alps, book-matched block',
    finish: 'Velvet honed, zero synthetic resin shine',
    thicknessSpec: '20 mm mitered monolith',
    description:
      'Dramatic cabernet and plum veining bridges our oxblood lacquer palette with crisp ivory stone, reserved for focal hearth surrounds and dining islands.',
    pairings: ['Brushed Oxblood Lacquer', 'Fluted Smoked Teak'],
    image: '/images/project-palazzo-brera.webp',
    imageAlt: 'Sculptural Calacatta Viola marble hearth framed by deep oxblood architectural panelling',
    swatches: {
      morning: '#F4D6C6',
      golden: '#D9A796',
      nocturne: '#8A4E4B',
    },
  },
];
