import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getNextProject, getProjectBySlug } from '../data/projects';
import { DirectionalScrim } from '../components/ui/DirectionalScrim';
import { RevealFrame } from '../components/motion/RevealFrame';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    document.title = project ? `${project.title} | VALEORA` : 'Not Found | VALEORA';
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Full-bleed Monograph Hero Plate */}
      <section className="ground-dark relative min-h-[68svh] w-full overflow-hidden flex items-end">
        <img
          src={project.coverImage}
          alt={project.coverAlt}
          className="v-photo-grade absolute inset-0 h-full w-full object-cover"
        />
        <DirectionalScrim variant="lead-bottom" className="hidden md:block" />
        <DirectionalScrim variant="band-bottom" className="md:hidden" />

        <div className="v-container relative z-20 pb-14 pt-28">
          <Link
            to="/projects"
            className="mb-6 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#F4D6C6] hover:text-[#FAF3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Monographs
          </Link>
          <h1 className="v-display-xl text-[#FAF3EE]">{project.title}</h1>
          <p className="v-editorial-lead mt-4 text-[#F4D6C6]">{project.summary}</p>
        </div>
      </section>

      {/* Spatial Specification Ledger + Narrative */}
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <dl className="lg:col-span-4 v-hairline-t">
              {[
                { label: 'Location', value: project.location },
                { label: 'Typology', value: project.category },
                { label: 'Floor Area', value: project.floorArea },
                { label: 'Completed', value: project.year },
                { label: 'Lead Materials', value: project.materials.join(', ') },
              ].map((spec) => (
                <div key={spec.label} className="py-4 v-hairline-b">
                  <dt className="v-label text-[var(--v-ink-soft)]">{spec.label}</dt>
                  <dd className="v-meta mt-1 text-[var(--v-ink)]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-6 lg:col-span-8 lg:pl-8">
              {project.narrative.map((paragraph) => (
                <p key={paragraph} className="v-editorial-lead text-[var(--v-ink)]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Curated Gallery Plates */}
          <div className="mt-16 space-y-12 lg:mt-24">
            {project.gallery.map((plate, idx) => (
              <div
                key={plate.src}
                className={idx % 2 === 1 ? 'lg:ml-auto lg:w-10/12' : 'w-full'}
              >
                <RevealFrame
                  src={plate.src}
                  alt={plate.alt}
                  caption={plate.caption}
                  aspectClassName="aspect-[16/10]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Monograph Transition Plate */}
      <section className="ground-surface v-section v-hairline-t">
        <div className="v-container">
          <Link
            to={`/projects/${nextProject.slug}`}
            className="v-hover-arrow group flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
          >
            <div>
              <p className="v-label text-[var(--v-accent)]">Next Monograph</p>
              <h2 className="v-display-lg mt-2 group-hover:text-[var(--v-accent)] transition-colors duration-200">
                {nextProject.title}
              </h2>
              <p className="v-meta mt-2 text-[var(--v-ink-soft)]">
                {nextProject.location} / {nextProject.floorArea}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--v-ink)]">
              Open Study
              <ArrowUpRight className="v-arrow-icon h-4 w-4 text-[var(--v-accent)]" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
