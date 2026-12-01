# VALEORA: Visual Design & UX System Specification (DESIGN.md)

| Field | Specification |
| :--- | :--- |
| **Design System Name** | VALEORA Design System |
| **Product Source of Truth** | `docs/PRD.md` (Version 1.0 MVP) |
| **Aesthetic Lineage** | *Architectural Digest* print monographs, warm modernist hospitality, and architectural cinema |
| **Craft & Engineering Floor** | `scroll-craft` (editorial rhythm, contrast, structural variety) and `emil-design-eng` (tactile physics, GPU-only motion, custom easing) |
| **Document Status** | Authoritative Design Specification |

---

## 1. Visual Direction and Design Principles

### 1.1 Core Aesthetic Thesis
VALEORA expresses quiet architectural permanence through warm oxblood (`#6B2F2F`), sun-baked terracotta (`#A44A3F`), brushed clay (`#D88C72`), and luminous silk peach (`#F4D6C6`). Rather than decorating surfaces with cards, shadows, or generic SaaS flourishes, hierarchy emerges from scale contrast, asymmetric editorial framing, crisp `1px` hairlines, and generous breathing room.

### 1.2 Six Reusable Design Principles

| Principle | System Rule |
| :--- | :--- |
| **1. Architecture Over Decoration** | Group content using proximity, typographic hierarchy, and `1px` hairline dividers before adding borders or containers. Never nest boxes inside boxes. |
| **2. Directional Protection Over Muddy Overlays** | Never darken an entire photograph or canvas frame to force text legibility. Protect copy with localized corner, edge-band, or column sibling scrims so surrounding architecture stays luminous. |
| **3. Contrast as Structure** | Alternate warm sunlit paper grounds with deep nocturnal oxblood stages across hard editorial boundaries. Every ground inversion must explicitly restate both its color tokens and computed text color. |
| **4. Optical Over Mathematical** | Tighten display letter-spacing as type scales up, apply optical compensation to light-on-dark typography (slightly taller leading, slightly wider tracking, one weight step firmer), and balance heading line wraps. |
| **5. Restrained, Purposeful Motion** | Scroll governs spatial choreography and editorial reveals; interactive UI transitions stay crisp, interruptible, and under `300ms` on custom ease-out curves. |
| **6. Invisible Craft Across Every Surface** | Theme native browser details (text selection highlight, caret, focus rings, scrollbars, link underline offset, and tabular numerals) and enforce strict anti-slop discipline. |

### 1.3 Explicit Refuse List (Banned Patterns)

| Forbidden Pattern | VALEORA Standard Replacement |
| :--- | :--- |
| `"Scroll to explore"`, arrows, or animated mouse icons | None. The opening architectural frame and elevation trace establish orientation naturally. |
| Sequential section counters (`01 / 06`) or eyebrows on every section | Omit sequential counters. Use eyebrows sparingly (at most one per three sections). |
| Em dashes (`—`) anywhere in visible UI copy | Use periods, commas, colons, or parentheses. |
| Three-column equal icon-plus-heading feature cards | Use asymmetric editorial spreads (`7/5`, `5/7`, `4/8`), hairline-divided indexes, or horizontal rails. |
| Full-frame dark overlay over hero/gallery media | Use sibling directional scrims (`Lead`, `Trail`, `Band`, `Column`) sized strictly to the copy zone. |
| `transition: all`, `scale(0)` entrances, `ease-in` on UI | Animate only `transform`, `opacity`, and `clip-path`. Enter from `scale(0.95)` + `opacity: 0`. Use custom `ease-out`. |
| Gradient text, neon outer glows, pure `#000000` black, flat `#888888` gray | Use solid brand-tinted neutrals, weight/italic emphasis in Cormorant Garamond, and subtle ground-tinted elevation shadows. |
| Invented statistics or animated vanity counters (`98%`, `140+`) | Display grounded architectural metadata only (city, year, floor area in sqm/sqft, material provenance). |
| Multiple inconsistent CTA labels (`Learn More`, `Get in Touch`) | Use one unified primary CTA label site-wide: **`Begin a Commission`**. |

---

## 2. Colors and Typography

### 2.1 Brand Palette & Derived Architectural Grounds

| Token Name | Hex Value | Tonal Origin & Architectural Role |
| :--- | :--- | :--- |
| `--v-oxblood-deep` | `#230F0F` | Deep nocturnal canvas derived from `#6B2F2F` for Hero stage, Monograph Rail, and Closing Plate. |
| `--v-oxblood-elevated` | `#331717` | Elevated dark architectural panel surface (never pure black). |
| `--v-oxblood` | `#6B2F2F` | Core brand anchor, primary display ink on light grounds, and secondary dark structural surface. |
| `--v-terracotta` | `#A44A3F` | Primary interactive accent on light grounds, active rules, and high-contrast focus states. |
| `--v-clay` | `#D88C72` | Luminous interactive accent on dark grounds, warm architectural highlights, and active elevation nodes. |
| `--v-silk` | `#F4D6C6` | Signature warm silk peach editorial surface and primary luminous ink on nocturnal grounds. |
| `--v-stone` | `#EFE0D6` | Secondary warm stone surface for subtle alternating editorial insets and specification tables. |
| `--v-alabaster` | `#FAF3EE` | Sunlit editorial paper canvas derived from `#F4D6C6` for crisp long-form reading. |
| `--v-ink-dark` | `#2A1212` | Primary body copy ink on light grounds (`> 12:1` contrast on `#FAF3EE`, `> 9.5:1` on `#F4D6C6`). |
| `--v-ink-dark-soft` | `#623B36` | Secondary tinted metadata ink on light grounds (warm oxblood-taupe, never flat gray). |
| `--v-ink-light-soft` | `#D9B8AA` | Secondary tinted metadata ink on dark nocturnal grounds (`> 6.5:1` on `#230F0F`). |

