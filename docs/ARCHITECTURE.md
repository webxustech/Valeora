# VALEORA: Software Architecture Specification (ARCHITECTURE.md)

| Field | Specification |
| :--- | :--- |
| **System Name** | VALEORA Frontend Template Architecture |
| **Sources of Truth** | `docs/PRD.md` (Version 1.0 MVP) and `docs/DESIGN.md` |
| **Deployment Model** | Zero-backend static Single Page Application (CDN, Vercel, Netlify, Cloudflare Pages, Apache/MAMP) |
| **Architectural Philosophy** | Minimal dependency footprint, strict separation of data vs. UI vs. motion engine, GPU-composited animations, and memory-safe frame streaming |
| **Document Status** | Authoritative Technical Blueprint |

---

## 1. Tech Stack with Reasoning

VALEORA intentionally selects the leanest, most reliable modern frontend stack that delivers 60fps scrollytelling and effortless template buyer customization without framework bloat.

### 1.1 Approved Core Dependencies

| Layer | Choice | Reasoning |
| :--- | :--- | :--- |
| **Build Tool** | Vite 6 | Instant HMR, native ES modules, deterministic asset hashing, and direct passthrough serving of `public/sequence_frames/` without bundling 142 MB of `.webp` frames into JS chunks. |
| **UI Runtime** | React 19 | Modern concurrent UI primitives, lightweight Context API for global atmosphere state, and clean component composition without external store libraries. |
| **Language** | TypeScript 5 (Strict Mode) | Compile-time contracts for `src/data/` buyer customization modules, route parameters, and frame-streaming state invariants. |
| **Styling Engine** | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`src/styles/tokens.css`) | CSS-first `@theme` configuration eliminates legacy JS config overhead. Pairing Tailwind layout utilities with semantic CSS custom properties enables instant global Ambient Light Regrade (`Morning`, `Golden Hour`, `Nocturne`) via a single root attribute. |
| **Routing** | `react-router-dom` v7 | Declarative client-side routing across `/`, `/about`, `/services`, `/projects`, `/projects/:slug`, `/contact`, and `*` (`404`), with trivial toggling between clean-URL `BrowserRouter` and zero-config `HashRouter`. |
| **Iconography** | `lucide-react` | Tree-shakable, crisp thin-stroke architectural icons (`ArrowUpRight`, `Menu`, `X`, `Sun`, `Sunset`, `Moon`, `Check`, `AlertCircle`) keeping icon bundle weight minimal. |
| **Typography** | `@fontsource/cormorant-garamond` + `@fontsource/manrope` | Self-hosted WOFF2 font subsets bundled directly in the build so typography never flashes, fails offline, or incurs external Google Fonts latency. |
| **Scroll & Motion Engine** | Native Browser APIs (`requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`, CSS Transitions, `clip-path`, WAAPI) | Eliminates 40+ KB of third-party animation JS and enforces `emil-design-eng` off-main-thread GPU animation rules (`transform`, `opacity`, `clip-path`), preventing dropped frames while decoding 2560 x 1440 frames. |

### 1.2 Deliberately Excluded Dependencies (Anti-Over-Engineering)

| Excluded Category | Reason for Exclusion in MVP |
| :--- | :--- |
| **Redux / Zustand / Jotai** | Only one piece of shared global UI state exists (`lightMode`). React 19 Context handles it in under 40 lines with zero boilerplate. |
| **Framer Motion / GSAP / Lenis** | Heavy scroll-jacking libraries fight native browser momentum and duplicate work handled more reliably by CSS transitions (`emil-design-eng`) and a dedicated 150-line canvas rAF loop. |
| **Three.js / WebGL** | The 565 pre-rendered 2560 x 1440 `.webp` frames already provide photorealistic architectural lighting; a WebGL context would increase GPU memory pressure and mobile battery drain unnecessarily. |
| **Backend Server / Headless CMS / Database** | VALEORA is a sellable static frontend template. Typed `src/data/` files offer zero-setup customization while clean adapter seams allow optional backend wiring later. |

---

## 2. Frontend Architecture

