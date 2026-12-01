import { useCallback, useEffect, useRef, useState } from 'react';
import { heroRoomBeats, TOTAL_SEQUENCE_FRAMES } from '../../data/heroBeats';
import { siteConfig } from '../../data/site';
import { useFrameSequence, type DecodedFrame } from '../../hooks/useFrameSequence';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { HeroRoomBeat } from '../../types/content';
import { Button } from '../ui/Button';
import { DirectionalScrim } from '../ui/DirectionalScrim';
import { SpatialElevationRail } from './SpatialElevationRail';

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  frame: DecodedFrame,
  canvasWidth: number,
  canvasHeight: number,
) {
  const srcWidth = 'naturalWidth' in frame ? frame.naturalWidth : frame.width;
  const srcHeight = 'naturalHeight' in frame ? frame.naturalHeight : frame.height;
  if (!srcWidth || !srcHeight) return;

  const canvasAspect = canvasWidth / canvasHeight;
  const imgAspect = srcWidth / srcHeight;

  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (imgAspect > canvasAspect) {
    drawH = canvasHeight;
    drawW = canvasHeight * imgAspect;
    offsetX = (canvasWidth - drawW) / 2;
  } else {
    drawW = canvasWidth;
    drawH = canvasWidth / imgAspect;
    offsetY = (canvasHeight - drawH) / 2;
  }

  ctx.drawImage(frame, offsetX, offsetY, drawW, drawH);
}

function getBeatIndexForProgress(progress: number): number {
  for (let i = heroRoomBeats.length - 1; i >= 0; i--) {
    if (progress >= heroRoomBeats[i].progressStart) {
      return i;
    }
  }
  return 0;
}

