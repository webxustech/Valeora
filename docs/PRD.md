# VALEORA: Product Requirements Document (PRD)

| Field | Specification |
| :--- | :--- |
| **Product Name** | VALEORA (Luxury Interior Design Website Frontend Template) |
| **Version** | 1.0 (MVP) |
| **Target Technical Stack** | Vite, React 19, TypeScript, Tailwind CSS v4, React Router |
| **Craft & Interaction Standards** | `scroll-craft` (narrative choreography, taste floor, hard rules) and `emil-design-eng` (tactile micro-interactions, GPU-only motion, custom easing) |
| **Primary Asset Anchor** | 565 untouched `.webp` architectural frames (`frame_0001.webp` through `frame_0565.webp`, 2560 x 1440, 142 MB) |
| **Document Status** | Draft for Owner Approval |

---

## 1. Problem, Value Proposition, and Target Users

### 1.1 Problem Statement
Commercial luxury interior design and architectural frontend templates frequently fail on two fronts:
1. **Templated visual homogeneity:** Most templates rely on generic three-column feature grids, full-frame darkened photo overlays, decorative scroll prompts, and interchangeable cream-and-brass aesthetics that make bespoke ateliers look like commodity SaaS sites.
2. **Media performance bottlenecks:** Templates that attempt video or frame-sequence storytelling routinely block first paint with multi-megabyte preloaders, stutter during wheel scrolling, or break on mobile memory limits.

### 1.2 Value Proposition
**VALEORA** is a sellable, multi-purpose editorial luxury interior architecture frontend template shaped by the restraint of *Architectural Digest*, modernist hospitality spaces, and architectural cinema. It combines:
- A **progressive 565-frame canvas walkthrough** reading directly from untouched `.webp` sequence frames with instant first paint and smooth lerped scrubbing.
- **Room-synced editorial beats** paired with a unified **Architectural Signature Move Trilogy** (Spatial Elevation Scrub Rail, Site-Wide Ambient Light Regrade, and Interactive Tactile Material Palette).
- **Distinct multi-page editorial chapters** (`Home`, `About`, `Services`, `Projects`, `Project Monograph`, and `Contact`) engineered with hardware-accelerated reveals and tactile micro-interactions.
- A **decoupled typed data architecture** allowing template buyers to rebrand copy, spaces, materials, and case studies without modifying layout or motion engines.

### 1.3 Target Users

| Persona | Description | Primary Goal |
| :--- | :--- | :--- |
| **Template Buyer (Primary Customer)** | Luxury interior design studios, architectural firms, boutique hospitality brands, and digital agencies purchasing and customizing VALEORA for client or studio deployment. | Rebrand typography tokens, studio details, projects, and materials rapidly while preserving architectural polish and 60fps performance. |
| **End Visitor (Site Audience)** | High-net-worth residential clients, property developers, and hospitality executives evaluating design caliber. | Experience spatial atmosphere effortlessly, review curated monographs and material sensibilities, and initiate a private commission inquiry. |

---

## 2. Core User Journeys and User Stories

### 2.1 Core User Journeys

| Journey | Flow Summary | Desired Outcome |
| :--- | :--- | :--- |
| **J1: Architectural Walkthrough (Home Hero)** | Visitor lands on `/` seeing `frame_0001.webp` immediately with the VALEORA headline and CTA above the fold. As they scroll, the canvas scrubs smoothly through four distinct spaces while synchronized editorial copy beats and the Spatial Elevation Rail guide orientation. | Immediate spatial immersion and intuitive room-by-room progression without jarring jumps or blank frames. |
| **J2: Tactile Atelier & Atmosphere Grading** | Visitor reaches the Home page emotional peak (Tactile Material Palette), inspects five signature finishes, and toggles the Ambient Light Regrade (`Morning`, `Golden Hour`, `Nocturne`), watching surface warmth and photographic tone respond site-wide. | Memorable tactile engagement that differentiates VALEORA from static brochure templates. |
| **J3: Editorial Evaluation & Monograph Browsing** | Visitor transitions from the lateral Monograph Works rail into dedicated pages (`About`, `Services`, `Projects`, and `Projects/:slug`) to evaluate studio philosophy, commission phases, and detailed architectural specs. | Confidence in studio rigor through structured editorial spreads and real-feeling spatial specifications. |
| **J4: Private Commission Inquiry** | Visitor clicks `Begin a Commission` from any page, lands on `/contact`, completes the validated project intake brief, submits, and receives an accessible confirmation summary. | Frictionless, high-trust lead capture ready to connect to a buyer's form backend. |
| **J5: Template Buyer Customization** | Buyer clones or unzips VALEORA, updates color/font tokens in `src/styles/tokens.css`, replaces brand copy and case studies in `src/data/`, swaps SVG mark or stills if desired, and builds cleanly. | Zero-friction white-labeling without untangling UI components or scroll logic. |

