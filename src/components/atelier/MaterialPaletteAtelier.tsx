import { useEffect, useState } from 'react';
import { materialSpecimens } from '../../data/materials';
import { useLightMode } from '../../context/LightModeContext';
import type { LightMode } from '../../types/content';
import { ArchitecturalImage } from '../ui/ArchitecturalImage';
import { LightModeSwitch } from './LightModeSwitch';

const LIGHT_LABELS: readonly { key: LightMode; label: string }[] = [
  { key: 'morning', label: 'Morning' },
  { key: 'golden', label: 'Golden Hour' },
  { key: 'nocturne', label: 'Nocturne' },
];

export function MaterialPaletteAtelier() {
  const { lightMode, setLightMode } = useLightMode();
  const [selectedId, setSelectedId] = useState(materialSpecimens[0].id);
  const [isSwapping, setIsSwapping] = useState(false);

  const activeMaterial =
    materialSpecimens.find((item) => item.id === selectedId) ?? materialSpecimens[0];

  const handleSelect = (id: string) => {
    if (id === selectedId) return;
    setIsSwapping(true);
    window.setTimeout(() => {
      setSelectedId(id);
      setIsSwapping(false);
    }, 110);
  };

  useEffect(() => {
    setIsSwapping(false);
  }, [selectedId]);

  return (
    <section
      id="atelier-materials"
      aria-labelledby="atelier-heading"
      className="ground-surface v-section v-hairline-t v-hairline-b"
    >
      <div className="v-container">
        <div className="flex flex-col gap-6 pb-10 v-hairline-b lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="v-label mb-3 text-[var(--v-accent)]">The Material Atelier</p>
            <h2 id="atelier-heading" className="v-display-lg">
              Tactile finishes graded for every hour of light.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="v-label text-[var(--v-ink-soft)]">Site-Wide Ambient Light</span>
            <LightModeSwitch variant="segmented" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left selector column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex gap-2 overflow-x-auto pb-2 v-no-scrollbar lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
              {materialSpecimens.map((item) => {
                const isSelected = item.id === activeMaterial.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(item.id)}
                    className={`v-pressable group flex shrink-0 cursor-pointer items-center justify-between gap-4 border px-4 py-3 text-left lg:w-full lg:border-x-0 lg:border-t-0 lg:border-b lg:border-[var(--v-hairline)] lg:px-0 lg:py-5 ${
                      isSelected
                        ? 'border-[var(--v-accent)] bg-[var(--v-canvas)] lg:bg-transparent'
                        : 'border-[var(--v-hairline)]'
                    }`}
                  >
                    <div>
                      <span className="block font-sans text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--v-ink-soft)]">
                        {item.category}
                      </span>
                      <span
                        className={`mt-1 block font-display text-xl font-semibold lg:text-2xl ${
                          isSelected ? 'text-[var(--v-accent)]' : 'text-[var(--v-display-ink)]'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)]"
                      style={{
                        backgroundColor: item.swatches[lightMode],
                        transform: isSelected ? 'scale(1.12)' : 'scale(1)',
                        transition: 'transform 180ms var(--ease-out), background-color 240ms var(--ease-out)',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Live 3-Mode Light Response Swatch Strip */}
            <div className="mt-8 border border-[var(--v-hairline)] bg-[var(--v-canvas)] p-5">
              <p className="v-label mb-3 text-[var(--v-ink-soft)]">
                Tonal Response by Light Mode
              </p>
              <div className="grid grid-cols-3 gap-3">
                {LIGHT_LABELS.map((mode) => {
                  const isCurrent = lightMode === mode.key;
                  return (
                    <button
                      key={mode.key}
                      type="button"
                      onClick={() => setLightMode(mode.key)}
                      className={`v-pressable cursor-pointer rounded-[var(--v-radius-sm)] border p-2 text-left ${
                        isCurrent ? 'border-[var(--v-accent)]' : 'border-[var(--v-hairline)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mb-2 block h-8 w-full rounded-[var(--v-radius-sm)]"
                        style={{ backgroundColor: activeMaterial.swatches[mode.key] }}
                      />
                      <span className="block font-sans text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[var(--v-ink)]">
                        {mode.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right specimen inspector (7 cols) */}
          <div
            aria-live="polite"
            className="v-specimen-swap lg:col-span-7"
            data-swapping={isSwapping ? 'true' : 'false'}
          >
            <div className="border border-[var(--v-hairline)] bg-[var(--v-canvas)] shadow-[var(--v-shadow-e1)]">
              <ArchitecturalImage
                src={activeMaterial.image}
                alt={activeMaterial.imageAlt}
                aspectClassName="aspect-[16/10]"
              />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 v-hairline-b">
                  <h3 className="v-display-md">{activeMaterial.name}</h3>
                  <span className="v-meta text-[var(--v-accent)]">
                    {activeMaterial.thicknessSpec}
                  </span>
                </div>

                <p className="v-body mt-5 text-[var(--v-ink)]">{activeMaterial.description}</p>

                <dl className="mt-6 grid grid-cols-1 gap-4 pt-5 v-hairline-t sm:grid-cols-2">
                  <div>
                    <dt className="v-label text-[var(--v-ink-soft)]">Provenance</dt>
                    <dd className="v-meta mt-1 text-[var(--v-ink)]">{activeMaterial.provenance}</dd>
                  </div>
                  <div>
                    <dt className="v-label text-[var(--v-ink-soft)]">Surface Finish</dt>
                    <dd className="v-meta mt-1 text-[var(--v-ink)]">{activeMaterial.finish}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="v-label text-[var(--v-ink-soft)]">Studio Pairings</dt>
                    <dd className="v-meta mt-1 text-[var(--v-ink)]">
                      {activeMaterial.pairings.join(', ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
