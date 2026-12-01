interface ValeoraLogoProps {
  variant?: 'full' | 'mark' | 'wordmark';
  className?: string;
}

export function ValeoraLogo({ variant = 'full', className = '' }: ValeoraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {variant !== 'wordmark' && (
        <svg
          width="28"
          height="28"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M6 34V18C6 10.268 12.268 4 20 4C27.732 4 34 10.268 34 18V34"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
          <path
            d="M12.5 14.5L20 31L27.5 14.5"
            stroke="var(--v-accent)"
            strokeWidth="1.8"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <line x1="6" y1="34" x2="34" y2="34" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
      {variant !== 'mark' && (
        <span
          className="font-display text-[1.45rem] font-bold tracking-[0.22em] leading-none"
          style={{ color: 'currentColor' }}
        >
          VALEORA
        </span>
      )}
    </span>
  );
}