The frontend is structured into six strictly decoupled layers so visual styling, scroll mechanics, and buyer-editable content never entangle.

### 2.1 Layer 1: Application Shell & Routing (`App.tsx`, `SiteLayout`, `ErrorBoundary`)
- **Root Guard:** A React `ErrorBoundary` wraps `LightModeProvider` and the Router at the top of the tree.
- **Route Splitting:** `HomePage` loads eagerly so the 565-frame Hero paints immediately on entry. Secondary routes (`AboutPage`, `ServicesPage`, `ProjectsPage`, `ProjectDetailPage`, `ContactPage`, `NotFoundPage`) load via `React.lazy` and `Suspense` with a calm height-preserving tonal canvas fallback.
- **Scroll Restoration:** Route transitions scroll cleanly to `0, 0` (or smoothly to a target hash if present) and automatically close `MobileDrawer` if open.
- **Document Metadata:** Each page updates `document.title` cleanly on mount (e.g., `VALEORA | Projects Monograph`).

### 2.2 Layer 2: Design Token & Global Atmosphere (`src/styles/tokens.css`, `LightModeContext.tsx`)
- **Token Architecture:** Defines `--v-canvas`, `--v-surface`, `--v-ink`, `--v-ink-soft`, `--v-accent`, `--v-accent-ink`, `--v-hairline`, `--v-edge-light`, 4px spacing tokens, typography ramp variables, and custom easing curves (`--ease-out`, `--ease-in-out`, `--ease-drawer`).
- **Explicit Ground Inversion Classes:** Utility classes (`.ground-light`, `.ground-dark`) explicitly restate both semantic color variables and computed `color: var(--v-ink)` on section boundaries to prevent CSS `color` inheritance bugs.
- **Ambient Light Regrade:** `LightModeContext` manages `"morning" | "golden" | "nocturne"` state, updates `document.documentElement.dataset.lightMode`, and persists to `localStorage` (`valeora:light-mode`) wrapped in safe `try/catch` guards.
- **Subtree Recalculation Rule:** Scroll handlers never mutate root or container CSS custom properties per frame; scroll-driven transforms write directly to element `style.transform` or `<canvas>` pixels.

### 2.3 Layer 3: 565-Frame Progressive Canvas Streaming Engine (`useFrameSequence.ts` + `ScrollytellingHero.tsx`)
Engineered specifically to stream 565 untouched `2560 x 1440` `.webp` files (`142 MB` total) smoothly across desktop and mobile without stalling first paint or exhausting GPU RAM:

| Subsystem | Design Specification |
| :--- | :--- |
| **Asset Path Resolution** | Resolves `${import.meta.env.BASE_URL}sequence_frames/frame_${paddedIndex}.webp` (`0001` through `0565`), guaranteeing compatibility at root `/` or nested base paths while reading the original `.webp` files byte-for-byte untouched. |
| **Device Capability & Stride** | Evaluates `window.innerWidth < 768` or low `navigator.deviceMemory <= 4`. Desktop loads full `stride = 1` (565 frames). Narrow/constrained mobile devices use `stride = 2` (283 odd frames sampled from the same untouched originals), halving network transfer and decode memory. |
| **3-Tier Priority Scheduler** | Concurrency-capped queue (max 6 concurrent fetches): **Tier 0** loads `frame_0001.webp` first for instant paint, followed by 15 evenly spaced anchor keyframes (`~every 38 frames`); **Tier 1** streams opening frames `0002` to `0048`; **Tier 2** dynamically prioritizes `targetFrame +/- 30` as scroll position moves. |
| **Bounded LRU `ImageBitmap` Cache** | Decodes fetched blobs off the main thread via `createImageBitmap(blob)` (with automatic `HTMLImageElement` fallback if unsupported). Enforces a strict capacity cap (160 bitmaps desktop, 80 mobile). On LRU eviction and component unmount, explicitly calls `bitmap.close()` to release GPU texture memory immediately. |
| **Ref-Driven rAF Playhead** | Passive `scroll` listener updates a mutable `targetProgressRef` without calling React `setState`. A `requestAnimationFrame` loop lerps `currentFrame` toward `targetFrame` (`lerp = 0.14`, deadband `0.02`), draws cover-fitted pixels onto a DPR-capped (`<= 2`) `<canvas>`, and updates React state only when the discrete active room index (`0` to `3`) changes (at most 4 state updates across the entire hero). |
| **Nearest-Frame Fallback** | If rapid wheel scrubbing lands on an uncached frame, draws the nearest decoded frame in cache so the canvas never flashes blank. |
| **Reduced Motion Bypass** | When `prefers-reduced-motion: reduce` is active, disables scroll listeners and rAF playhead entirely; fetches only the 4 room anchor frames (`0001`, `0200`, `0380`, `0520`) for the accessible static room switcher. |

