import { useEffect } from 'react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 | VALEORA';
  }, []);

  return (
    <section className="ground-light flex min-h-[78svh] items-center pt-16 lg:pt-[72px]">
      <div className="v-container py-20">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(5rem,14vw,9rem)] font-bold leading-none tracking-[-0.03em] text-[var(--v-display-ink)]"
        >
          404
        </p>
        <h1 className="v-display-md mt-4">This room is not in the archive.</h1>
        <p className="v-body mt-3 text-[var(--v-ink-soft)]">
          The page or monograph you requested may have moved or been archived.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/">Return Home</Button>
          <Button to="/projects" variant="secondary">
            Explore Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
