import type { ProjectMonograph } from '../types/content';

export const projectMonographs: readonly ProjectMonograph[] = [
  {
    slug: 'sky-pavilion-residence',
    title: 'Sky Pavilion',
    category: 'Penthouse',
    location: 'Singapore',
    year: '2026',
    floorArea: '780 sqm',
    primaryMaterial: 'Fluted Smoked Teak & Travertine',
    materials: ['Fluted Smoked Teak', 'Honed Roman Travertine', 'Calacatta Viola Marble'],
    summary:
      'An elevated duplex sanctuary organized around an infinity water court, sculptural wave-timber soffits, and a double-height marble salon.',
    coverImage: '/sequence_frames/frame_0400.webp',
    coverAlt: 'Double-height marble salon with sculptural white spiral staircase and warm brass halo chandelier',
    aspect: 'wide',
    gallery: [
      {
        src: '/sequence_frames/frame_0001.webp',
        alt: 'Infinity sky pool lined with fluted timber columns overlooking the skyline',
        caption: 'Elevated sky-pool loggia and cantilevered timber wave canopy.',
      },
      {
        src: '/sequence_frames/frame_0200.webp',
        alt: 'Travertine stepping stones over reflective water leading into the residence',
        caption: 'Water-court threshold aligning exterior reflection with the interior stair axis.',
      },
      {
        src: '/sequence_frames/frame_0565.webp',
        alt: 'Honed oak dining table, marble kitchen island, and backlit walnut wine wall',
        caption: 'Evening dining gallery and smoked walnut wine cellar.',
      },
    ],
    narrative: [
      'Conceived as a calm horizontal retreat suspended above the city, Sky Pavilion dissolves the threshold between tropical water terrace and sheltered interior volume.',
      'A continuous sequence of fluted smoked teak columns establishes architectural cadence from the infinity pool edge across floating Roman travertine stepping stones directly into the double-height living salon.',
      'Inside, a monolithic plastered spiral staircase anchors the room beneath layered warm brass light rings, transitioning smoothly into a honed oak dining gallery and backlit walnut cabinetry.',
    ],
  },
  {
    slug: 'villa-solis',
    title: 'Villa Solis',
    category: 'Residential',
    location: 'Mallorca, Spain',
    year: '2025',
    floorArea: '640 sqm',
    primaryMaterial: 'Honed Roman Travertine',
    materials: ['Honed Roman Travertine', 'Patinated Terracotta Plaster', 'Fluted Smoked Teak'],
    summary:
      'Monumental travertine colonnades and sun-baked mineral plaster framing a shallow reflective courtyard above the Balearic coast.',
    coverImage: '/images/project-villa-solis.webp',
    coverAlt: 'Mediterranean travertine arched courtyard residence bathed in morning light',
    aspect: 'wide',
    gallery: [
      {
        src: '/images/project-villa-solis.webp',
        alt: 'Travertine arches and reflective water basin in sunlit courtyard',
        caption: 'Primary courtyard colonnade oriented to capture low morning sun.',
      },
      {
        src: '/images/material-travertine.webp',
        alt: 'Detail of honed Roman travertine vein-cut masonry',
        caption: 'Unfilled vein-cut Tivoli travertine selected for exterior-to-interior continuity.',
      },
    ],
    narrative: [
      'Built from thick monolithic stone walls and hand-troweled lime plaster, Villa Solis responds directly to Mediterranean glare by carving deep shaded loggias around a tranquil water court.',
      'Every doorway and recessed niche was proportioned to eliminate visual clutter, letting shifting sun geometry act as the primary ornament across the afternoon.',
    ],
  },
  {
    slug: 'palazzo-brera',
    title: 'Palazzo Brera',
    category: 'Residential',
    location: 'Milan, Italy',
    year: '2025',
    floorArea: '410 sqm',
    primaryMaterial: 'Brushed Oxblood Lacquer',
    materials: ['Brushed Oxblood Lacquer', 'Calacatta Viola Marble', 'Honed Roman Travertine'],
    summary:
      'A nineteenth-century Milanese apartment restored with low-sheen oxblood architectural panelling and a book-matched Calacatta Viola hearth.',
    coverImage: '/images/project-palazzo-brera.webp',
    coverAlt: 'Milanese residence salon with brushed oxblood panelling and Calacatta Viola fireplace',
    aspect: 'portrait',
    gallery: [
      {
        src: '/images/project-palazzo-brera.webp',
        alt: 'Oxblood lacquer salon and marble hearth in soft afternoon daylight',
        caption: 'Main reception salon pairing nineteenth-century window proportions with deep lacquer joinery.',
      },
      {
        src: '/images/material-oxblood.webp',
        alt: 'Close-up of brushed oxblood mineral lacquer finish',
        caption: 'Multi-coat hand-rubbed oxblood pigment calibrated to absorb afternoon glare.',
      },
    ],
    narrative: [
      'Rather than erasing the historic envelope of Palazzo Brera, our intervention introduces a crisp architectural liner in brushed oxblood lacquer that conceals storage, acoustics, and climate control behind shadow-gap reveals.',
      'A carved Calacatta Viola marble hearth anchors the central salon, echoing the deep wine tones of the wall joinery against pale travertine plinth seating.',
    ],
  },
  {
    slug: 'kyoto-pavilion',
    title: 'Kyoto Pavilion',
    category: 'Atelier',
    location: 'Kyoto, Japan',
    year: '2024',
    floorArea: '290 sqm',
    primaryMaterial: 'Fluted Smoked Cedar & Limestone',
    materials: ['Fluted Smoked Teak', 'Honed Roman Travertine'],
    summary:
      'A private tea sanctuary and collector atelier defined by fine vertical timber joinery, honed limestone planes, and diffused garden light.',
    coverImage: '/images/project-kyoto-pavilion.webp',
    coverAlt: 'Tranquil contemporary Kyoto lounge with fluted timber slats and honed limestone floor',
    aspect: 'portrait',
    gallery: [
      {
        src: '/images/project-kyoto-pavilion.webp',
        alt: 'Minimalist fluted cedar lounge overlooking quiet garden light',
        caption: 'Main listening and tea salon framed in vertical fluted joinery.',
      },
      {
        src: '/images/material-teak.webp',
        alt: 'Macro detail of fluted timber joinery',
        caption: 'Hand-milled vertical staves providing natural acoustic absorption.',
      },
    ],
    narrative: [
      'Designed for quiet contemplation and private art viewing, Kyoto Pavilion distills its palette to two honest materials: smoked fluted timber and large-format honed limestone.',
      'Low bespoke seating keeps sightlines uninterrupted toward the moss courtyard, while concealed perimeter illumination warms the timber flutes after dusk.',
    ],
  },
  {
    slug: 'hotel-verona',
    title: 'Hotel Verona',
    category: 'Hospitality',
    location: 'Verona, Italy',
    year: '2026',
    floorArea: '1,450 sqm',
    primaryMaterial: 'Patinated Terracotta Plaster',
    materials: ['Patinated Terracotta Plaster', 'Honed Roman Travertine', 'Brushed Oxblood Lacquer'],
    summary:
      'A twenty-four-key boutique sanctuary featuring vaulted terracotta lime-plaster galleries and a monolithic travertine arrival hall.',
    coverImage: '/images/project-hotel-verona.webp',
    coverAlt: 'Boutique hotel lobby with vaulted terracotta plaster ceiling and travertine monolith desk',
    aspect: 'wide',
    gallery: [
      {
        src: '/images/project-hotel-verona.webp',
        alt: 'Vaulted terracotta lobby with travertine reception plinth',
        caption: 'Arrival gallery finished in three-coat hand-troweled Umbrian terracotta lime plaster.',
      },
      {
        src: '/images/studio-atelier.webp',
        alt: 'Material boards and travertine samples prepared during design development',
        caption: 'Full-scale material studies prepared at the Milan atelier prior to site plastering.',
      },
    ],
    narrative: [
      'Hotel Verona translates the historic terracotta roofs and warm limestone facades of the Veneto into a tranquil contemporary hospitality sequence.',
      'Guests enter beneath hand-troweled vaulted ceilings washed in concealed bronze grazing light, passing a single monolithic travertine desk into intimate oxblood-trimmed suites.',
    ],
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectMonograph | undefined {
  if (!slug) return undefined;
  return projectMonographs.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectMonograph {
  const index = projectMonographs.findIndex((project) => project.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % projectMonographs.length;
  return projectMonographs[nextIndex];
}