### 2.4 Layer 4: Scroll & Micro-Interaction Primitives (`src/hooks/`, `src/components/motion/`)
- **`useInViewReveal`:** Attaches a single-shot `IntersectionObserver` (`rootMargin: "0px 0px -10% 0px"`, threshold `0.05`). Unobserves immediately on first intersection so elements never re-hide on upward scroll.
- **`useReducedMotion`:** Subscribes to `window.matchMedia("(prefers-reduced-motion: reduce)")` cleanly with unmount cleanup.
- **`MonographPanRail`:** Uses `ResizeObserver` to measure `rail.scrollWidth - window.innerWidth` dynamically. On desktop fine-pointer/full-motion, maps vertical scroll progress within the pinned section to `translate3d(-offsetPx, 0, 0)` directly on the rail ref via rAF. On mobile or reduced motion, falls back cleanly to CSS `overflow-x: auto` with `scroll-snap-type: x proximity`.
- **`ClipPathTabs`:** Uses `ResizeObserver` to measure the active tab button bounding box relative to its container and updates `clip-path: inset(0 right% 0 left%)` on the duplicate high-contrast overlay layer.
- **`usePointerTilt` & `useMagneticPull`:** Activated solely when `matchMedia("(hover: hover) and (pointer: fine)")` matches and reduced motion is off. Applied to dedicated inner interactive wrappers so pointer transforms never collide with scroll reveal transforms.

### 2.5 Layer 5: Domain & UI Components
- **UI Primitives (`src/components/ui/`):** Stateless or narrowly scoped building blocks (`Button`, `DirectionalScrim`, `ClipPathTabs`, `ArchitecturalImage`, `ErrorBoundary`).
- **Domain Sections (`src/components/hero/`, `atelier/`, `gallery/`):** Compose primitives and data contracts (`ScrollytellingHero`, `SpatialElevationRail`, `LightModeSwitch`, `MaterialPaletteAtelier`, `MonographPanRail`, `DisciplinesIndex`).

### 2.6 Layer 6: Template Data & Form Adapter (`src/data/`, `src/services/`)
- All editorial copy, room beats, materials, project monographs, disciplines, and studio metadata reside exclusively in typed `src/data/` modules.
- Contact submission logic lives in `src/services/commission.ts` behind a clean async `submitCommissionInquiry` interface.

---

## 3. Data Flow

VALEORA enforces predictable, unidirectional data flow with zero cyclic dependencies:

