import { useEffect } from 'react';
import { closingPlate, editorialManifesto, siteConfig } from '../data/site';
import { useMagneticPull } from '../hooks/useMagneticPull';
import { ScrollytellingHero } from '../components/hero/ScrollytellingHero';
import { MaterialPaletteAtelier } from '../components/atelier/MaterialPaletteAtelier';
import { MonographPanRail } from '../components/gallery/MonographPanRail';
import { DisciplinesIndex } from '../components/gallery/DisciplinesIndex';
import { RevealText } from '../components/motion/RevealText';
import { RevealFrame } from '../components/motion/RevealFrame';
import { DirectionalScrim } from '../components/ui/DirectionalScrim';
import { Button } from '../components/ui/Button';

export default function HomePage() {
  const magnetRef = useMagneticPull<HTMLDivElement>(0.22);

  useEffect(() => {
    document.title = 'VALEORA | Luxury Interior Architecture';
  }, []);

  return (
    <>
      {/* Act 1: 565-Frame Architectural Scrollytelling Walkthrough */}
      <ScrollytellingHero />

      {/* Act 2: Editorial Manifesto (Quiet Clarity before Peak) */}
      <section aria-labelledby="manifesto-heading" className="ground-light v-section-post-pin">
        <div className="v-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="v-label mb-4 text-[var(--v-accent)]">{editorialManifesto.eyebrow}</p>
              <RevealText
                as="h2"
                lines={['Rooms shaped by proportion,', 'stone, and the passage', 'of daylight.']}
                className="v-display-lg"
              />
              <div className="mt-7 space-y-5">
                {editorialManifesto.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="v-body text-[var(--v-ink-soft)]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8">
                <Button to="/about" variant="inline">
                  Inside the Atelier
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <RevealFrame
                src={editorialManifesto.image}
                alt={editorialManifesto.imageAlt}
                caption={editorialManifesto.caption}
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Act 3: ENGINEERED PEAK: Tactile Material Atelier & Site-Wide Ambient Light Regrade */}
      <MaterialPaletteAtelier />

      {/* Act 4: Curated Monograph Works (Lateral Pan Rail) */}
      <MonographPanRail />

      {/* Act 5: Disciplines Split Index */}
      <DisciplinesIndex />

      {/* Act 6: Resolving Architectural Close (Settled Plate + Magnetic CTA) */}
      <section
        aria-labelledby="closing-heading"
        className="ground-dark relative min-h-[76svh] w-full overflow-hidden flex items-center"
      >
        <img
          src={closingPlate.image}
          alt={closingPlate.imageAlt}
          loading="lazy"
          decoding="async"
          className="v-photo-grade absolute inset-0 h-full w-full object-cover"
        />
        <DirectionalScrim variant="column-left" className="hidden md:block" />
        <DirectionalScrim variant="band-bottom" className="md:hidden" />

        <div className="v-container relative z-20 py-24 lg:py-32">
          <div className="max-w-xl">
            <h2 id="closing-heading" className="v-display-lg text-[#FAF3EE]">
              {closingPlate.headline}
            </h2>
            <p className="v-editorial-lead mt-5 text-[#F4D6C6]">{closingPlate.subline}</p>
            <div ref={magnetRef} className="mt-9 inline-block will-change-transform">
              <Button to={siteConfig.primaryCtaTo}>{siteConfig.primaryCtaLabel}</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