### 2.2 Semantic Color Roles & Ground Inversion Contract

Every page section resolves against six core semantic roles plus two structural border tokens:

| Semantic Token | Light Ground Default (`Sunlit Paper`) | Dark Ground Default (`Nocturnal Oxblood`) |
| :--- | :--- | :--- |
| `--v-canvas` | `#FAF3EE` | `#230F0F` |
| `--v-surface` | `#F4D6C6` | `#331717` |
| `--v-ink` | `#2A1212` | `#F4D6C6` |
| `--v-ink-soft` | `#623B36` | `#D9B8AA` |
| `--v-accent` | `#A44A3F` | `#D88C72` |
| `--v-accent-ink` | `#FAF3EE` | `#230F0F` |
| `--v-hairline` | `rgba(107, 47, 47, 0.16)` | `rgba(244, 214, 198, 0.16)` |
| `--v-edge-light` | `rgba(255, 255, 255, 0.65)` | `rgba(244, 214, 198, 0.12)` |

**Mandatory Ground Inversion Rule:** CSS `color` inherits as a computed value. Any section or container that switches between light and dark polarity must explicitly redeclare both the semantic CSS variables and `color: var(--v-ink)` directly on that section container so child typography never inherits the previous ground's ink.

### 2.3 Site-Wide Ambient Light Regrade (`Morning`, `Golden Hour`, `Nocturne`)
Controlled via `data-light-mode` on the document root, the Ambient Light Regrade adjusts surface warmth, contrast register, and subtle photographic color temperature across the entire template while preserving alternating section clarity:

| Token / Property | `Morning` (Default Crisp Daylight) | `Golden Hour` (Warm Late-Sun) | `Nocturne` (Evening Architectural) |
| :--- | :--- | :--- | :--- |
| **Light Section Canvas** | `#FAF3EE` (Cooler sunlit alabaster) | `#F4D6C6` (Warm peach-terracotta wash) | `#3A1B1B` (Rich oxblood interior ground) |
| **Light Section Surface** | `#F4D6C6` | `#E8BEAA` | `#4E2323` |
| **Light Section Ink** | `#2A1212` (Display: `#6B2F2F`) | `#230F0F` (Display: `#562121`) | `#F4D6C6` (Display: `#FAF3EE`) |
| **Light Section Accent** | `#A44A3F` | `#8E382E` | `#D88C72` |
| **Dark Stage Canvas** | `#230F0F` | `#2D1411` | `#180909` |
| **Dark Stage Surface** | `#331717` | `#3F1D18` | `#261010` |
| **Dark Stage Ink** | `#F4D6C6` | `#F7DDD0` | `#F4D6C6` |
| **Dark Stage Accent** | `#D88C72` | `#E39C82` | `#D88C72` |
| **Photographic Warmth Filter** | Neutral architectural daylight (`sepia(0%) brightness(1)`) | Subtle amber warmth (`sepia(8%) saturate(1.06) brightness(0.98)`) | Evening tonal richness (`contrast(1.04) brightness(0.91) saturate(0.96)`) |

*Guarantee:* Every text-to-background pairing in all three modes clears WCAG 2.2 AA (`>= 4.5:1` for body text, `>= 3:1` for large display headings and UI controls).

### 2.4 Brand Identity & Logo Usage (`VALEORA`)
- **Mark Geometry:** Architectural archway housing a precision V-keystone negative-space cut, reflecting the hero's fluted columns and spiral staircase geometry.
- **Lockup Variants:**
  - `full`: Monogram mark paired horizontally with optically tracked **VALEORA** Cormorant Garamond wordmark (header desktop default, About masthead).
  - `mark`: Standalone emblem (`24px` minimum height) for compact mobile spaces, footer colophon seal, and `favicon.svg`.
  - `wordmark`: Typographic wordmark only for print-style title plates.
- **Clear Space & Legibility:** Minimum clear space equal to the width of the inner V-keystone on all four sides. Approved fills are strictly `--v-oxblood` (`#6B2F2F`) on light grounds and `--v-silk` (`#F4D6C6`) on dark grounds or over hero scrims. Never apply drop shadows or gradients to the logo.

### 2.5 Typography Pairing & Modular Type Scale

**Font Families (Bundled Locally via `@fontsource`):**
- **Display Face (`--v-font-display`):** **Cormorant Garamond** (`600 SemiBold`, `700 Bold`, plus `600/700 Italic`). Use italic strictly for single-word or short-phrase emphasis inside a Cormorant Garamond headline. Never mix a second serif or drop sans-serif mid-headline.
- **Body & Architectural UI Face (`--v-font-text`):** **Manrope** (`400 Regular`, `500 Medium`, `600 SemiBold`).