| State / Data Type | Owner | Propagation Mechanism | Update Frequency |
| :--- | :--- | :--- | :--- |
| **Template Editorial Content** (`projects`, `materials`, `services`, `heroBeats`, `site`) | `src/data/*.ts` | Direct ES module import into Page components, passed down max 2 component levels via typed props | Static (build-time) |
| **Global Ambient Light Mode** (`morning`, `golden`, `nocturne`) | `LightModeContext` | Context provider writes `data-light-mode` attribute on `<html>` + updates `localStorage`; CSS cascade regrades entire UI instantaneously | Rare (explicit user click) |
| **Hero Scrub Progress & Frame Index** (`0.00` to `1.00`, frames `1` to `565`) | `ScrollytellingHero` refs + `useFrameSequence` | Scroll updates mutable ref -> rAF loop lerps frame -> Canvas draws bitmap + Elevation Rail SVG progress line updates directly via DOM ref; React `activeBeatIndex` updates only across 4 room thresholds | 60fps off React cycle; <= 4 React renders per full scroll |
| **Hero Streaming Readiness** (Tier 0/1/2 progress ratio) | `useFrameSequence` | Throttled progress callback updates subtle hairline width inside `SpatialElevationRail` | Throttled (~5Hz max during download) |
| **Material Atelier Selection** (`activeMaterialId`) | `MaterialPaletteAtelier` | Local `useState` switches active material spec, triggers `blur(2px)` + `clip-path` image swap, updates `aria-live` region | User click |
| **Projects Category Filter** (`activeCategory`) | `ProjectsPage` | Synced with URL search parameter (`?category=`) so filtered views remain bookmarkable and shareable | User tab click |
| **Mobile Navigation Drawer** (`isOpen`) | `SiteHeader` | Local `useState` toggles `MobileDrawer`, locks body scroll while open, manages `Escape` key and return-focus ref | User tap / route change |
| **Commission Inquiry Form** (`idle`, `submitting`, `submitted`, `error`) | `ContactPage` | Controlled inputs + field-level blur/submit validation -> `submitCommissionInquiry()` async adapter -> confirmation or non-destructive error state | User input & submit |

---

## 4. Folder Structure

All project files under `/Applications/MAMP/htdocs/Valeora/` follow a clear, modular convention:

- **Root Configuration**
  - `index.html`: Minimal HTML shell, metadata, and mount root.
  - `package.json`: Lean dependencies (`react`, `react-dom`, `react-router-dom`, `lucide-react`, `@fontsource/cormorant-garamond`, `@fontsource/manrope`) and dev tooling (`vite`, `typescript`, `tailwindcss`, `@tailwindcss/vite`).
  - `vite.config.ts`: React + Tailwind v4 Vite plugin setup.
  - `tsconfig.json` & `tsconfig.app.json`: Strict TypeScript configuration.
- **`docs/` (Specifications)**
  - `docs/PRD.md`: Product requirements and acceptance criteria.
  - `docs/DESIGN.md`: Visual design system, tokens, and UX specifications.
  - `docs/ARCHITECTURE.md`: Software architecture blueprint.
- **`public/` (Static & Untouched Media Assets)**
  - `public/sequence_frames/`: Exact untouched `frame_0001.webp` through `frame_0565.webp` (relocated intact from root `/sequence_frames`).
  - `public/images/`: Eight curated local `.webp` architectural and macro material plates (`project-villa-solis.webp`, `project-palazzo-brera.webp`, `project-kyoto-pavilion.webp`, `project-hotel-verona.webp`, `studio-atelier.webp`, `material-travertine.webp`, `material-teak.webp`, `material-oxblood.webp`).
  - `public/valeora-logo.svg`: Standalone vector lockup.
  - `public/favicon.svg`: Archway + V-keystone monogram icon.
