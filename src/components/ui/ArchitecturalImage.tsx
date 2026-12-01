import { useState, type ImgHTMLAttributes } from 'react';

interface ArchitecturalImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  aspectClassName?: string;
  containerClassName?: string;
  imgClassName?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  aspectClassName = 'aspect-[16/10]',
  containerClassName = '',
  imgClassName = '',
  loading = 'lazy',
  ...rest
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--v-surface)] ${aspectClassName} ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setHasError(true)}
          className={`v-photo-grade h-full w-full object-cover ${imgClassName}`}
          {...rest}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-end p-5 border border-[var(--v-hairline)]"
        >
          <span className="v-label text-[var(--v-ink-soft)]">Architectural Plate</span>
        </div>
      )}
    </div>
  );
}
