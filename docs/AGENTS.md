# VALEORA: Coding Agent Rules & Engineering Guardrails (AGENTS.md)

| Field | Specification |
| :--- | :--- |
| **Document Role** | Mandatory Operational Rulebook for AI Coding Agents |
| **Source-of-Truth Hierarchy** | 1. `docs/PRD.md` -> 2. `docs/DESIGN.md` -> 3. `docs/ARCHITECTURE.md` -> 4. `docs/AGENTS.md` |
| **Target Codebase** | VALEORA Luxury Interior Design Frontend Template (Vite, React 19, TypeScript, Tailwind CSS v4) |
| **Status** | Active Enforcement Standard |

---

## 0. Non-Negotiable Pre-Flight Mandates

Every coding agent working in this repository must obey these five baseline rules on every turn:

1. **Inspect Before Editing:** Always read target files, related hooks/components, and the governing sections of `docs/PRD.md`, `docs/DESIGN.md`, and `docs/ARCHITECTURE.md` before writing or modifying code. Never guess symbol names, file paths, or token values from memory.
2. **Respect Scope & Avoid Unrelated Changes:** Modify only the files directly required by the current task. Never reformat untouched files, refactor unrelated modules speculatively, or add out-of-scope features excluded in `docs/PRD.md` §10.2.
3. **Preserve the 565 Sequence Frames Untouched:** Never re-encode, compress, resize, crop, or rename any of the 565 `.webp` files (`frame_0001.webp` through `frame_0565.webp`). During initial project setup, relocate the folder intact into `public/sequence_frames/` and verify file count (`565`) and byte integrity.
4. **Never Expose Secrets:** Never commit API keys, tokens, credentials, or private webhook secrets. Never place private secrets inside `VITE_*` environment variables, which are bundled publicly into browser JS.
5. **Escalate Ambiguities Early:** If a requirement conflicts across documents or depends on an unconfirmed owner decision (such as `docs/PRD.md` §12), pause and confirm with the user rather than inventing behavior.

---

## 1. Code Quality and Naming Conventions

### 1.1 Engineering Discipline
- Write small, single-purpose functions, hooks, and components with shallow nesting and early returns.
- Extract shared logic rather than duplicating blocks across pages or variants.
- Leave zero unused imports, unused variables, dead code, commented-out blocks, or stray `console.log` statements.
- Keep inline comments focused strictly on *why* a non-obvious constraint exists (for example, `ImageBitmap.close()` GPU eviction, DPR capping, or sibling scrim contrast protection), never narrating *what* clear code already states.

### 1.2 Naming Standards

| Artifact | Convention | Example |
| :--- | :--- | :--- |
| **React Components & Pages** | `PascalCase.tsx` matching default/named export | `ScrollytellingHero.tsx`, `HomePage.tsx` |
| **Custom Hooks** | `camelCase.ts` prefixed with `use` | `useFrameSequence.ts`, `useInViewReveal.ts` |
| **Data Modules & Services** | `camelCase.ts` | `heroBeats.ts`, `commission.ts` |
| **Domain Interfaces & Unions** | `PascalCase` centralized in `src/types/content.ts` | `ProjectMonograph`, `LightMode` |
| **Semantic CSS Variables** | `--v-*` for tokens; `--ease-*` for timing curves | `--v-canvas`, `--v-ink`, `--ease-out` |
| **Ground Utility Classes** | Explicit semantic surface modifiers | `.ground-light`, `.ground-dark`, `.v-grain` |
| **Curated Local Stills** | Lowercase `kebab-case.webp` in `public/images/` | `project-villa-solis.webp`, `material-teak.webp` |
| **Sequence Frames** | Original untouched names in `public/sequence_frames/` | `frame_0001.webp` through `frame_0565.webp` |
| **Booleans (Props & State)** | `is*`, `has*`, `should*` prefixes | `isOpen`, `shouldReduceMotion` |
| **Event Handlers** | `on*` on component props; `handle*` internally | `onSelectRoom`, `handleSubmit` |