### 2.2 User Stories & Acceptance Criteria

| ID | Role | User Story | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **US-01** | End Visitor | As a visitor landing on Home, I want the hero architecture and primary CTA visible immediately without a blocking preloader so I can engage right away. | `frame_0001.webp` paints immediately on load; headline, subline, and `Begin a Commission` CTA are readable at `p = 0` above the fold. |
| **US-02** | End Visitor | As a visitor scrolling the hero, I want the walkthrough to feel fluid and display matching editorial text as each room enters view. | Playhead lerps smoothly via `requestAnimationFrame`; all 4 room beats fade in/out over directional sibling scrims in sync with frame ranges. |
| **US-03** | End Visitor | As a visitor inspecting the hero, I want to click any room node on the Spatial Elevation Rail to glide directly to that space. | Clicking `Horizon`, `Water Court`, `Grand Salon`, or `Dining Gallery` smoothly scrolls to the mapped progress anchor and updates active rail state. |
| **US-04** | End Visitor | As a visitor in the Tactile Atelier, I want to switch between finishes and toggle Light Modes to preview how materials feel under different daylight. | Selecting any of 5 materials updates macro photography, provenance specs, and tonal pairing; toggling `Morning`, `Golden Hour`, or `Nocturne` regrades the entire site and persists across pages. |
| **US-05** | End Visitor | As a visitor with motion sensitivity, I want reduced motion respected across the hero and page reveals so browsing remains comfortable. | Under `prefers-reduced-motion: reduce`, hero renders a static 4-room selector with gentle opacity crossfades, section reveals drop positional motion, and the Monograph rail becomes a native horizontal scroll strip. |
| **US-06** | End Visitor | As a visitor on mobile, I want navigation and portfolio browsing to feel tailored to touch screens without broken hover states or memory crashes. | Hero uses stride-2 frame sampling on viewports under 768px; mobile drawer uses smooth slide motion and closes on `Escape`; hover animations are disabled on coarse pointers. |
| **US-07** | End Visitor | As a visitor exploring Projects, I want to filter works by category and open full architectural case studies. | Category tabs transition smoothly using a `clip-path` active mask; clicking any work opens `/projects/:slug` with specs, narrative plates, and next-project navigation. |
| **US-08** | End Visitor | As a prospective client on Contact, I want clear validation and confirmation when submitting a commission inquiry. | Invalid fields display accessible inline errors (`aria-invalid`, `aria-describedby`); valid submission transitions smoothly into a confirmation state with option to reset. |
| **US-09** | Template Buyer | As a buyer customizing VALEORA, I want all text, projects, services, and materials organized in typed data files so I do not have to edit React markup. | Updating `src/data/` files updates every page consistently and passes TypeScript type checking. |
| **US-10** | Template Buyer | As a buyer deploying VALEORA, I want the original 565 `.webp` frames preserved untouched so my visual asset pipeline remains lossless. | All 565 files in `public/sequence_frames/` retain original filenames, dimensions (2560 x 1440), and byte integrity. |

---

## 3. Features and Functional Requirements

### FR-01: 565-Frame Architectural Scrollytelling Hero
- **Source Integrity:** The canvas sequence reads strictly from the original untouched 565 `.webp` frames (`frame_0001.webp` through `frame_0565.webp`, 2560 x 1440, 142 MB total), relocated intact to `public/sequence_frames/` during project setup.
- **3-Tier Progressive Canvas Streaming (`useFrameSequence`):**
  - **Tier 0 (Instant First Paint):** Fetch and decode `frame_0001.webp` first, followed immediately by 15 evenly spaced anchor keyframes spanning `0001` to `0565`.
  - **Tier 1 (Immediate Scrub Runway):** Priority-queue opening frames `0002` through `0048` at a maximum of 6 concurrent fetches so initial wheel motion is responsive immediately.
  - **Tier 2 (Dynamic Proximity Queue & Bounded LRU Cache):** Maintain a sliding load priority window centered on `targetFrame +/- 30`. Decoded frames are stored in a bounded `ImageBitmap` LRU cache that explicitly calls `.close()` on evicted bitmaps to prevent GPU memory exhaustion.
