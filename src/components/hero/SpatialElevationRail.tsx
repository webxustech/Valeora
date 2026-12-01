import type { RefObject } from 'react';
import type { HeroRoomBeat } from '../../types/content';

interface SpatialElevationRailProps {
  beats: readonly HeroRoomBeat[];
  activeBeatIndex: number;
  progressLineRef: RefObject<HTMLDivElement | null>;
  readyRatio: number;
  onJumpToRoom: (beat: HeroRoomBeat) => void;
}

export function SpatialElevationRail({
  beats,
  activeBeatIndex,
  progressLineRef,
  readyRatio,
  onJumpToRoom,
}: SpatialElevationRailProps) {
  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="v-container">
        <div className="border-t border-[rgba(244,214,198,0.22)] pt-3">
          {/* Architectural sectional SVG elevation trace */}
          <div className="relative mb-2.5 h-3 w-full overflow-hidden">
            <svg
              viewBox="0 0 1200 24"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-full w-full text-[rgba(244,214,198,0.28)]"
            >
              <path
                d="M0 18 L240 18 L270 12 L480 12 L520 6 L840 6 L880 14 L1200 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            {/* Background streaming readiness hairline */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[1px] bg-[rgba(244,214,198,0.3)]"
              style={{
                width: `${Math.round(readyRatio * 100)}%`,
                transition: 'width 240ms var(--ease-out)',
              }}
            />

            {/* Live scrubbed playhead bar driven directly via ref off React render cycle */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[var(--v-clay)]"
              style={{ transform: 'scaleX(0.02)' }}
            />
          </div>

          <div
            role="navigation"
            aria-label="Architectural walkthrough rooms"
            className="grid grid-cols-4 gap-2"
          >
            {beats.map((beat, index) => {
              const isActive = index === activeBeatIndex;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => onJumpToRoom(beat)}
                  aria-current={isActive ? 'step' : undefined}
                  className="v-pressable group flex min-h-11 cursor-pointer items-center gap-2 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: isActive ? '#D88C72' : 'rgba(244, 214, 198, 0.4)',
                      transform: isActive ? 'scale(1)' : 'scale(0.68)',
                      transition: 'transform 180ms var(--ease-out), background-color 180ms var(--ease-out)',
                    }}
                  />
                  <span
                    className={`truncate font-sans text-[0.68rem] font-semibold uppercase tracking-[0.12em] sm:text-[0.72rem] ${
                      isActive
                        ? 'text-[#FAF3EE]'
                        : 'text-[rgba(244,214,198,0.68)] group-hover:text-[#FAF3EE]'
                    }`}
                  >
                    <span className="hidden sm:inline">{beat.roomLabel}</span>
                    <span className="sm:hidden">{beat.shortLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