function buildStaticAnchorUrl(frameNumber: number): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}sequence_frames/frame_${String(frameNumber).padStart(4, '0')}.webp`;
}

export function ScrollytellingHero() {
  const reducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);

  const scheduleDrawRef = useRef<() => void>(() => {});
  const handleFrameDecoded = useCallback(() => {
    scheduleDrawRef.current();
  }, []);

  const { getFrame, prioritizeAround, readyRatio, hasFirstFrame } = useFrameSequence({
    totalFrames: TOTAL_SEQUENCE_FRAMES,
    disabled: reducedMotion,
    onFrameDecoded: handleFrameDecoded,
  });

  const targetProgressRef = useRef(0);
  const currentFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef<DecodedFrame | null>(null);
  const activeBeatRef = useRef(0);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      lastDrawnFrameRef.current = null;
      scheduleDrawRef.current();
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [reducedMotion, resizeCanvas]);

  // Demand-driven rAF playhead loop: sleeps at 0% CPU whenever settled or scrolled past hero
  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) {
      setCanvasUnavailable(true);
      return;
    }

    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const targetFrame = 1 + targetProgressRef.current * (TOTAL_SEQUENCE_FRAMES - 1);
      const diff = targetFrame - currentFrameRef.current;
      const stillMoving = Math.abs(diff) > 0.02;

      if (stillMoving) {
        currentFrameRef.current += diff * 0.14;
      } else {
        currentFrameRef.current = targetFrame;
      }

      const progress = (currentFrameRef.current - 1) / (TOTAL_SEQUENCE_FRAMES - 1);
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = `scaleX(${Math.max(0.015, progress).toFixed(4)})`;
      }

      const nextBeat = getBeatIndexForProgress(progress);
      if (nextBeat !== activeBeatRef.current) {
        activeBeatRef.current = nextBeat;
        setActiveBeatIndex(nextBeat);
      }

      const frameToDraw = getFrame(currentFrameRef.current);
      if (frameToDraw && frameToDraw !== lastDrawnFrameRef.current) {
        drawCoverFrame(ctx, frameToDraw, canvas.width, canvas.height);
        lastDrawnFrameRef.current = frameToDraw;
      }

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleDraw = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    scheduleDrawRef.current = scheduleDraw;

    const computeScrollProgress = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      // Skip work when completely past the hero section
      if (rect.bottom < -window.innerHeight) return;

      const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / travel));
      if (Math.abs(raw - targetProgressRef.current) > 0.0002 || raw === 0 || raw === 1) {
        targetProgressRef.current = raw;
        const targetFrame = 1 + raw * (TOTAL_SEQUENCE_FRAMES - 1);
        prioritizeAround(targetFrame);
        scheduleDraw();
      }
    };

    computeScrollProgress();
    scheduleDraw();
    window.addEventListener('scroll', computeScrollProgress, { passive: true });

    return () => {
      scheduleDrawRef.current = () => {};
      window.removeEventListener('scroll', computeScrollProgress);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [getFrame, prioritizeAround, reducedMotion]);

  const handleJumpToRoom = useCallback(
    (beat: HeroRoomBeat) => {
      if (reducedMotion) {
        const idx = heroRoomBeats.findIndex((b) => b.id === beat.id);
        if (idx !== -1) setActiveBeatIndex(idx);
        return;
      }
      const runway = runwayRef.current;
      if (!runway) return;
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
      const destination = runwayTop + travel * beat.jumpProgress;
      window.scrollTo({ top: destination, behavior: 'smooth' });
    },
    [reducedMotion],
  );

  const activeBeat = heroRoomBeats[activeBeatIndex] ?? heroRoomBeats[0];

  if (reducedMotion) {
    return (
      <section className="ground-dark relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <img
          src={buildStaticAnchorUrl(activeBeat.anchorFrame)}
          alt={`${activeBeat.roomLabel} architectural view`}
          fetchPriority="high"
          decoding="sync"
          className="v-photo-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
        />
        <DirectionalScrim variant="band-bottom" />

        <div className="v-container relative z-20 flex h-full flex-col justify-end pb-28 pt-24">
          <div className="max-w-2xl">
            <p className="v-label mb-3 text-[#D88C72]">{activeBeat.roomLabel}</p>
            <h1 className="v-display-xl text-[#FAF3EE]">{activeBeat.headline}</h1>
            <p className="v-editorial-lead mt-4 text-[#F4D6C6]">{activeBeat.subline}</p>
            <div className="mt-7">
              <Button to={siteConfig.primaryCtaTo}>{siteConfig.primaryCtaLabel}</Button>
            </div>
          </div>
        </div>

        <SpatialElevationRail
          beats={heroRoomBeats}
          activeBeatIndex={activeBeatIndex}
          progressLineRef={progressLineRef}
          readyRatio={1}
          onJumpToRoom={handleJumpToRoom}
        />
      </section>
    );
  }

  const anchorClass =
    activeBeat.anchor === 'trail-top'
      ? 'items-end justify-start pt-24 md:pt-28 text-left md:text-right'
      : activeBeat.anchor === 'trail-bottom'
        ? 'items-end justify-end pb-28 md:pb-32 text-left md:text-right'
        : 'items-start justify-end pb-28 md:pb-32 text-left';

  return (
    <section
      ref={runwayRef}
      aria-label="VALEORA Architectural Residence Walkthrough"
      className="ground-dark relative h-[420vh] md:h-[550vh] w-full"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#230F0F]">
        {(!hasFirstFrame || canvasUnavailable) && (
          <img
            src={buildStaticAnchorUrl(1)}
            alt="Sky Pavilion infinity pool and fluted timber columns"
            fetchPriority="high"
            decoding="sync"
            className="v-photo-grade absolute inset-0 h-full w-full object-cover"
          />
        )}

        {!canvasUnavailable && (
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Interactive architectural walkthrough from the elevated infinity sky pool across the water court into the double-height marble salon and walnut dining gallery"
            className="v-photo-grade absolute inset-0 h-full w-full"
          />
        )}

        <DirectionalScrim variant={activeBeat.anchor} className="hidden md:block" />
        <DirectionalScrim variant="band-bottom" className="md:hidden" />

        <div className={`v-container relative z-20 flex h-full flex-col ${anchorClass}`}>
          <div
            key={activeBeat.id}
            className="max-w-xl lg:max-w-2xl"
            style={{
              animation: 'none',
              transition: 'opacity 320ms var(--ease-out), transform 360ms var(--ease-out)',
            }}
          >
            <p className="v-label mb-3 text-[#D88C72]">{activeBeat.roomLabel}</p>
            {activeBeatIndex === 0 ? (
              <h1 className="v-display-xl text-[#FAF3EE]">{activeBeat.headline}</h1>
            ) : (
              <h2 className="v-display-xl text-[#FAF3EE]">{activeBeat.headline}</h2>
            )}
            <p className="v-editorial-lead mt-4 text-[#F4D6C6]">{activeBeat.subline}</p>

            {activeBeat.isGreet && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button to={siteConfig.primaryCtaTo}>{siteConfig.primaryCtaLabel}</Button>
                <Button to="/projects" variant="secondary">
                  View Monographs
                </Button>
              </div>
            )}
          </div>
        </div>

        <SpatialElevationRail
          beats={heroRoomBeats}
          activeBeatIndex={activeBeatIndex}
          progressLineRef={progressLineRef}
          readyRatio={readyRatio}
          onJumpToRoom={handleJumpToRoom}
        />
      </div>
    </section>
  );
}
