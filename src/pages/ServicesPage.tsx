import { useEffect, useState } from 'react';
import { commissionPhases, serviceDisciplines } from '../data/services';
import { siteConfig } from '../data/site';
import { RevealText } from '../components/motion/RevealText';
import { RevealFrame } from '../components/motion/RevealFrame';
import { Button } from '../components/ui/Button';

export default function ServicesPage() {
  const [activePhaseId, setActivePhaseId] = useState(commissionPhases[0].id);
  const activePhase =
    commissionPhases.find((p) => p.id === activePhaseId) ?? commissionPhases[0];

  useEffect(() => {
    document.title = 'Services | VALEORA';
  }, []);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Opening Header */}
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="max-w-3xl">
            <p className="v-label mb-4 text-[var(--v-accent)]">Disciplines & Scope</p>
            <RevealText
              as="h1"
              immediate
              lines={['From structural shell', 'to final bronze reveal.']}
              className="v-display-xl"
            />
            <p className="v-editorial-lead mt-6 text-[var(--v-ink-soft)]">
              VALEORA leads residential, penthouse, and boutique hospitality commissions through
              four integrated architectural disciplines.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 pt-6 v-hairline-t">
            {serviceDisciplines.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="v-pressable rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.11em] text-[var(--v-ink)] hover:border-[var(--v-accent)]"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Four Distinct Editorial Discipline Chapters */}
      {serviceDisciplines.map((discipline, index) => {
        const isEven = index % 2 === 0;
        const groundClass = isEven ? 'ground-surface' : 'ground-light';

        return (
          <section
            key={discipline.id}
            id={discipline.id}
            className={`${groundClass} v-section v-hairline-t scroll-mt-20`}
          >
            <div className="v-container">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                <div className={isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-2'}>
                  <h2 className="v-display-lg">{discipline.title}</h2>
                  <p className="v-body mt-5 text-[var(--v-ink)]">{discipline.editorialBody}</p>

                  <div className="mt-8 v-hairline-t">
                    {discipline.deliverables.map((deliverable) => (
                      <div key={deliverable} className="py-3.5 v-hairline-b">
                        <p className="v-meta text-[var(--v-ink-soft)]">{deliverable}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-1'}>
                  <RevealFrame
                    src={discipline.image}
                    alt={discipline.imageAlt}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Interactive 4-Phase Commission Process */}
      <section aria-labelledby="process-heading" className="ground-dark v-grain v-section">
        <div className="v-container">
          <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="v-label mb-3 text-[var(--v-accent)]">Commission Process</p>
              <h2 id="process-heading" className="v-display-lg">
                Four deliberate stages from first sketch to handover.
              </h2>
            </div>
            <Button to={siteConfig.primaryCtaTo}>{siteConfig.primaryCtaLabel}</Button>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 v-hairline-t">
              {commissionPhases.map((phase) => {
                const selected = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActivePhaseId(phase.id)}
                    className="v-pressable flex w-full cursor-pointer items-baseline justify-between gap-4 py-5 text-left v-hairline-b"
                  >
                    <div>
                      <span className="v-label block text-[var(--v-accent)]">{phase.step}</span>
                      <span
                        className={`mt-1 block font-display text-2xl font-semibold ${
                          selected ? 'text-[var(--v-display-ink)]' : 'text-[var(--v-ink-soft)]'
                        }`}
                      >
                        {phase.title}
                      </span>
                    </div>
                    <span className="v-meta shrink-0 text-xs text-[var(--v-ink-soft)]">
                      {phase.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <div aria-live="polite" className="lg:col-span-7">
              <div className="border border-[var(--v-hairline)] bg-[var(--v-surface)] p-8 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 v-hairline-b">
                  <span className="v-label text-[var(--v-accent)]">{activePhase.step}</span>
                  <span className="v-meta text-[var(--v-ink-soft)]">{activePhase.duration}</span>
                </div>
                <h3 className="v-display-md mt-6">{activePhase.title}</h3>
                <p className="v-editorial-lead mt-4 text-[var(--v-ink)]">
                  {activePhase.description}
                </p>
                <div className="mt-8 pt-5 v-hairline-t">
                  <p className="v-label text-[var(--v-ink-soft)]">Key Client Milestone</p>
                  <p className="v-meta mt-2 text-[var(--v-display-ink)]">{activePhase.milestone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
