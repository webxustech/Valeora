# VALEORA Luxury Interior Architecture Template

A multi-page luxury interior architecture frontend template built with **Vite 6, React 19, TypeScript, Tailwind CSS v4, and React Router v7**.

## Quick Start

```bash
npm install
npm run dev
```

Production build & local preview:

```bash
npm run typecheck
npm run build
npm run preview
```

## Key Features
- **565-Frame Progressive Canvas Scrollytelling Hero:** Reads directly from untouched `.webp` frames in `public/sequence_frames/` using a 3-tier priority loader, bounded `ImageBitmap` LRU cache, and mobile stride-2 optimization.
- **Room-Synced Editorial Beats & Spatial Elevation Rail:** Four architectural chapters (`Sky Pavilion`, `Water Court`, `Grand Salon`, `Dining Gallery`) with clickable SVG elevation navigation.
- **Site-Wide Ambient Light Regrade:** Toggle seamlessly between `Morning`, `Golden Hour`, and `Nocturne` across the entire site.
- **Tactile Material Atelier:** Interactive 5-material finish specification inspector reacting to the active light mode.
- **Multi-Page Editorial Architecture:** `Home`, `About`, `Services`, `Projects`, `Projects/:slug`, `Contact`, and `404`.

## Rebranding & Customization
1. **Brand Copy, Studios, Projects, Services & Materials:** Edit the typed modules in `src/data/` (`site.ts`, `heroBeats.ts`, `materials.ts`, `projects.ts`, `services.ts`).
2. **Color Tokens, Light Modes & Typography:** Edit `src/styles/tokens.css`.
3. **Contact Form Backend Integration:** Replace the body of `submitCommissionInquiry()` in `src/services/commission.ts` to connect Formspree, Web3Forms, Resend, HubSpot, or a custom API endpoint. Never embed private API keys in `VITE_*` client environment variables.

## Deployment Notes
- Configure SPA history fallback to `index.html` on Vercel, Netlify, Cloudflare Pages, or Apache/MAMP.
- Serve `/sequence_frames/*` and `/assets/*` with long-lived `Cache-Control: public, max-age=31536000, immutable` headers.
- Recommended headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a `Content-Security-Policy` locked to `'self'` (allowing `img-src 'self' blob: data:`).