| Scale Role | Family & Weight | Desktop Size | Mobile Size (`< 700px`) | Line Height | Tracking | Measure / Rules |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XL (Hero)** | Cormorant Garamond `700` | `clamp(3.75rem, 6.2vw, 6.5rem)` | `clamp(2.5rem, 9vw, 3.4rem)` | `0.94` | `-0.03em` | Max 2 lines in Hero; `text-wrap: balance`. |
| **Display LG (Section)** | Cormorant Garamond `600` | `clamp(2.75rem, 4.4vw, 4.75rem)` | `clamp(2.1rem, 7.2vw, 2.75rem)` | `1.0` | `-0.025em` | Max `6rem` outside Hero; `text-wrap: balance`. |
| **Display MD (Subhead)** | Cormorant Garamond `600` | `clamp(1.85rem, 2.6vw, 2.65rem)` | `1.65rem` | `1.08` | `-0.015em` | Chapter headers, Atelier specimen titles. |
| **Title SM (Plate/Row)** | Cormorant Garamond `600` | `clamp(1.35rem, 1.6vw, 1.75rem)` | `1.3rem` | `1.18` | `-0.01em` | Project titles, Discipline index headings. |
| **Editorial Lead** | Manrope `400` | `clamp(1.125rem, 1.35vw, 1.35rem)` | `1.0625rem` | `1.52` | `-0.005em` | Opening manifesto statements; max `54ch`. |
| **Body Prose** | Manrope `400` | `1rem` (`16px`) | `1rem` (`16px`) | `1.62` | `0em` | Constrained to `45ch` to `65ch` (`--v-measure: 60ch`); `text-wrap: pretty`. |
| **Meta / Spec Value** | Manrope `500` | `0.875rem` (`14px`) | `0.875rem` (`14px`) | `1.4` | `0.01em` | Enforce `font-variant-numeric: tabular-nums` for years, areas, frame indices. |
| **Label / Overline** | Manrope `600` | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `1.2` | `0.14em` | Uppercase; used sparingly (max 1 eyebrow per 3 sections). |

**Light-on-Dark Optical Compensation Rule:** Whenever typography sits on nocturnal grounds (`#230F0F`, `#331717`, `#6B2F2F`), apply `+0.015em` extra tracking, `+0.04` extra line-height on body prose, and step Manrope body weight from `400` to `450`/`500` (or Cormorant `600` to `700`) so luminous `#F4D6C6` strokes do not appear artificially thin against dark pixels.

---

## 3. Spacing, Elevation, and Layout System

### 3.1 4px-Base Spacing Scale & Rhythm

| Token | Value | Primary Architectural Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Micro icon/label alignment, tight label-to-input gap |
| `--space-2` | `8px` | Tight specification row spacing, inline button icon gap |
| `--space-3` | `12px` | Caption-to-image margin, compact chip padding |
| `--space-4` | `16px` | Standard UI control vertical padding, body paragraph gap |
| `--space-5` | `24px` | Card/panel internal breathing room, form field group gap |
| `--space-6` | `32px` | Split-column gap on tablet, heading-to-body separation |
| `--space-7` | `48px` | Asymmetric desktop grid column gutter, chapter subsection break |
| `--space-8` | `64px` | Top margin preceding major headings, rail item spacing |
| `--space-9` | `88px` | Editorial block internal vertical padding |
| `--space-10` | `112px` | Standard section vertical padding on desktop |
| `--space-11` | `144px` | Peak Atelier breathing room & closing plate expanse |

- **Fluid Section Padding (`--v-section-y`):** Scales smoothly from `56px` on mobile (`390px`) to `120px` on wide desktop (`1440px+`), preventing excessive mobile scroll tax.
- **Post-Pin Padding Reduction:** Any `flow` section appearing immediately after a pinned scrollytelling act (specifically Home Act 2 following the Hero) uses reduced top padding (`40px` to `64px`) because the pinned stage already consumes a full viewport while exiting upward.
- **Heading Proximity Rule:** Always apply at least `1.5x` to `2x` more vertical space *above* a heading than *below* it so headings clearly bind to the prose they introduce.

### 3.2 Grid & Container Architecture

| Property | Specification |
| :--- | :--- |
| **Outer Editorial Container** | `max-width: 1440px`, centered, fluid horizontal gutter `clamp(1.25rem, 4.5vw, 4.5rem)`. |
| **Focused Editorial Container** | `max-width: 1200px` for Manifesto, Material Atelier, and Case Study prose spreads. |
| **Column Architecture** | 12-column desktop grid (`>= 1024px`), 8-column tablet grid (`640px–1023px`), 4-column mobile grid (`< 640px`). |
| **Approved Asymmetric Pairings** | `7 / 5`, `5 / 7`, `8 / 4`, `4 / 8`, and offset `1 + 5 / 5 + 1`. Never repeat the exact same split orientation more than twice consecutively. |
| **Banned Grid Pattern** | Three equal-width feature columns or trailing empty cells in multi-column portfolio grids. |

