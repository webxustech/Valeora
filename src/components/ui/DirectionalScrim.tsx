type ScrimVariant = 'lead-bottom' | 'trail-top' | 'trail-bottom' | 'band-bottom' | 'column-left';

interface DirectionalScrimProps {
  variant: ScrimVariant;
  className?: string;
}

const SCRIM_BACKGROUNDS: Record<ScrimVariant, string> = {
  'lead-bottom':
    'radial-gradient(ellipse 76% 74% at 0% 100%, rgba(35, 15, 15, 0.90) 0%, rgba(35, 15, 15, 0.64) 48%, rgba(35, 15, 15, 0) 82%)',
  'trail-top':
    'radial-gradient(ellipse 68% 62% at 100% 0%, rgba(35, 15, 15, 0.84) 0%, rgba(35, 15, 15, 0.48) 50%, rgba(35, 15, 15, 0) 80%)',
  'trail-bottom':
    'radial-gradient(ellipse 74% 70% at 100% 100%, rgba(35, 15, 15, 0.88) 0%, rgba(35, 15, 15, 0.56) 48%, rgba(35, 15, 15, 0) 80%)',
  'band-bottom':
    'linear-gradient(to top, rgba(35, 15, 15, 0.90) 0%, rgba(35, 15, 15, 0.62) 44%, rgba(35, 15, 15, 0) 78%)',
  'column-left':
    'linear-gradient(to right, rgba(35, 15, 15, 0.88) 0%, rgba(35, 15, 15, 0.58) 50%, rgba(35, 15, 15, 0.08) 82%, rgba(35, 15, 15, 0) 100%)',
};

/**
 * Always render DirectionalScrim as an independent sibling beneath copy
 * so photography remains bright outside the text zone.
 */
export function DirectionalScrim({ variant, className = '' }: DirectionalScrimProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${className}`}
      style={{ background: SCRIM_BACKGROUNDS[variant] }}
    />
  );
}
