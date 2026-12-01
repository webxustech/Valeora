import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projectMonographs } from '../data/projects';
import type { ProjectCategory } from '../types/content';
import { RevealText } from '../components/motion/RevealText';
import { ClipPathTabs, type ClipTabOption } from '../components/ui/ClipPathTabs';
import { MonographCard } from '../components/gallery/MonographCard';
import { Button } from '../components/ui/Button';

const CATEGORY_OPTIONS: readonly ClipTabOption<ProjectCategory>[] = [
  { value: 'All', label: 'All' },
  { value: 'Residential', label: 'Residential' },
  { value: 'Penthouse', label: 'Penthouse' },
  { value: 'Hospitality', label: 'Hospitality' },
  { value: 'Atelier', label: 'Atelier' },
];

const VALID_CATEGORIES = new Set<string>(CATEGORY_OPTIONS.map((o) => o.value));

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') ?? 'All';
  const activeCategory: ProjectCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as ProjectCategory)
    : 'All';

  useEffect(() => {
    document.title = 'Projects | VALEORA';
  }, []);

  const handleCategoryChange = (next: ProjectCategory) => {
    if (next === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const filteredProjects =
    activeCategory === 'All'
      ? projectMonographs
      : projectMonographs.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="flex flex-col gap-8 pb-12 v-hairline-b lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="v-label mb-3 text-[var(--v-accent)]">Monograph Index</p>
              <RevealText
                as="h1"
                immediate
                lines={['Curated Works']}
                className="v-display-xl"
              />
            </div>

            <div className="overflow-x-auto pb-1 v-no-scrollbar">
              <ClipPathTabs
                options={CATEGORY_OPTIONS}
                value={activeCategory}
                onChange={handleCategoryChange}
                ariaLabel="Filter monographs by category"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-24 text-center">
              <p className="v-editorial-lead text-[var(--v-ink-soft)]">
                No monographs are currently catalogued under this discipline.
              </p>
              <div className="mt-6">
                <Button variant="secondary" onClick={() => handleCategoryChange('All')}>
                  View All Works
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-14 space-y-16 lg:space-y-24">
              {filteredProjects.map((project, index) => {
                const wideLeft = index % 2 === 0;
                return (
                  <div
                    key={project.slug}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
                  >
                    <div
                      className={
                        wideLeft ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'
                      }
                    >
                      <MonographCard
                        project={project}
                        aspectClassName={
                          project.aspect === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/5]'
                        }
                      />
                    </div>

                    <div
                      className={
                        wideLeft
                          ? 'lg:col-span-5 lg:pl-6'
                          : 'lg:col-span-5 lg:order-1 lg:pr-6'
                      }
                    >
                      <p className="v-label text-[var(--v-accent)]">{project.category}</p>
                      <p className="v-editorial-lead mt-4 text-[var(--v-ink)]">{project.summary}</p>
                      <div className="mt-6">
                        <Button to={`/projects/${project.slug}`} variant="inline">
                          Read Monograph
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
