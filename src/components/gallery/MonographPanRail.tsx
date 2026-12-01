import { useEffect, useRef, useState } from 'react';
import { projectMonographs } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';
import { MonographCard } from './MonographCard';

export function MonographPanRail() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [isDesktopPan, setIsDesktopPan] = useState(false);

  useEffect(() => {
    const check = () => {
      const finePointer =
        typeof window !== 'undefined' &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      setIsDesktopPan(!reducedMotion && finePointer && window.innerWidth >= 1024);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, [reducedMotion]);

  useEffect(() => {
    if (!isDesktopPan) {
      if (railRef.current) railRef.current.style.transform = '';
      if (sectionRef.current) sectionRef.current.style.height = '';
      return;
    }

    const section = sectionRef.current;
    const stage = stageRef.current;
    const rail = railRef.current;
    if (!section || !stage || !rail) return;

    let maxOverflow = 0;
    let targetOffset = 0;
    let currentOffset = 0;
    let rafId = 0;

    const applyFrame = (offset: number) => {
      rail.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;

      const progress = maxOverflow > 0 ? Math.min(1, Math.max(0, offset / maxOverflow)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
      }

      // Subtle staggered item settle as cards travel into view (exempts opening card)
      const items = itemRefs.current;
      const total = items.length;
      for (let i = 1; i < total; i++) {
        const el = items[i];
        if (!el) continue;
        const start = Math.max(0, (i - 1) / Math.max(1, total) - 0.12);
        const end = Math.min(1, start + 0.32);
        const local = Math.min(1, Math.max(0, (progress - start) / Math.max(0.01, end - start)));
        const opacity = 0.58 + local * 0.42;
        const lift = (1 - local) * 16;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0)`;
      }
    };

    const computeTarget = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      targetOffset = progress * maxOverflow;
    };

    const tick = () => {
      const diff = targetOffset - currentOffset;
      if (Math.abs(diff) > 0.25) {
        currentOffset += diff * 0.16;
        applyFrame(currentOffset);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentOffset = targetOffset;
        applyFrame(currentOffset);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const measure = () => {
      const stageWidth = stage.clientWidth || window.innerWidth;
      maxOverflow = Math.max(0, rail.scrollWidth - stageWidth);
      // Pace vertical scroll runway proportionally to actual horizontal travel (1:1.15 feel)
      const desiredHeight = Math.round(window.innerHeight + maxOverflow * 1.15);
      section.style.height = `${Math.max(window.innerHeight * 2, desiredHeight)}px`;
      computeTarget();
      currentOffset = targetOffset;
      applyFrame(currentOffset);
    };

    const onScroll = () => {
      computeTarget();
      startLoop();
    };

    measure();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(rail);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      rail.style.transform = '';
      section.style.height = '';
      for (const el of itemRefs.current) {
        if (el) {
          el.style.opacity = '';
          el.style.transform = '';
        }
      }
    };
  }, [isDesktopPan]);

  if (!isDesktopPan) {
    return (
      <section aria-labelledby="monographs-heading" className="ground-dark v-grain v-section">
        <div className="v-container">
          <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="monographs-heading" className="v-display-lg">
                Selected Monographs
              </h2>
              <p className="v-body mt-3 text-[var(--v-ink-soft)]">
                Private residences, penthouses, and boutique sanctuaries across Europe and Asia.
              </p>
            </div>
            <Button to="/projects" variant="inline">
              Explore All Works
            </Button>
          </div>

          <div className="flex snap-x snap-proximity gap-6 overflow-x-auto pb-4 v-no-scrollbar">
            {projectMonographs.map((project) => (
              <div key={project.slug} className="w-[82vw] max-w-[360px] shrink-0 snap-start">
                <MonographCard project={project} aspectClassName="aspect-[4/5]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="monographs-heading"
      className="ground-dark v-grain relative w-full"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden pt-[72px]"
      >
        <div
          ref={railRef}
          className="flex w-max items-center gap-10 pl-[var(--v-gutter)] pr-[var(--v-gutter)] will-change-transform"
        >
          {/* Opening heading tile anchors the rail at p = 0 */}
          <div className="w-[360px] shrink-0 pr-6">
            <h2 id="monographs-heading" className="v-display-lg">
              Selected Monographs
            </h2>
            <p className="v-body mt-5 text-[var(--v-ink-soft)]">
              Private residences, elevated penthouses, and hospitality sanctuaries crafted in stone
              and timber.
            </p>
            <div className="mt-8">
              <Button to="/projects" variant="inline">
                Explore All Works
              </Button>
            </div>
          </div>

          {projectMonographs.map((project, index) => (
            <div
              key={project.slug}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="w-[360px] shrink-0 xl:w-[400px] will-change-transform"
            >
              <MonographCard project={project} enableTilt aspectClassName="aspect-[4/5]" />
            </div>
          ))}

          {/* Closing archive resolution tile */}
          <div
            ref={(el) => {
              itemRefs.current[projectMonographs.length] = el;
            }}
            className="flex h-[450px] w-[320px] shrink-0 flex-col justify-between border border-[var(--v-hairline)] bg-[var(--v-surface)] p-8 will-change-transform"
          >
            <p className="v-label text-[var(--v-accent)]">Full Archive</p>
            <div>
              <p className="v-display-md">Inspect every spatial study.</p>
              <div className="mt-6">
                <Button to="/projects" variant="secondary">
                  View Archive
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle bottom horizontal travel indicator */}
        <div className="v-container mt-8">
          <div className="relative h-[1px] w-full bg-[var(--v-hairline)]">
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--v-accent)]"
              style={{ transform: 'scaleX(0.02)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