- **`src/` (Application Source)**
  - `src/main.tsx`: App entry point importing `@fontsource` faces, `tokens.css`, `index.css`, and mounting `App`.
  - `src/App.tsx`: `ErrorBoundary`, `LightModeProvider`, Router configuration, lazy route definitions, and `SiteLayout`.
  - `src/index.css`: Tailwind v4 `@import "tailwindcss"`, `@theme` font mappings, base typography/measure rules, and utility animation helpers.
  - `src/styles/tokens.css`: All semantic palette variables, 3 Ambient Light Mode palettes, 4px spacing scale, easing curves, browser selection/scrollbar styling, and `.v-grain`.
  - `src/context/LightModeContext.tsx`: Global ambient theme state provider and hook (`useLightMode`).
  - `src/types/content.ts`: All domain TypeScript interfaces (`SiteConfig`, `HeroRoomBeat`, `MaterialSpecimen`, `ProjectMonograph`, `ServiceDiscipline`, `CommissionPhase`, `CommissionInquiry`).
  - `src/data/`
    - `src/data/site.ts`: Brand metadata, navigation links, unified CTA label, studio coordinates, colophon.
    - `src/data/heroBeats.ts`: 4 room-synced hero beat definitions mapped to exact frame numbers and scroll ranges.
    - `src/data/materials.ts`: 5 tactile material specimens with provenance, sheen, pairings, and 3-mode swatches.
    - `src/data/projects.ts`: Architectural portfolio monographs and helper lookup by slug/category.
    - `src/data/services.ts`: 4 editorial architectural disciplines and 4-phase commission process data.
  - `src/services/`
    - `src/services/commission.ts`: Client-side input validation + isolated `submitCommissionInquiry` integration seam.
  - `src/hooks/`
    - `src/hooks/useFrameSequence.ts`: 3-tier progressive loader, stride policy, bounded LRU `ImageBitmap` cache, and nearest-frame resolver.
    - `src/hooks/useReducedMotion.ts`: Reactive reduced-motion preference hook.
    - `src/hooks/useInViewReveal.ts`: Once-only intersection reveal hook (`-10%` bottom margin).
    - `src/hooks/usePointerTilt.ts`: Fine-pointer 3D tilt hook (`6deg` cap).
    - `src/hooks/useMagneticPull.ts`: Fine-pointer subtle magnetic CTA pull hook.
  - `src/components/`
    - `src/components/brand/ValeoraLogo.tsx`: Custom inline SVG brand component (`full`, `mark`, `wordmark` variants).
    - `src/components/ui/`: `Button.tsx`, `DirectionalScrim.tsx`, `ClipPathTabs.tsx`, `ArchitecturalImage.tsx`, `ErrorBoundary.tsx`.
    - `src/components/motion/`: `RevealText.tsx`, `RevealFrame.tsx`, `PageTransition.tsx`.
    - `src/components/layout/`: `SiteLayout.tsx`, `SiteHeader.tsx`, `MobileDrawer.tsx`, `SiteFooter.tsx`.
    - `src/components/hero/`: `ScrollytellingHero.tsx`, `SpatialElevationRail.tsx`.
    - `src/components/atelier/`: `LightModeSwitch.tsx`, `MaterialPaletteAtelier.tsx`.
    - `src/components/gallery/`: `MonographPanRail.tsx`, `MonographCard.tsx`, `DisciplinesIndex.tsx`.
  - `src/pages/`: `HomePage.tsx`, `AboutPage.tsx`, `ServicesPage.tsx`, `ProjectsPage.tsx`, `ProjectDetailPage.tsx`, `ContactPage.tsx`, `NotFoundPage.tsx`.

---

## 5. Error Handling & Resilience Strategy

| Failure Scenario | Architectural Handling | User Experience Outcome |
| :--- | :--- | :--- |
| **Uncaught Component Render Error** | Top-level React `ErrorBoundary` catches runtime exceptions and resets cleanly on navigation or reload. | Displays a calm VALEORA fallback plate with a reload button instead of a blank screen. |
| **Lazy Route Chunk Load Failure** | Route wrapper catches dynamic import rejection (e.g., offline transition or stale deployment hash). | Prompts visitor to refresh the page cleanly without losing browser chrome. |
| **Individual Frame Fetch/Decode Failure** | `useFrameSequence` catches network/decode errors per frame, logs in development mode only, marks index failed (no infinite retry storm), and falls back to nearest decoded frame. | Seamless visual continuity across the 565-frame hero even on flaky connections. |
| **Canvas 2D Context Unavailable** | Checks `canvas.getContext("2d")` safely; if null, renders static `<img>` fallback pointing to `frame_0001.webp`. | Hero photography and editorial copy remain visible in locked-down browsers. |
| **Editorial Image Load Error** | `ArchitecturalImage` handles `onError` cleanly inside aspect-ratio-locked containers. | Renders a clean tonal `--v-surface` architectural frame with zero layout shift and zero broken image icons. |
| **`localStorage` / MatchMedia Restricted** | All `localStorage` calls wrapped in `try/catch`; `IntersectionObserver`, `ResizeObserver`, and `createImageBitmap` feature-detected before use. | Full functionality in Safari Private Browsing, strict enterprise frames, and older engines. |
| **Unknown Project Slug or URL** | `ProjectDetailPage` validates `slug` against `projects` dataset; unmatched slugs render `NotFoundPage`. | Calm editorial `404` page with links back to `Projects` and `Home`. |
| **Form Validation or Adapter Rejection** | Pure validation checks fields prior to async dispatch; rejected `submitCommissionInquiry` promise transitions form to `error` status while preserving all entered field values. | Clear inline guidance and retry capability with zero lost user input. |