### 3.3 Corner Radius, Elevation & Surface Texture
- **Unified Architectural Radius:** Sharp architectural discipline across the entire system: `2px` (`--v-radius-sm`) on buttons, inputs, segmented controls, and drawers; `0px` (`--v-radius-none`) on full-bleed plates and monograph frames. Never mix rounded pills with square architectural geometry.
- **Three Elevation Tiers Only:**
  1. **Tier 0 (Ground):** Flat canvas (`--v-canvas`), separated solely by space or `1px` hairlines (`--v-hairline`).
  2. **Tier 1 (Raised Architectural Surface):** Material Atelier panel or Specification drawer (`--v-surface`) featuring a subtle `1px` top edge light (`--v-edge-light`) and ground-tinted downward shadow (`rgba(35, 15, 15, 0.14)`).
  3. **Tier 2 (Floating Overlay):** Sticky header backdrop, Mobile Drawer, and Light Mode popover (`rgba(35, 15, 15, 0.24)` diffused shadow).
- **Atmospheric Grain (`.v-grain`):** Subtle SVG/CSS micro-noise texture overlaid at `4%` opacity across dark nocturnal canvases (`#230F0F`) to eliminate 8-bit display banding and give dark surfaces tactile plaster warmth.

---

## 4. Reusable Components

### 4.1 Primary CTA & Architectural Link Buttons
- **Unified Primary Label:** **`Begin a Commission`** everywhere the primary conversion action appears. Single line on desktop (`white-space: nowrap`), uppercase or semi-bold Manrope (`13px–14px`, `+0.08em` tracking), `48px` minimum height (`44px` compact header variant).
- **Variants:**
  - *Primary Solid:* `--v-accent` background (`#A44A3F` on light, `#D88C72` on dark) with `--v-accent-ink` label (`#FAF3EE` on light, `#230F0F` on dark).
  - *Secondary Hairline:* Transparent ground, `1px solid` `--v-hairline` border, `--v-ink` text, subtle surface tint on hover.
  - *Inline Editorial Link:* Text + directional `ArrowUpRight` Lucide icon (`15px`), `1px` animated underline offset `4px` below baseline.
- **Interactive States:**
  - *Hover (fine pointer only):* Background shifts 6% warmer/deeper (`160ms ease-out`); inline icon translates `+2px, -2px`.
  - *Active / Press:* `transform: scale(0.97)` over `140ms ease-out`.
  - *Focus-Visible:* `2px solid var(--v-accent)` ring with `3px` offset.
  - *Disabled:* `opacity: 0.48`, `cursor: not-allowed`, press scale suppressed.

### 4.2 Directional Sibling Scrims (`Lead`, `Trail`, `Band`, `Column`)
- **Structural Rule:** Always rendered as an independent sibling `<div>` beneath copy and above media (`pointer-events: none`, `aria-hidden="true"`), never as a `::before` pseudo-element on the text container.
- **Four Shapes:**
  - *Lead Corner Scrim:* Radial/diagonal gradient anchored bottom-left (`rgba(35, 15, 15, 0.72)` fading cleanly to `0%` by `52%` across frame).
  - *Trail Corner Scrim:* Anchored top-right or bottom-right (`rgba(35, 15, 15, 0.68)` fading to transparent by `48%`).
  - *Mobile Bottom Band Scrim:* Automatically replaces corner scrims below `860px` (`transparent` above `48%`, deepening to `rgba(35, 15, 15, 0.82)` behind bottom-anchored copy).
  - *Column Scrim:* Vertical soft mask spanning the text half of a split full-bleed plate.

### 4.3 Editorial Reveal Wrappers (`RevealText` & `RevealFrame`)
- **`RevealText`:** Splits display headlines or manifesto lines into masked line wrappers with `0.18em` bottom descender padding (`overflow: hidden`) so Cormorant Garamond descenders (`g`, `j`, `p`, `q`, `y`) are never clipped. Lines rise from `translateY(105%)` to `0%` with `45ms` stagger.
- **`RevealFrame`:** Wraps architectural plates with explicit width/height aspect ratio reservation (`aspect-[16/10]`, `aspect-[4/5]`, or `aspect-[3/4]`). Reveals via `clip-path: inset(0 0 100% 0)` to `inset(0 0 0 0)` while the inner `<img>` gently settles from `scale(1.04)` to `scale(1)`.

### 4.4 Segmented Controls (`LightModeSwitch` & Project Category Tabs)
- **Architecture:** Built using the duplicate-layer `clip-path` active mask technique (`emil-design-eng`). Two identical layers sit stacked: a resting layer in `--v-ink-soft` and an active inverted layer (`--v-accent` fill with `--v-accent-ink` label) clipped via `clip-path: inset(...)` to the exact horizontal bounds of the selected segment.
- **Result:** Switching tabs slides the clip window smoothly (`260ms --ease-in-out`), producing crisp dual-tone color transitions across letterforms with zero muddy mid-transition blending.
- **Variants:**
  - *Standard Segmented Bar:* Labeled text tabs (`Morning`, `Golden Hour`, `Nocturne` in Atelier; `All`, `Residential`, `Hospitality`, `Penthouse`, `Atelier` on Projects).
  - *Compact Header Trigger:* Minimal sun/dusk/moon icon + active mode label button (`40px` height) opening an origin-aware (`transform-origin: top right`) light-mode selector popover.

### 4.5 Spatial Elevation Scrub Rail (Hero Component)
- **Anatomy:** Fixed along the bottom safe area of the sticky Hero viewport (`padding-bottom: max(1.25rem, env(safe-area-inset-bottom))`).
- **Visual Elements:**
  - Continuous hairline architectural sectional SVG trace spanning the four room zones (`Horizon`, `Water Court`, `Grand Salon`, `Dining Gallery`).
  - Live progress line + subtle frame-stream buffer bar (`1px` height underneath) indicating background Tier 1/2 readiness without intrusive numbers.
  - Four interactive room node buttons with crisp label (`Manrope 11px–12px`, uppercase tracked) and active terracotta/clay indicator dot (`scale(1)` vs resting `scale(0.65)`).
