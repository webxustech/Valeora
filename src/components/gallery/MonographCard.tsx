import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectMonograph } from '../../types/content';
import { usePointerTilt } from '../../hooks/usePointerTilt';
import { ArchitecturalImage } from '../ui/ArchitecturalImage';

interface MonographCardProps {
  project: ProjectMonograph;
  enableTilt?: boolean;
  aspectClassName?: string;
}

export function MonographCard({
  project,
  enableTilt = false,
  aspectClassName = 'aspect-[4/5]',
}: MonographCardProps) {
  const tiltRef = usePointerTilt<HTMLDivElement>(enableTilt ? 6 : 0);

  return (
    <article className="group w-full">
      <Link to={`/projects/${project.slug}`} className="block focus-visible:outline-offset-4">
        <div ref={enableTilt ? tiltRef : undefined} className="will-change-transform">
          <ArchitecturalImage
            src={project.coverImage}
            alt={project.coverAlt}
            aspectClassName={aspectClassName}
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Uniform museum-label specification schema */}
        <div className="mt-4 pt-3 v-hairline-t">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="v-title-sm">{project.title}</h3>
            <ArrowUpRight
              className="v-arrow-icon h-4 w-4 shrink-0 text-[var(--v-accent)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 v-meta text-[var(--v-ink-soft)]">
            <span>{project.location}</span>
            <span aria-hidden="true">/</span>
            <span>{project.floorArea}</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
          </div>
          <p className="mt-1 text-xs text-[var(--v-ink-soft)]">{project.primaryMaterial}</p>
        </div>
      </Link>
    </article>
  );
}
