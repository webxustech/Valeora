import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { serviceDisciplines } from '../../data/services';
import { ArchitecturalImage } from '../ui/ArchitecturalImage';
import { Button } from '../ui/Button';

export function DisciplinesIndex() {
  const [activeId, setActiveId] = useState(serviceDisciplines[0].id);
  const activeDiscipline =
    serviceDisciplines.find((d) => d.id === activeId) ?? serviceDisciplines[0];

  return (
    <section aria-labelledby="disciplines-heading" className="ground-light v-section v-defer-section">
      <div className="v-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left hairline-divided discipline index (7 cols) */}
          <div className="lg:col-span-7">
            <div className="pb-8">
              <h2 id="disciplines-heading" className="v-display-lg">
                Architectural Disciplines
              </h2>
              <p className="v-body mt-4 text-[var(--v-ink-soft)]">
                Each commission is guided from early structural feasibility through bespoke
                millwork and final lighting calibration.
              </p>
            </div>

            <div className="v-hairline-t">
              {serviceDisciplines.map((discipline) => {
                const isActive = discipline.id === activeDiscipline.id;
                return (
                  <div
                    key={discipline.id}
                    onMouseEnter={() => setActiveId(discipline.id)}
                    onFocus={() => setActiveId(discipline.id)}
                    className="v-hairline-b py-6"
                  >
                    <Link
                      to={`/services#${discipline.id}`}
                      className="v-hover-arrow group flex items-start justify-between gap-6"
                    >
                      <div>
                        <h3
                          className={`v-display-md transition-colors duration-200 ${
                            isActive ? 'text-[var(--v-accent)]' : 'text-[var(--v-display-ink)]'
                          }`}
                        >
                          {discipline.title}
                        </h3>
                        <p className="v-body mt-2 text-[var(--v-ink-soft)]">{discipline.summary}</p>
                      </div>
                      <ArrowUpRight
                        className="v-arrow-icon mt-2 h-5 w-5 shrink-0 text-[var(--v-accent)]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button to="/services" variant="inline">
                Explore Process & Disciplines
              </Button>
            </div>
          </div>

          {/* Right live-swapping architectural plate (5 cols) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ArchitecturalImage
              src={activeDiscipline.image}
              alt={activeDiscipline.imageAlt}
              aspectClassName="aspect-[4/5]"
            />
            <p className="v-meta mt-3 text-[var(--v-ink-soft)]">{activeDiscipline.title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