- **Behavior:** Clicking any room node scrolls smoothly to that room's mapped progress point (`0.08`, `0.36`, `0.66`, `0.88`).

### 4.6 Tactile Material Specimen Inspector (Atelier Peak)
- **Layout:** Asymmetric 5/7 architectural spread on `--v-surface`.
  - *Left Column:* Vertical hairline-divided list of the 5 finishes (*Fluted Smoked Teak*, *Honed Roman Travertine*, *Brushed Oxblood Lacquer*, *Patinated Terracotta Plaster*, *Calacatta Viola Marble*), plus integrated `LightModeSwitch` header.
  - *Right Column:* High-resolution macro material plate (`RevealFrame`), provenance & sheen ledger (`tabular-nums`), architectural pairing notes, and a 3-swatch tonal strip illustrating how the active material responds across `Morning`, `Golden Hour`, and `Nocturne`.
- **Transition:** Changing material swaps the plate with a fast `180ms` `filter: blur(2px)` + `opacity` bridge paired with a `clip-path` wipe so material textures morph cohesively without harsh snapping.

### 4.7 Architectural Monograph Plate (Gallery & Pan Rail Item)
- **Structure:** Zero nested cards. Composed of an edge-sharp photographic plate (`aspect-[4/5]` on rail, varied `aspect-[16/10]` / `aspect-[4/5]` on `/projects`) directly above a uniform museum-style specification block separated by a `1px` hairline.
- **Uniform Label Schema:** Short project title (1 to 3 words so partially cropped rail edges never collide into false words), Typology, City, Year (`tabular-nums`), and Primary Material.
- **Desktop Pointer Micro-Interaction:** Subtle `6deg` 3D tilt (`perspective(900px)`) toward fine pointer cursor on Pan Rail items; completely inert on touch devices and reduced motion.

### 4.8 Disciplines Split Index & Commission Phase Accordion
- **Disciplines Split Index (Home Act 5):** Left column holds four hairline-separated discipline rows (`Spatial Architecture`, `Interior Architecture`, `Bespoke Millwork`, `Hospitality & Turnkey`) with subtle right-arrow hover affordance; right column displays the corresponding architectural plate with smooth crossfade on row hover/focus.
- **Commission Phase Walkthrough (Services Page):** Interactive 4-phase vertical/horizontal step selector (*01 Spatial Brief & Feasibility*, *02 Concept & Material Curation*, *03 Technical Documentation & Millwork*, *04 Site Curation & Handover*) revealing deliverables and client milestones cleanly without heavy card boxes.

---

## 5. Navigation and Forms

### 5.1 Global Top Navigation (`SiteHeader`)
- **Dimensions & Surface:** Fixed top bar (`height: 72px` desktop, `64px` mobile). Over the top of Hero (`scrollY < 40`), sits transparently with a soft top-edge gradient scrim so white/silk navigation remains crisp over bright sky-pool highlights. Once scrolled past Hero or on inner editorial pages, transitions (`220ms ease-out`) to an architectural frosted surface (`backdrop-filter: blur(14px)`) tinted to the active ground with a `1px solid var(--v-hairline)` bottom rule.
- **Structure:** Left: `<ValeoraLogo variant="full" />` (collapses to monogram or compact lockup below `420px`). Center/Right: 5 links (`Home`, `About`, `Services`, `Projects`, `Contact`), compact Light Mode switcher trigger, and `Begin a Commission` CTA button.
- **Active Route State:** `1.5px` bottom hairline directly under active route text (`--v-accent`), never a pill background.

### 5.2 Mobile Navigation Drawer (`MobileDrawer`)
- **Breakpoint:** Active below `1024px` (`lg`).
- **Motion:** Full-height right-aligned sheet (`width: min(86vw, 380px)`) sliding from `translateX(100%)` to `0%` over `360ms` using `--ease-drawer`, with backdrop fade (`rgba(35, 15, 15, 0.56)`). Exit is snappy (`240ms ease-out`).
- **Layout & Accessibility:** Generous `52px`-tall link rows separated by `1px` hairlines, integrated `LightModeSwitch` segmented bar, and full-width `Begin a Commission` CTA anchored at the bottom safe area. Traps focus while open, closes on `Escape` or backdrop click, and returns focus to the menu toggle button on close.

### 5.3 Resolving Architectural Footer (`SiteFooter`)
- Anchored on nocturnal oxblood (`#230F0F`) with `1px` top hairline.
- Organized in an asymmetric 3-band colophon:
  1. **Studio Statement & Mark:** Monogram emblem + concise architectural positioning sentence.
  2. **Directory & Studios:** Navigation links alongside Atelier coordinates (Milan, London, New York) with `tabular-nums` studio hours.
  3. **Colophon Base:** Copyright notice, light-mode indicator, and template credit line.

