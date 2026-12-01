import { useEffect } from 'react';
import { siteConfig } from '../data/site';
import { RevealText } from '../components/motion/RevealText';
import { RevealFrame } from '../components/motion/RevealFrame';
import { Button } from '../components/ui/Button';

const MATERIAL_PILLARS = [
  {
    title: 'Stone Provenance',
    body: 'Every travertine block and book-matched marble slab is inspected directly at quarry level in Lazio and Carrara before cutting begins.',
  },
  {
    title: 'Timber Joinery',
    body: 'Fluted smoked teak, quarter-sawn oak, and walnut veneers are hand-milled with shadow-gap reveals to quiet acoustics across tall rooms.',
  },
  {
    title: 'Atmospheric Light',
    body: 'Daylight geometry and warm concealed evening grazing are studied together so every room transitions calmly from morning clarity to dusk.',
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About | VALEORA';
  }, []);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Opening Editorial Title Plate */}
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="v-label mb-4 text-[var(--v-accent)]">The Atelier</p>
              <RevealText
                as="h1"
                immediate
                lines={['Quiet architecture', 'for private living', 'and hospitality.']}
                className="v-display-xl"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="v-editorial-lead text-[var(--v-ink-soft)]">
                Founded between Milan and London, VALEORA is an interior architecture practice
                dedicated to monolithic stone, tailored joinery, and enduring spatial calm.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <RevealFrame
              priority
              src="/images/studio-atelier.webp"
              alt="VALEORA architectural design studio with material specimens and honed timber"
              caption="Material archive and elevation study, Milan Atelier"
              aspectClassName="aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* Studio Philosophy Essay */}
      <section className="ground-surface v-section v-hairline-t v-hairline-b">
        <div className="v-container-narrow">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="v-display-md">Structure before ornament.</h2>
            </div>
            <div className="space-y-5 lg:col-span-7">
              <p className="v-body text-[var(--v-ink)]">
                Our work begins by removing visual noise. We align door datums, ceiling coves,
                column rhythms, and sightlines so the architecture carries emotional weight even
                before furniture is placed.
              </p>
              <p className="v-body text-[var(--v-ink-soft)]">
                Rather than chasing seasonal trends, each residence or boutique hotel is conceived
                as a long-horizon monograph: mineral surfaces that patina gracefully, joinery built
                to be touched daily, and lighting calibrated to natural circadian warmth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Material Ethos Band */}
      <section className="ground-dark v-grain v-section">
        <div className="v-container">
          <div className="max-w-2xl pb-12">
            <h2 className="v-display-lg">Material Ethos</h2>
            <p className="v-body mt-4 text-[var(--v-ink-soft)]">
              Three disciplines govern every surface specification leaving our studios.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RevealFrame
                src="/sequence_frames/frame_0200.webp"
                alt="Fluted timber columns and travertine stepping stones across reflective water"
                aspectClassName="aspect-[16/10]"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              {MATERIAL_PILLARS.map((pillar) => (
                <div key={pillar.title} className="v-hairline-t py-6 first:pt-0">
                  <h3 className="v-title-sm text-[var(--v-display-ink)]">{pillar.title}</h3>
                  <p className="v-body mt-2 text-[var(--v-ink-soft)]">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* International Studios Ledger */}
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="v-display-lg">International Ateliers</h2>
            <Button to={siteConfig.primaryCtaTo}>{siteConfig.primaryCtaLabel}</Button>
          </div>

          <div className="v-hairline-t">
            {siteConfig.studios.map((studio) => (
              <div
                key={studio.city}
                className="grid grid-cols-1 gap-3 py-6 v-hairline-b md:grid-cols-12 md:items-baseline"
              >
                <h3 className="v-display-md md:col-span-3">{studio.city}</h3>
                <p className="v-body text-[var(--v-ink-soft)] md:col-span-4">{studio.address}</p>
                <p className="v-meta text-[var(--v-ink)] md:col-span-3">{studio.hours}</p>
                <a
                  href={`mailto:${studio.email}`}
                  className="v-link-underline v-meta text-[var(--v-accent)] md:col-span-2 md:text-right"
                >
                  {studio.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