### 1.3 Craft, Motion & Visual Quality Rules (`scroll-craft` + `emil-design-eng`)
- **GPU-Only Animation:** Animate strictly `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`, and never write `transition: all`.
- **Easing & Duration:** Use custom curves (`--ease-out`, `--ease-in-out`, `--ease-drawer`). Never use `ease-in` on UI transitions. Keep UI state transitions under `300ms` (`140ms` press, `160ms` hover, `260ms` segmented mask).
- **Tactile Press & Entrances:** Apply `transform: scale(0.97)` on `:active` for interactive buttons/links. Enter scaled elements from `scale(0.95)` + `opacity: 0`; never animate from `scale(0)`.
- **No Scroll-Loop Style Thrash:** Never update CSS custom properties on root or parent containers inside scroll or `requestAnimationFrame` handlers; write `transform` directly to element refs or draw to `<canvas>`.
- **Pointer & Reduced-Motion Gating:** Gate all hover/tilt/magnetic effects behind `@media (hover: hover) and (pointer: fine)` and disable positional motion under `prefers-reduced-motion: reduce`.
- **Ground Inversion Contrast:** Every section inverting ground polarity must explicitly restate both its semantic CSS tokens and `color: var(--v-ink)` directly on that subtree container.
- **Editorial Copy Hard Rules:** Zero em dashes anywhere in visible UI copy (use periods, commas, colons, or parentheses). Zero `"scroll to explore"` cues or animated mouse icons. Zero sequential counters (`01 / 06`). Zero invented percentages or fake stat counters. Use **`Begin a Commission`** consistently as the primary CTA label site-wide.

---

## 2. Project and Folder Structure Rules

Follow the exact directory layout defined in `docs/ARCHITECTURE.md` §4 without inventing parallel utility folders (`utils/`, `helpers/`, `common/`, `lib/`):

| Directory | Strict Responsibility | Prohibited Contents |
| :--- | :--- | :--- |
| `docs/` | Source-of-truth specifications (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `AGENTS.md`). | Application source files or temporary scratch notes. |
| `public/sequence_frames/` | Untouched `frame_0001.webp` through `frame_0565.webp`. | Edited frames, thumbnails, or manifest scripts. |
| `public/images/` | 8 cohesive curated architectural and macro material `.webp` plates. | Unoptimized multi-megabyte raw PNGs or hotlinked external URLs. |
| `src/styles/` | `tokens.css` (all color roles, 3 Light Modes, 4px spacing, typography vars, easings, `.v-grain`). | Component-specific layout rules. |
| `src/context/` | `LightModeContext.tsx` (the single shared global atmosphere provider). | Unrelated UI state or form state. |
| `src/types/` | `content.ts` holding all shared domain interfaces and union types. | Runtime logic or mock data values. |
| `src/data/` | Buyer-editable typed modules (`site.ts`, `heroBeats.ts`, `materials.ts`, `projects.ts`, `services.ts`). | JSX markup or React hooks. |
| `src/services/` | `commission.ts` (inquiry validation + replaceable async submission adapter). | Hardcoded secrets or UI rendering code. |
| `src/hooks/` | Reusable browser/motion hooks (`useFrameSequence`, `useReducedMotion`, `useInViewReveal`, `usePointerTilt`, `useMagneticPull`). | Business copy or hardcoded routes. |
| `src/components/` | Grouped strictly into `brand/`, `ui/`, `motion/`, `layout/`, `hero/`, `atelier/`, `gallery/`. | Hardcoded studio text or duplicated page layouts. |
| `src/pages/` | Route views (`HomePage`, `AboutPage`, `ServicesPage`, `ProjectsPage`, `ProjectDetailPage`, `ContactPage`, `NotFoundPage`). | Low-level canvas decoding or raw `IntersectionObserver` boilerplate. |

---

## 3. Component Reuse and Pattern Discipline

1. **Reuse Existing Primitives First:** Before creating any new component, inspect `src/components/ui/`, `src/components/motion/`, and `src/hooks/`:
   - All buttons and architectural CTA links must use `Button.tsx`.
   - All text-over-media contrast overlays must use `DirectionalScrim.tsx` as a sibling element behind copy (never a child `::before` on the copy node).
   - All masked line reveals and `clip-path` image wipes must use `RevealText.tsx` and `RevealFrame.tsx`.
   - All editorial `<img>` plates must use `ArchitecturalImage.tsx` so aspect-ratio reservation (`CLS = 0`) and graceful `--v-surface` error fallbacks apply uniformly.
   - Both `LightModeSwitch` and `ProjectsPage` category filters must share the duplicate-layer `ClipPathTabs.tsx` primitive.
   - Brand lockups and emblems must render through `ValeoraLogo.tsx`.