### 5.4 Commission Inquiry Form (Contact Page)
- **Visual Style:** Clean architectural ledger aesthetic. Visible Manrope uppercase labels (`12px`, `+0.1em` tracking) positioned permanently above each field (never floating placeholders that disappear on focus). Inputs use crisp `1px` bottom borders (`--v-hairline`) on `#FAF3EE`/`--v-canvas` with generous `48px` touch height and `2px` bottom accent highlight on focus.
- **Field Grouping:**
  1. *Client Identity:* Full Name (required), Email Address (required).
  2. *Project Parameters:* Project Typology select (`Private Residence`, `Penthouse`, `Boutique Hospitality`, `Cultural / Atelier`), Location / City, Approximate Scale (`Under 300 sqm`, `300 to 800 sqm`, `800+ sqm`), Target Timeline (`Immediate`, `3 to 6 Months`, `6 to 12+ Months`).
  3. *Spatial Brief:* Multi-line textarea (`min-height: 120px`) for site context and vision (required).
- **Submit & Validation UX:**
  - Validate on blur (once touched) and on submit.
  - Errors appear immediately beneath the field in `--v-terracotta` (`#A44A3F`, or `--v-clay` on Nocturne) with a crisp alert icon and clear fix instruction, never jarring pure `#FF0000`.
  - Submit button (`Begin a Commission`) shows tactile `scale(0.97)` press, enters an accessible `aria-busy="true"` submitting state, and transitions cleanly into a composed confirmation ledger summarizing the submitted project typology and next-step expectation, with a `Send Another Inquiry` reset link.

---

## 6. Loading, Empty, and Error States

| State | Visual & UX Specification |
| :--- | :--- |
| **Hero Initial Paint (`Tier 0`)** | Renders `frame_0001.webp` directly on canvas with zero blocking splash curtain. Hero display typography and `Begin a Commission` CTA are immediately interactive at `p = 0`. A subtle `1px` buffer bar beneath the Spatial Elevation Rail silently fills as background frames cache. |
| **Fast-Scrub Frame Gap** | When scrolling faster than network decode, canvas holds and draws the nearest already-decoded cached frame smoothly. Never clears the canvas to transparent or shows a loading spinner over photography. |
| **Editorial Image Loading & Failure** | All `<img>` elements declare explicit aspect ratios and sit inside `--v-surface` containers to prevent Cumulative Layout Shift (`CLS = 0`). If an image fails to load, the container stays a serene architectural tonal plate (`--v-surface`) with subtle border rule and hides broken browser icons. |
| **Projects Filter Empty State** | Centered typographic column (`max-width: 42ch`, `96px` vertical padding) stating *"No monographs are currently catalogued under this discipline."* paired with a single secondary hairline button **`View All Works`**. |
| **Invalid Monograph Slug / 404 Route** | Full-viewport calm editorial ground featuring oversized Cormorant Garamond `404` (`clamp(5rem, 14vw, 9rem)`), single concise orientation sentence, and direct navigation links to **`Return Home`** and **`Explore Projects`**. |
| **Form Error & Confirmation States** | Field-level errors bind via `aria-invalid="true"` and `aria-describedby` without shifting adjacent column alignment. Confirmation state replaces the form cleanly (`aria-live="polite"`) with a warm surface card, checkmark icon, summary metadata, and reset control. |

---

## 7. Interactions and Animations (`emil-design-eng` + `scroll-craft`)

### 7.1 Custom Easing Curves & Duration Matrix

| Interaction | Curve Token | Cubic-Bezier / Physics | Duration | Animated Properties |
| :--- | :--- | :--- | :--- | :--- |
| **Button & Link Press (`:active`)** | `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | `140ms` | `transform: scale(0.97)` |
| **Hover Color / Icon Micro-Shift** | `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | `160ms` | `opacity`, `transform`, `color`, `background-color` |
| **Segmented Control `clip-path` Mask** | `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | `260ms` | `clip-path` |
| **Popover / Dropdown Open & Close** | `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | `180ms` in / `140ms` out | `transform`, `opacity` (origin-aware from trigger) |
| **Mobile Drawer Enter & Exit** | `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | `360ms` in / `240ms` out | `transform`, `opacity` |
| **Material Specimen Swap** | `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | `200ms` crossfade + `520ms` wipe | `opacity`, `filter: blur(2px)`, `clip-path` |
| **Editorial Text Line Reveal** | `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | `580ms` (`45ms` stagger) | `transform: translateY()`, `opacity` |
| **Architectural Plate Wipe** | `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | `720ms` | `clip-path`, inner `transform: scale()` |
| **Hero 565-Frame Playhead** | `rAF` Lerp | Exponential damping (`0.14`) | Scroll-driven | Canvas `drawImage` frame index |