- **Mobile Stride Optimization:** Viewports narrower than `768px` or memory-constrained devices sample every second frame (283 frames total) from the same untouched `public/sequence_frames/` files, halving bandwidth and decode footprint without altering source assets.
- **Lerped Playhead & Fallback Rendering:** Scroll listeners record target progress only; a `requestAnimationFrame` loop interpolates `currentFrame` toward `targetFrame` (`lerp = 0.14`, deadband `0.02`). If a user scrubs rapidly into a still-streaming range, the canvas renders the nearest already-decoded frame and never flashes blank or transparent.
- **HiDPI Sizing:** Canvas backing store scales to `devicePixelRatio` (capped at `2` for mobile thermal stability) and renders cover-fit framing without distortion across aspect ratios.

### FR-02: Room-Synced Editorial Text Beats
Editorial copy layers over the hero stage using directional sibling scrims (corner or column gradients) so photography remains crisp and contrast meets WCAG AA across every frame.

| Beat | Frame Range | Scroll Progress (`p`) | Architectural Space | Layout Anchor & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **I. Horizon** | `0001` to `0135` | `0.00` to `0.24` (Greet at `p = 0`) | Elevated infinity sky-pool and fluted timber canopy | Bottom-left lead lockup: **VALEORA** display headline, concise subline (under 20 words), and `Begin a Commission` CTA visible above the fold at `p = 0`. |
| **II. Threshold** | `0136` to `0305` | `0.24` to `0.54` | Travertine stepping stones across water court to pivot glass doors | Top-right trail anchor: *"Threshold in fluted teak, travertine, and still water."* |
| **III. Volume** | `0306` to `0445` | `0.54` to `0.79` | Double-height marble Grand Salon, spiral stair, brass halo chandelier | Bottom-left lead anchor: *"Sculpted volume designed to quiet the light."* |
| **IV. Gathering** | `0446` to `0565` | `0.79` to `1.00` | Honed oak dining table, Calacatta island, backlit walnut wine wall | Bottom-right trail anchor: *"Tailored millwork for living after dusk."* |

### FR-03: Unified Architectural Signature Move Trilogy
Three cohesive interactions operate as a single architectural Atelier System:
1. **Spatial Elevation Scrub Rail (Hero):** A thin architectural elevation trace pinned along the bottom margin of the hero stage. Draws an SVG sectional line-path across the four spaces (`Horizon`, `Water Court`, `Grand Salon`, `Dining Gallery`) synchronized live to the lerped playhead. Clicking any room node smoothly scrolls the page to that beat's scroll target.
2. **Site-Wide Ambient Light Regrade (`Morning`, `Golden Hour`, `Nocturne`):** A segmented control built with a duplicate-layer `clip-path` active mask, located inside the Tactile Atelier Peak and accessible from the persistent header utility control. Switching modes regrades CSS custom properties across the entire document (`data-light-mode` on root), shifting surface luminance, ink warmth, accent depth, and subtle photographic color temperature, persisted in `localStorage`.
3. **Interactive Tactile Material & Finish Palette (Home Peak Act):** Full-width architectural specification atelier presenting 5 signature finishes (*Fluted Smoked Teak*, *Honed Roman Travertine*, *Brushed Oxblood Lacquer*, *Patinated Terracotta Plaster*, *Calacatta Viola Marble*). Selecting a finish triggers a `blur(2px)` + `clip-path` specimen crossfade revealing macro material imagery, provenance, sheen, architectural pairings, and live color response to the active Ambient Light Mode.

### FR-04: Home Page 6-Act Editorial Architecture & Hard Craft Rules
The Home page follows a deliberate 6-act feeling curve with no repeated adjacent scroll devices or repeated adjacent emotional tones:

| Act | Device Family | Emotion | Role on Page |
| :--- | :--- | :--- | :--- |
| **Act 1** | `scrub` + Spatial Elevation Rail | Immersion to Arrival | 565-frame walkthrough with 4 room-synced beats. |
| **Act 2** | `flow` + `clip-path` plate reveal | Quiet Clarity | Editorial Manifesto on sunlit ground; authored breathing room preceding the peak. |
| **Act 3 (Peak)** | Interactive Tactile Atelier + Light Regrade | Tactile Awe | Highest interactive density and visual authority on the page. |
| **Act 4** | `pan` (Lateral Scroll Rail) | Breadth & Desire | Curated Monograph Works traveling horizontally on desktop scroll (dynamically measured `scrollWidth - innerWidth`); native snap rail on mobile/reduced motion. |
| **Act 5** | Asymmetric Editorial Split Spread | Precision & Trust | Disciplines Index pairing architectural scope index with studio photography. |
| **Act 6** | Settled Full-Bleed Close + Colophon | Resolve | Held Grand Salon plate, unified `Begin a Commission` CTA, and studio colophon. |

**Mandatory `scroll-craft` Hard Rules:**
- Never render `"scroll to explore"`, downward scroll arrows, or animated mouse icons.
- Never render sequential section counters (`01 / 06`) or eyebrows above every heading (at most one eyebrow per three sections).
- Never use em dashes in visible UI copy; use periods, commas, colons, or parentheses.
- Never display invented statistics, vanity metrics, or animated fake counters (`98%`, `140+ projects`); display only grounded architectural specs (location, floor area, completion year, materials).
- Never use three-column identical icon-plus-text cards.
- Use one consistent primary CTA label site-wide: **`Begin a Commission`**.

### FR-05: Text and Component Reveal System (`emil-design-eng`)
- **Text Reveals (`RevealText`):** Lines slide cleanly up (`translateY(105%)` to `0`) inside descender-safe masked wrappers with `40ms` to `70ms` stagger, triggered once via `IntersectionObserver` (`-10%` bottom margin). Content never re-hides on upward scroll.
- **Image Reveals (`RevealFrame`):** Architectural plates wipe via `clip-path: inset(0 0 100% 0)` to `inset(0 0 0 0)` paired with a subtle `scale(1.04)` to `1` settle.
- **Easing & Duration Discipline:**
  - UI entrances/dropdowns: `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`), strictly under `300ms` (`140ms` to `240ms`).
  - Clip-path wipes & segmented masks: `--ease-in-out` (`cubic-bezier(0.77, 0, 0.175, 1)`).
  - Mobile drawer: `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`).
  - Never use `ease-in` on UI transitions; never use `transition: all`.
- **GPU & Tactile Rules:** Animate exclusively `transform`, `opacity`, and `clip-path`. All interactive buttons/links apply `scale(0.97)` on `:active` (`140ms ease-out`). Scaled reveals start at `scale(0.95)` + `opacity: 0` (never `scale(0)`). Hover transforms/tilts are gated strictly inside `@media (hover: hover) and (pointer: fine)`.

### FR-06: Brand Identity, Color System, and Typography

#### Color System & Polarity (Alternating Architectural Grounds)
Anchored strictly on `#6B2F2F`, `#A44A3F`, `#D88C72`, and `#F4D6C6` with derived editorial grounds for contrast compliance:

| Token Role | Hex | Architectural Application |
| :--- | :--- | :--- |
| Nocturnal Canvas | `#230F0F` | Deep oxblood background for Hero stage, Monograph Rail, and Closing Plate |
| Brand Oxblood | `#6B2F2F` | Brand anchor, elevated dark cards/surfaces, primary display ink on light grounds |
| Terracotta Rust | `#A44A3F` | Primary interactive accent on light grounds, active indicators, hairline rules |
| Warm Clay | `#D88C72` | Luminous interactive accent on dark grounds, metallic-terracotta highlights |
| Warm Silk Peach | `#F4D6C6` | Warm editorial chapter ground and primary luminous ink on nocturnal grounds |
| Sunlit Alabaster | `#FAF3EE` | High-legibility sunlit paper ground derived from `#F4D6C6` for long-form copy |
| Deep Body Ink | `#2A1212` | High-contrast body ink on light grounds |