2. **Extend Rather Than Clone:** When a component needs a slight variation (for example, compact header vs. standard button), add a clean typed variant prop instead of duplicating markup.
3. **Avoid Generic Grid Patterns:** Never build 3-column equal icon-plus-text feature cards, nested cards, or trailing empty grid cells. Follow the asymmetric spreads and hairline indexes specified in `docs/DESIGN.md`.
4. **No Transform Race Conditions:** Never attach a scroll-cue transform and a pointer-magnet transform to the same DOM element; isolate pointer magnetism on a dedicated inner wrapper.

---

## 4. Dependency Management Rules

| Policy | Rule |
| :--- | :--- |
| **Approved Production Packages (6 Max)** | `react`, `react-dom`, `react-router-dom`, `lucide-react`, `@fontsource/cormorant-garamond`, `@fontsource/manrope`. |
| **Approved Build/Type Dev Packages** | `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom` (plus Playwright solely for local verification if needed, never imported in `src/`). |
| **Strict Addition Ban** | Do NOT install Redux, Zustand, Framer Motion, GSAP, Lenis, Three.js, CSS-in-JS libraries, or component libraries (MUI, Chakra, shadcn, Bootstrap) without explicit user approval. |
| **Font & Asset Bundling** | Import `@fontsource/cormorant-garamond` and `@fontsource/manrope` locally in `src/main.tsx`. Never add external Google Fonts CDN `<link>` tags or remote image URLs. |
| **Lockfile & Audit Hygiene** | Keep `package-lock.json` deterministic and verify zero critical vulnerabilities with `npm audit` after installation. |

---

## 5. Type Safety Rules