### 7.2 Non-Negotiable Motion Guardrails
1. **GPU-Only Continuity:** Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`. Use `transform`, `opacity`, and `clip-path` exclusively.
2. **Interruptible UI:** Use CSS transitions for hover, focus, tabs, and drawers so rapid toggling retargets cleanly from the current frame instead of restarting keyframes from zero.
3. **Zero `scale(0)` Entrances:** Popovers and modals always originate from `scale(0.95)` + `opacity: 0`.
4. **Asymmetric Speed:** Interactive exits (closing drawers, releasing buttons, hiding popovers) are always faster than entrances.
5. **Magnetic CTA Isolation:** Only the final Closing Plate primary CTA (`Begin a Commission`) uses subtle pointer magnetism (`0.22` pull strength on desktop fine pointer). It never shares a DOM node with a scroll-cue `transform` wrapper.

---

## 8. Responsive Behavior

### 8.1 Breakpoints

| Breakpoint | Width Range | Reference Target | Grid & Gutter |
| :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `390 x 844` | 4 columns, `20px` gutter |
| **Tablet** | `640px` to `1023px` | `768 x 1024` | 8 columns, `32px` gutter |
| **Desktop** | `1024px` to `1439px` | `1280 x 800` | 12 columns, `48px` gutter |
| **Wide Editorial** | `>= 1440px` | `1440 x 900` | 12 columns, `64px`–`72px` gutter (`max-width: 1440px`) |

### 8.2 Component Adaptation Matrix

| Component | Desktop (`>= 1024px`) | Tablet (`640px – 1023px`) | Mobile (`< 640px`) |
| :--- | :--- | :--- | :--- |
| **Hero 565-Frame Sequence** | Full 565 frames (`550vh` runway), cover-fitted `2560 x 1440` canvas. | Full or stride-2 based on device memory; `460vh` runway. | Stride-2 sampling (283 frames from untouched originals); `420vh` runway. |
| **Hero Room Copy & Scrims** | Alternates bottom-left (`Lead`) and top/bottom-right (`Trail`) with corner scrims. | Switches corner scrims to bottom band scrim below `860px`. | All 4 room beats anchor neatly in the lower band above the Elevation Rail over a bottom band scrim; display type steps down (`<= 3.4rem`). |
| **Spatial Elevation Rail** | Full horizontal SVG sectional trace with room titles + frame progress. | Full trace with compact room labels. | Compact 4-node room step rail (`Horizon`, `Court`, `Salon`, `Dining`) with `44px` tap targets. |
| **Material Atelier Peak** | 5/7 side-by-side layout: selector left, macro plate & light swatches right. | 5/7 compact split or stacked with 2-col spec grid. | Horizontal scrollable finish selector strip above stacked macro plate and 2-column specs. |
| **Monograph Works Rail** | Pinned vertical-scroll-to-lateral pan (`scrollWidth - innerWidth`). | Pinned pan or horizontal touch rail depending on pointer. | Native `overflow-x: auto` horizontal snap rail (`scroll-snap-type: x proximity`) with edge peek of next work. |
| **Header & Navigation** | Inline 5-link bar + Light Switch + CTA. | Hamburger trigger + compact CTA (`MobileDrawer`). | Monogram/Wordmark + Hamburger trigger (`MobileDrawer` carries CTA and Light Switch). |

---

## 9. Accessibility Requirements

### 9.1 WCAG 2.2 AA Contrast Commitments
- **Body Text & Labels:** Minimum `4.5:1` contrast ratio verified across `Morning`, `Golden Hour`, and `Nocturne` light modes on every light and dark ground.
- **Large Display Headings (`>= 18pt` bold / `>= 24pt`) & UI Boundaries:** Minimum `3.0:1` contrast ratio, including input borders, segmented control boundaries, and Hero typography over directional sibling scrims at the brightest underlying frame.

### 9.2 Keyboard Navigation & Focus Standards
- **Skip Link:** Visually hidden `"Skip to main content"` link appears cleanly on first `Tab` press (`top-left`, `--v-accent` surface).
- **Focus Indicator:** Universal `:focus-visible` `2px` solid outline in `--v-accent` with `3px` offset; never suppressed with `outline: none`.
- **Keyboard Control Contracts:**
  - `LightModeSwitch` & Project Filter Tabs support `Tab`, `Enter`/`Space`, and Left/Right arrow focus navigation (`role="tablist"` / `role="tab"`, `aria-selected`).
  - `MaterialPaletteAtelier` selector uses semantic `<button>` elements with `aria-pressed` and updates an `aria-live="polite"` specimen region.
  - `SpatialElevationRail` room nodes are focusable `<button>` elements that smoothly scroll to the corresponding room anchor and announce the selected room.
  - `MobileDrawer` manages focus on open/close and dismisses on `Escape`.

### 9.3 Screen Reader Semantics & Landmarks
- Exactly one `<h1>` per route; strict descending heading levels (`h1` -> `h2` -> `h3`).
- Semantic `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<section>`, `<article>`, and `<footer>`.
- Decorative SVG dividers, Elevation trace geometry, grain overlays, and scrims marked `aria-hidden="true"`.
- Hero `<canvas>` includes an accessible `role="img"` and descriptive `aria-label` summarizing the four-room architectural sequence.

### 9.4 Reduced Motion (`prefers-reduced-motion: reduce`)
Reduced motion provides calmer navigation rather than broken static layouts:
- **Scrollytelling Hero:** Replaces the `550vh` pinned scroll track with a single-viewport static full-bleed stage (`100svh`, min `640px`) plus 4 accessible room chapter tabs (`Horizon`, `Water Court`, `Grand Salon`, `Dining Gallery`) that crossfade smoothly (`200ms` opacity only) between `frame_0001`, `frame_0200`, `frame_0380`, and `frame_0520`.
- **Text & Plate Reveals:** Disable `translateY` and `clip-path` sweep movement; apply gentle `200ms` opacity fade only.
- **Monograph Pan Rail:** Automatically switches to a horizontal scrollable strip (`overflow-x: auto`, `scroll-snap-type`) so every monograph remains reachable without scroll-jacking.
- **Pointer Tilt & Magnetism:** Completely disabled.

---

## 10. Page-Level Layout Guidance

### 10.1 Home (`/`): 6-Act Scrollytelling Flagship

| Act | Ground Polarity | Layout & Visual Composition | Transition / Rhythm Rule |
| :--- | :--- | :--- | :--- |
| **Act 1: Hero Walkthrough** | Nocturnal (`#230F0F`) | Sticky `100dvh` 565-frame `<canvas>` across `550vh` runway; 4 alternating corner copy beats over sibling scrims; `SpatialElevationRail` pinned bottom. | Greet lockup (`VALEORA` + `Begin a Commission`) visible immediately at `p = 0`. |
| **Act 2: Editorial Manifesto** | Sunlit Paper (`--v-canvas`) | Asymmetric `5 / 7` layout: large Cormorant Garamond thesis left, concise architectural philosophy prose + `RevealFrame` Water Court still right. | Reduced top padding (`56px`) to compensate for pinned Hero exit; quiet, calm breathing room before Peak. |
| **Act 3: Tactile Atelier (Peak)** | Warm Surface (`--v-surface`) | Full-bleed dark-or-warm-stone Atelier section with `LightModeSwitch` header and 5-material `MaterialPaletteAtelier` inspector. | Highest interactive focus and visual density on the page. |
| **Act 4: Monograph Works** | Nocturnal (`#230F0F`) | Heading tile + 4 curated `Monograph` plates + closing archive link tile in a lateral `pan` rail (`scrollWidth - innerWidth` positive overflow verified). | No adjacent repeating card structure; museum-label specs underneath each frame. |
| **Act 5: Disciplines Index** | Sunlit Paper (`--v-canvas`) | Asymmetric `7 / 5` split: hairline-divided interactive list of 4 architectural disciplines left, live-swapping architectural plate right. | Contrast shift from dark Pan Rail back to crisp daylight paper. |
| **Act 6: Architectural Close** | Nocturnal (`#230F0F`) | Full-bleed settled Grand Salon/Dining plate (`frame_0565.webp`) with directional column scrim, centered-left closing statement, magnetic `Begin a Commission` CTA, directly followed by `SiteFooter` colophon. | Resolves and holds cleanly; never fades out into blank space. |

