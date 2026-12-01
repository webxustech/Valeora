import { useInViewReveal } from '../../hooks/useInViewReveal';
import { ArchitecturalImage } from '../ui/ArchitecturalImage';

interface RevealFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  caption?: string;
  priority?: boolean;
}

export function RevealFrame({
  src,
  alt,
  aspectClassName = 'aspect-[16/10]',
  className = '',
  caption,
  priority = false,
}: RevealFrameProps) {
  const { ref, isVisible } = useInViewReveal<HTMLElement>();

  return (
    <figure ref={ref} className={className}>
      <div className="v-plate-reveal" data-visible={priority || isVisible ? 'true' : 'false'}>
        <ArchitecturalImage
          src={src}
          alt={alt}
          aspectClassName={aspectClassName}
          loading={priority ? 'eager' : 'lazy'}
        />
      </div>
      {caption && (
        <figcaption className="v-meta mt-3 text-[var(--v-ink-soft)]">{caption}</figcaption>
      )}
    </figure>
  );
}