1. **Strict Compiler Flags:** Keep TypeScript `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, and `noFallthroughCasesInSwitch: true` enabled in `tsconfig.app.json`.
2. **Zero `any` or Suppression Comments:** Never use `any`, `@ts-ignore`, `@ts-expect-error`, or non-null assertions (`!`) to bypass type checks. Narrow unknown values with explicit runtime type guards.
3. **Type-Only Imports:** Import shared interfaces from `src/types/content.ts` using `import type` so types erase cleanly at build time.
4. **Strict Domain Unions:** Represent `LightMode` (`"morning" | "golden" | "nocturne"`), `ProjectCategory`, `HeroBeatAnchor`, and form status (`"idle" | "submitting" | "submitted" | "error"`) as exhaustive string literal unions.
5. **Mandatory Typecheck Gate:** Run `npx tsc --noEmit` after every implementation milestone and ensure exit code `0`.

---

## 6. Error Handling and Memory Hygiene Rules

1. **Application Error Boundary:** Keep a top-level `ErrorBoundary` wrapping the app shell so unexpected runtime exceptions present a calm VALEORA recovery screen instead of a blank viewport.
2. **565-Frame Canvas Streaming Resilience (`useFrameSequence.ts`):**
   - Catch network and decode failures per frame, mark failed indices to prevent retry loops, and draw the nearest valid cached frame.
   - Guard `canvas.getContext("2d")` against `null` and fall back to a static `<img>` of `frame_0001.webp` if unavailable.
   - Cap cache capacity (160 frames desktop, 80 mobile) and **always** call `bitmap.close()` on LRU eviction and effect cleanup to avoid GPU memory leaks.
3. **Browser API Feature Detection:** Wrap every `localStorage` read/write in `try/catch` (Safari Private Browsing safety) and feature-detect `createImageBitmap`, `IntersectionObserver`, and `ResizeObserver` before invoking them.
4. **Image & Routing Safety:** Never expose broken browser image icons (`ArchitecturalImage` handles `onError`); route unknown `/projects/:slug` parameters cleanly to `NotFoundPage`.
5. **XSS & Form Input Hygiene:** Never use `dangerouslySetInnerHTML`, `eval`, or `new Function`. Validate configurable external links in `src/data/site.ts` against an allowlist (`https:`, `mailto:`, `tel:`, or `/`). Preserve all user-entered form values on submission failure so nothing is lost.

---

## 7. Testing and Verification Rules

Every completed implementation or modification must pass all three verification stages before reporting completion:

### 7.1 Static Verification (Run After Every Edit)
- Run `npx tsc --noEmit` and verify zero TypeScript errors.
- Run `npm run build` and verify a clean production bundle with zero unresolved imports or Tailwind CSS v4 warnings.
- Verify `public/sequence_frames/` contains all `565` original `.webp` files untouched (`frame_0001.webp` to `frame_0565.webp`).

### 7.2 Visual, Scroll & Interactive Verification (Headless Browser / Playwright)
Serve the production build (`npm run preview`) and verify rendered pixels and behavior across **Desktop (`1440 x 900`)**, **Mobile (`390 x 844`)**, and **`prefers-reduced-motion: reduce`**:
- **Hero Scrollytelling:** Inspect stops at `0%`, `35%`, `65%`, and `90%` scroll progress. Confirm `frame_0001` paints immediately at `0%`, canvas advances sharply without blank frames, all 4 room-synced editorial beats hold readable contrast over directional sibling scrims, and clicking `SpatialElevationRail` room nodes scrolls smoothly to each room.
- **Signature Peak & Ambient Light Regrade:** Switch across `Morning`, `Golden Hour`, and `Nocturne` and select all 5 materials in `MaterialPaletteAtelier`. Confirm whole-site ground/ink regrading and WCAG AA contrast.
- **Monograph Pan Rail:** Confirm `rail.scrollWidth - window.innerWidth > 0` on Desktop (no dead pinned scroll) and smooth native horizontal scroll on Mobile and Reduced Motion.
- **All Routes & Controls:** Visit `/`, `/about`, `/services`, `/projects`, `/projects/:slug`, `/contact`, and an unmatched `/404` URL. Verify project category filter tabs, `MobileDrawer` open/`Escape`/close focus management, Contact form validation errors + submission confirmation, and keyboard `Tab` focus-visible rings.
- **Runtime Cleanliness:** Confirm zero uncaught page errors or console errors across every route.

### 7.3 Honest Reporting Standard
- Report only command outputs, file paths, symbol names, and visual checks directly observed after the final edit.
- Explicitly disclose that headless Chromium verification does not replicate real physical iOS/Android hardware memory pressure or touch scroll momentum, and recommend manual on-device testing.

---

## 8. Documentation Maintenance Rules

1. **Keep Specifications Current:** Whenever an approved change alters requirements, design tokens, folder paths, or data schemas, update `docs/PRD.md`, `docs/DESIGN.md`, or `docs/ARCHITECTURE.md` within the same change set.
2. **Template Buyer README:** Upon completing the application build, add a clear, concise `README.md` at the project root documenting:
   - Setup and build commands (`npm install`, `npm run dev`, `npm run build`, `npm run preview`).
   - How to rebrand copy, studio info, hero beats, materials, and monographs in `src/data/*.ts` and palette/type tokens in `src/styles/tokens.css`.
   - How to connect `src/services/commission.ts` to Formspree, Web3Forms, Resend, or a custom API endpoint.
   - Recommended static hosting SPA rewrite rules and production HTTP security headers (`docs/ARCHITECTURE.md` §6).

---

## 9. Pre-Completion Agent Checklist

Before presenting finished implementation work to the user, verify every item below:

| Check | Requirement |
| :--- | :--- |
| **1. Specs Followed** | Matches `docs/PRD.md`, `docs/DESIGN.md`, and `docs/ARCHITECTURE.md`. |
| **2. Sequence Intact** | All 565 `.webp` frames exist unmodified in `public/sequence_frames/`. |
| **3. Zero Bloat** | Only approved dependencies installed; no unused files or abstractions. |
| **4. Zero Secrets** | No keys, credentials, or private tokens anywhere in source or config. |
| **5. Type & Build Clean** | `npx tsc --noEmit` and `npm run build` pass cleanly after the final edit. |
| **6. Craft Rules Passed** | Zero `transition: all`, zero `scale(0)`, zero `ease-in` UI, zero em dashes in UI copy, zero scroll nudges or `01 / 06` counters. |
| **7. Contrast & Motion Verified** | Desktop (`1440 x 900`), Mobile (`390 x 844`), Reduced Motion, all 3 Light Modes, and keyboard focus verified visually. |
| **8. Scope Contained** | No unrelated files touched or broken. |