### 10.2 About (`/about`): The Atelier
- **Opening Title Plate:** Editorial paper ground, oversized Cormorant Garamond masthead (`<h1>`), studio founding premise, and immediate asymmetric atelier still (`studio-atelier.webp`) without scroll-pinning.
- **Philosophy Spread:** Two-column asymmetric editorial essay (`60ch` measure) paired with a full-bleed horizontal architectural plate (`frame_0200.webp`).
- **Material Ethos Band:** Dark nocturnal surface showcasing three core material pillars (Stone Provenance, Timber Joinery, Atmospheric Light) in a balanced staggered layout.
- **International Studios:** Clean `1px` hairline-ruled ledger listing Milan, London, and New York studio coordinates (`tabular-nums`).

### 10.3 Services (`/services`): Disciplines & Process
- **Editorial Header:** Concise discipline overview on sunlit canvas with direct anchor links to the 4 disciplines.
- **Four Discipline Chapters:** Alternating `7 / 5` and `5 / 7` architectural spreads across alternating `--v-canvas` and `--v-surface` grounds (never more than two consecutive matching image-side layouts). Each chapter pairs a Cormorant Garamond heading, narrative scope, and hairline-ruled deliverable list with a full-bleed `RevealFrame` plate.
- **Commission Process Walkthrough:** Interactive 4-phase horizontal/vertical stepper on nocturnal oxblood ground detailing how a private commission progresses from initial site feasibility to turnkey installation.

### 10.4 Projects (`/projects`) & Project Monograph (`/projects/:slug`)
- **`/projects` Archive:**
  - Compact editorial title + `clip-path` segmented category filter bar (`All`, `Residential`, `Hospitality`, `Penthouse`, `Atelier`).
  - Asymmetric staggered 2-column monograph spreads (varied tall `4/5` and wide `16/10` proportions) so no two rows look like a generic card grid and zero trailing empty grid cells occur.
- **`/projects/:slug` Case Study:**
  - Full-bleed hero architectural plate (`aspect-[21/9]` desktop, `aspect-[4/5]` mobile) with bottom-left sibling scrim and project `<h1>`.
  - Spatial Specification Ledger (`Location`, `Typology`, `Floor Area`, `Completed`, `Lead Materials` in `tabular-nums`) adjacent to the architectural narrative essay.
  - Curated dual-plate and full-bleed gallery sequence (`RevealFrame`) + linked Material Pairings strip.
  - Bold Next Monograph transition banner at the base before the footer.

### 10.5 Contact (`/contact`): Commission Intake
- **Layout:** Asymmetric `5 / 7` architectural split on sunlit canvas (`--v-canvas`).
  - *Left Column (`5 cols`):* Calm invitation headline (`<h1>`), direct studio email/telephone (`tabular-nums`), international studio hours, and private consultation note.
  - *Right Column (`7 cols`):* Raised architectural intake surface (`--v-surface`) housing the Commission Inquiry Form with generous field spacing and unified `Begin a Commission` submit control.
- **Mobile Adaptation:** Stacks cleanly with form immediately accessible below concise contact headline, keeping studio directory below the form so prospective clients reach the intake fields without scrolling past three addresses.