---

## 6. Security Boundaries & Hardening

Even as a static frontend template with no backend or authentication, VALEORA maintains strict client-side security hygiene:

| Security Domain | Boundary & Implementation Rule |
| :--- | :--- |
| **Zero Secrets & Zero Backend Surface** | No API keys, tokens, or database credentials exist in the codebase. Future buyer integrations must use public form endpoints or buyer-managed serverless proxies; private secrets must never be placed in `VITE_*` client environment variables. |
| **XSS & HTML Injection Prevention** | Rely strictly on React JSX text escaping. Prohibit `dangerouslySetInnerHTML`, `eval`, `new Function`, and dynamic script injection everywhere. Validate any configurable hrefs in `src/data/site.ts` against an allowlist (`https:`, `mailto:`, `tel:`, or local `/` paths; block `javascript:` URIs). |
| **Form Input Hygiene & Anti-Spam Readiness** | Enforce client-side type constraints, strict max character lengths (`name <= 120`, `email <= 254`, `location <= 120`, `brief <= 2000`), and include an invisible honeypot field (`companyWebsite`) in the inquiry payload seam for buyers connecting Formspree, Web3Forms, or custom endpoints without degrading UX with CAPTCHAs. |
| **Privacy & Client Storage Boundary** | Zero tracking cookies, zero analytics scripts, zero external font/CDN beacons, and zero PII written to `localStorage` or `sessionStorage` (stores only the non-sensitive `valeora:light-mode` preference). |
| **Recommended Static Hosting Headers** | Document recommended production headers for buyers deploying to Vercel, Netlify, Cloudflare Pages, or Apache/MAMP: `Content-Security-Policy` restricting scripts/styles to `'self'` (allowing `img-src 'self' blob: data:`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` disabling unused camera/mic/geolocation APIs, and long-lived immutable cache headers on `/sequence_frames/*` and Vite `/assets/*`. |
| **Supply-Chain Minimalism** | Keep production npm dependencies strictly to the 6 approved packages with a pinned lockfile and clean `npm audit` verification. |

---

## 7. MVP Requirements vs. Future Scalability Separation

VALEORA ships a complete, lean v1.0 frontend template while preserving clean architectural seams for buyers who scale into full CMS or server-backed deployments later:

| Capability | MVP Scope (v1.0 Build) | Future Scalability Extension Seam (Post-MVP) |
| :--- | :--- | :--- |
| **Content Management** | Typed TypeScript modules in `src/data/*.ts` edited directly by the template buyer. | Swap `src/data/` imports for a loader fetching from Sanity, Contentful, or Payload CMS, mapped onto the exact existing interfaces in `src/types/content.ts`. |
| **Commission Form Delivery** | Validated client-side submission returning a clean confirmation state via `src/services/commission.ts`. | Replace the body of `submitCommissionInquiry()` to `fetch` a buyer's Formspree, Resend serverless route, or HubSpot CRM webhook with zero UI changes. |
| **Routing & Organic SEO** | Client-side React Router SPA (`BrowserRouter` default, with documented Apache/Vercel/Netlify SPA rewrite rules and `HashRouter` fallback option). | Pre-render static HTML per route (`vite-ssg` or framework migration) if heavy editorial blogging or multi-hundred-project SEO indexing is added later. |
| **565-Frame Media Hosting** | Serves untouched originals directly from `public/sequence_frames/` on the same origin. | Introduce an optional `VITE_SEQUENCE_BASE_URL` prefix inside `useFrameSequence.ts` to offload 142 MB of sequence frames to Cloudflare R2 / S3 / CDN edge storage. |
| **Internationalization (i18n)** | Single-language English editorial copy. | Partition `src/data/` by locale key (`en`, `it`, `fr`) driven by a lightweight route prefix or context selector. |