*Rule:* Every inverted section explicitly restates both its color tokens and `color` CSS property so inherited text never drops contrast silently.

#### Typography Pairing
- **Display Face:** **Cormorant Garamond** (`600 SemiBold`, `700 Bold`, plus `Italic` for emphasis), bundled locally via `@fontsource/cormorant-garamond`. Tight optical tracking (`-0.025em` to `-0.035em`), `line-height: 0.94` to `1.06`, `text-wrap: balance`. Hero display steps down below `700px` viewport width (`clamp(2.5rem, 8.5vw, 3.4rem)`).
- **Body & UI Face:** **Manrope** (`400`, `500`, `600`), bundled locally via `@fontsource/manrope`. Prose measure constrained to `45ch` to `65ch`, `line-height: 1.62`, `tabular-nums` on dimensions, coordinates, and years.

#### Logo & Visual Assets
- **VALEORA Brand Identity:** Custom SVG architectural monogram (archway and V-keystone geometry echoing the hero's fluted columns and spiral stair) paired with an optically tracked Cormorant Garamond wordmark. Provided as standalone `public/valeora-logo.svg`, `public/favicon.svg`, and `<ValeoraLogo variant="full" | "mark" | "wordmark" />`.
- **Curated Local Photography (`public/images/`):** Combines select iconic frames derived from the untouched hero sequence (`frame_0001`, `frame_0200`, `frame_0280`, `frame_0400`, `frame_0565`) with 8 locally stored architectural & macro material `.webp` plates (*Villa Solis*, *Palazzo Brera*, *Kyoto Pavilion*, *Hotel Verona*, *Studio Atelier*, *Roman Travertine*, *Smoked Teak*, *Oxblood Lacquer & Terracotta Plaster*).

### FR-07: Multi-Page Navigation and Commission Inquiry Flow
- Client-side routing across 5 top-level pages (`Home`, `About`, `Services`, `Projects`, `Contact`), individual case-study route (`/projects/:slug`), and editorial `404` fallback.
- Persistent minimal top bar featuring `<ValeoraLogo />`, 5 navigation links, compact Ambient Light Mode switcher, and unified `Begin a Commission` button.
- Accessible mobile drawer (`aria-modal="true"`, `Escape` key dismissal, focus management, route-change auto-close).
- Contact Commission Intake form with client-side validation (required name, valid email format, project category, brief message) and accessible confirmation view.

### FR-08: Template Buyer Customization Architecture
- Zero hardcoded business copy inside presentational components. All brand details, navigation labels, hero beats, materials, project monographs, service disciplines, and commission phases live in typed modules under `src/data/`.
- Design tokens live in `src/styles/tokens.css` for single-file palette or typography adjustment.

---

## 4. Non-Functional Requirements

| Category | Requirement |
| :--- | :--- |
| **Performance** | Hero renders `frame_0001.webp` on first paint without a fullscreen preloader. Scroll scrubbing targets 60fps via GPU-composited transforms and bounded `ImageBitmap` cache eviction. All fonts and stills are locally bundled (zero external font/CDN roundtrips). |
| **Accessibility** | WCAG 2.2 AA contrast (`>= 4.5:1` body text, `>= 3:1` display headings and UI controls) across all alternating grounds and all 3 Ambient Light Modes. Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`), logical keyboard tab order, visible accent `:focus-visible` outlines, and full `prefers-reduced-motion: reduce` support. |
| **Responsiveness** | First-class layouts at Desktop (`1440px+`), Tablet (`768px` to `1024px`), and Mobile (`375px` to `430px`). Zero horizontal page overflow (outside the intentionally contained Pan Rail or mobile snap track). |
| **Browser Compatibility** | Latest two versions of Chrome, Safari (macOS/iOS), Firefox, and Edge. Includes graceful `HTMLImageElement` fallback if `createImageBitmap` is restricted or unsupported. |
| **Code Quality & Build** | Strict TypeScript (`tsc --noEmit` exits 0), clean Vite production build (`npm run build` exits 0), zero runtime console errors. |

---

## 5. Pages and Screens

| Route | Screen Name | Purpose & Key Sections |
| :--- | :--- | :--- |
| `/` | **Home** | 6-act scrollytelling experience: 565-frame Hero with Elevation Rail, Editorial Manifesto, Tactile Material Atelier Peak + Light Regrade, Lateral Monograph Pan Rail, Asymmetric Disciplines Index, and Settled Architectural Close. |
| `/about` | **About (The Atelier)** | Editorial title plate, VALEORA design philosophy, studio monograph spread (`studio-atelier.webp`), material ethos, and international studio locations. |
| `/services` | **Services (Disciplines)** | Distinct editorial chapters for four architectural disciplines (*Spatial Architecture*, *Interior Architecture*, *Bespoke Millwork & Furniture*, *Hospitality & Turnkey*) plus an interactive 4-phase Commission Process walkthrough. |
| `/projects` | **Projects (Monograph Index)** | Category filter bar (*All*, *Residential*, *Hospitality*, *Penthouse*, *Atelier*) using duplicate `clip-path` active tab indicator, paired with asymmetric editorial project spreads. |
| `/projects/:slug` | **Project Monograph** | Full architectural case study featuring hero plate, structured spatial specifications (location, floor area, year, typology), editorial narrative chapters, material pairings, and next-project link. |
| `/contact` | **Contact (Commission Intake)** | Split architectural layout pairing studio coordinates/hours with a validated Commission Inquiry form and confirmation state. |
| `*` | **Not Found (404)** | Calm architectural `404` plate with direct links back to Home and Projects. |

**Global Persistent Shell:** Minimal top header (`SiteHeader`), slide-over mobile navigation (`MobileDrawer`), resolving studio colophon (`SiteFooter`), and subtle page route transition (`PageTransition`).

---

## 6. Roles and Permissions

VALEORA is a **public, unauthenticated static frontend template**. There are no user accounts, login flows, roles, or admin dashboards in MVP.

| Actor | Capabilities | Restrictions |
| :--- | :--- | :--- |
| **Public Visitor** | Browse all routes, scrub hero sequence, switch Ambient Light Modes, inspect material specimens, filter/view project monographs, and submit the client-side Commission Inquiry form. | Read-only client interaction; no persistent server-side profile or authentication. |
| **Template Buyer / Developer** | Full local access to modify `src/data/*`, `src/styles/tokens.css`, SVG logo, and media assets before deploying to static hosting. | Custom backend integration (if desired for form delivery) is implemented by the buyer via the documented form handler seam. |

---

## 7. Data Requirements

### 7.1 Conceptual Data Entities (Stored in `src/data/`)

| Entity | Module | Required Fields |
| :--- | :--- | :--- |
| **SiteConfig** | `site.ts` | Brand name, descriptor, primary CTA label (`Begin a Commission`), primary CTA route (`/contact`), navigation items (label, path), studio addresses (city, street, email, hours), colophon note. |
| **HeroRoomBeat** | `heroBeats.ts` | Room ID, navigation label, frame start index, frame end index, scroll progress start/end, layout anchor (`lead`, `trail-top`, `trail-bottom`), headline, concise subline. |
| **MaterialSpecimen** | `materials.ts` | Material ID, display name, category, provenance, sheen/finish, architectural description, recommended pairings, macro image path, tonal swatch values across `morning`, `golden`, and `nocturne`. |
| **ProjectMonograph** | `projects.ts` | URL slug, title, category (`Residential`, `Hospitality`, `Penthouse`, `Atelier`), location, year, floor area, primary materials list, cover image path, summary, gallery plate paths, editorial narrative paragraphs, next project slug. |
| **ServiceDiscipline** | `services.ts` | Discipline ID, title, editorial overview, deliverable scope list, representative plate path. |
| **CommissionPhase** | `services.ts` | Phase number/label, title, typical duration label, key client milestone description. |
| **CommissionInquiry** | Client Form State | Full name, email address, project typology, target location, estimated area/scale, desired timeline, project brief notes. |

### 7.2 Browser Storage & Media Inventory
- **Local Persistence:** Single non-PII `localStorage` key (`valeora:light-mode`) storing `"morning" | "golden" | "nocturne"`. No form submissions or personal data are written to browser storage.
- **Media Inventory:**
  - `public/sequence_frames/`: 565 untouched `.webp` frames (`frame_0001.webp` to `frame_0565.webp`, 2560 x 1440).
  - `public/images/`: 8 locally bundled `.webp` architectural & macro material plates.
  - `public/`: `valeora-logo.svg` and `favicon.svg`.

---

## 8. Integrations

- **MVP Runtime Integrations:** **None.** VALEORA ships as a self-contained static frontend template with zero required external API keys, databases, or third-party runtime dependencies.
- **Font Bundling:** Typefaces (`Cormorant Garamond` and `Manrope`) are installed via `@fontsource` npm packages so builds never depend on third-party Google Fonts availability.
- **Contact Form Extension Seam:** The Contact page isolates form submission inside a single typed async service function (`submitCommissionInquiry`). In MVP it validates inputs and simulates an immediate clean confirmation response. Template buyers can swap that single function body to integrate Formspree, Web3Forms, Resend, HubSpot, or a custom REST endpoint without touching UI components.

---

## 9. Loading, Empty, and Error States

| Surface / Scenario | Expected UI Behavior |
| :--- | :--- |
| **Hero Initial Load** | `frame_0001.webp` loads first and renders immediately with hero typography and CTA already legible. No blocking fullscreen loading curtain. A subtle progress hairline inside the Spatial Elevation Rail indicates background frame streaming progress silently. |
| **Hero Fast-Scrub Buffer Gap** | If the visitor scrubs to a frame still downloading, the canvas immediately draws the closest already-decoded frame in memory while prioritizing the target window (`target +/- 30`). Never flashes blank or shows spinners over the architecture. |
| **Missing / Failed Frame or Image** | Frame failures fall back to the nearest valid cached frame. Editorial `<img>` failures fall back cleanly to a warm tinted surface container (`--v-surface`) without displaying broken browser image icons. |
| **Projects Filter Empty State** | Should a customized dataset return zero projects for a selected filter tab, display a calm editorial message (*"No monographs currently listed in this discipline."*) with a single `View All Works` reset button. |
| **Invalid Project Slug / 404 Route** | Navigating to an unknown `/projects/:slug` or unmatched URL renders a composed editorial `404` screen with links back to `Projects` and `Home`. |
| **Contact Form Validation & Submission** | Empty or malformed fields trigger concise inline messages bound via `aria-invalid` and `aria-describedby` without layout jump. Submit button enters a tactile disabled state while processing and transitions smoothly into a confirmation card summarizing the inquiry and offering `Send Another Inquiry`. |
| **Reduced Motion Mode** | Replaces scroll-pinning in Hero with a static full-bleed stage plus 4 clickable room tabs; reduces reveal animations to fast opacity transitions; converts Monograph Pan Rail to native horizontal snap scrolling. |

---

## 10. MVP Scope, Out-of-Scope Items, and Success Criteria

### 10.1 In-Scope (MVP)
- Vite + React 19 + TypeScript + Tailwind CSS v4 project scaffold.
- Unmodified relocation of all 565 `.webp` frames to `public/sequence_frames/` + `useFrameSequence` progressive loader and `ScrollytellingHero` with 4 room-synced beats.
- Combined Signature Move Trilogy: `SpatialElevationRail`, site-wide `LightModeSwitch` (`Morning`, `Golden Hour`, `Nocturne`), and `MaterialPaletteAtelier`.
- Custom `VALEORA` SVG monogram/wordmark, favicon, and 8 curated local architectural/material `.webp` plates.
- 6-act Home page (`MonographPanRail`, `RevealText`, `RevealFrame`, Disciplines Split, Resolving Close) plus `About`, `Services`, `Projects`, `Projects/:slug`, `Contact`, and `404`.
- Typed `src/data/` customization layer and `src/styles/tokens.css` theme floor.

### 10.2 Out-of-Scope (Explicitly Excluded from MVP)
- Backend server, database, or live email delivery service.
- Headless CMS integration (Sanity, Contentful, Strapi).
- Authentication, user accounts, or admin management portal.
- E-commerce checkout, pricing calculators, or payment gateways.
- Real-time calendar/appointment scheduling widgets.
- Multi-language localization (i18n).
- WebGL / Three.js 3D scene rendering.
- Re-encoding, resizing, or modifying the original 565 `.webp` frames.
- Analytics scripts, cookie banners, or third-party chat widgets.

### 10.3 Success Criteria
1. **Build & Type Integrity:** `npx tsc --noEmit` and `npm run build` pass with zero errors or unresolved assets.
2. **Frame Asset Preservation:** `public/sequence_frames/` contains all 565 original `.webp` files untouched.
3. **Visual & Scroll Verification (Headless Chromium):**
   - Desktop (`1440 x 900`) and Mobile (`390 x 844`) renders verified across Hero progress stops (`0%`, `35%`, `65%`, `90%`) with sharp canvas frames and zero blank states.
   - All 3 Ambient Light Modes (`Morning`, `Golden Hour`, `Nocturne`) and all 5 Tactile Material specimens verified for contrast and visual cohesion.
   - Monograph Pan Rail confirmed to have positive horizontal overflow on desktop and usable snap scroll on mobile.
   - All 5 primary routes, `/projects/:slug`, `404`, mobile drawer, and Contact form validation/submission verified end-to-end.
   - `prefers-reduced-motion: reduce` and keyboard `Tab` focus rings verified.
4. **Craft Compliance:** Zero violations of `scroll-craft` hard rules (no scroll nudges, no section counters, no em dashes in UI copy, no invented statistics, no repeated adjacent devices).

---

## 11. Assumptions

| ID | Assumption |
| :--- | :--- |
| **A-01** | Relocating the existing `/sequence_frames` folder untouched into `public/sequence_frames/` during implementation is permitted so Vite serves the original `.webp` files at `/sequence_frames/frame_XXXX.webp`. |
| **A-02** | Brand copy, studio city addresses (e.g., Milan, London, New York), and the four sample architectural monographs will be authored as realistic, non-lorem editorial content structured for easy replacement by template buyers. |
| **A-03** | Generating 8 cohesive local architectural and material `.webp` plates inside `public/images/` alongside selected frames derived from the hero sequence provides a reliable, license-clean, offline-ready media package. |
| **A-04** | Target production hosts (Vercel, Netlify, Cloudflare Pages) support standard client-side SPA history routing (`BrowserRouter`). |
| **A-05** | Physical hardware verification on real iOS Safari / Android Chrome devices will be performed manually post-delivery, as headless Chromium cannot replicate hardware mobile video/image memory limits or iOS touch momentum identically. |

---

## 12. Decisions Requiring Owner Approval

> [!IMPORTANT]
> Please review and confirm the five decisions below before coding begins:

| ID | Decision Item | Proposed Default | Needs Your Confirmation |
| :--- | :--- | :--- | :--- |
| **D-01** | **Unified Primary CTA Label** | **`Begin a Commission`** used consistently in the header, hero, and closing sections across every page. | Confirm wording or provide your preferred 2 to 3 word CTA label. |
| **D-02** | **Color Polarity & Ambient Light Regrade** | Alternating light/dark editorial grounds anchored on `#6B2F2F`, `#A44A3F`, `#D88C72`, and `#F4D6C6` (with `#FAF3EE` sunlit paper and `#230F0F` nocturnal oxblood), plus the 3-mode site-wide Light Regrade (`Morning`, `Golden Hour`, `Nocturne`). | Approve this combined polarity and regrade system. |
| **D-03** | **Sequence Relocation & Mobile Stride** | Move `/sequence_frames` untouched into `public/sequence_frames/`, and sample every 2nd frame (283 frames) on viewports under `768px` to protect mobile memory while reading strictly from the original files. | Confirm moving the folder to `public/sequence_frames/` and mobile stride-2 behavior. |
| **D-04** | **Bespoke SVG Identity & Curated Local Stills** | Generate custom `VALEORA` SVG monogram + wordmark (`valeora-logo.svg`, `favicon.svg`) and 8 cohesive local editorial/material plates in `public/images/` to complement frames from your sequence. | Approve generating these local brand and architectural assets. |
| **D-05** | **Routing Strategy for Preview & Distribution** | Standard clean URLs via `BrowserRouter` (with a static rewrite snippet documented for Apache/MAMP and Netlify/Vercel), versus `HashRouter` if you intend to open built files directly from nested MAMP subdirectories without server rewrite rules. | Confirm `BrowserRouter` (recommended for sellable React templates) or `HashRouter`. |
