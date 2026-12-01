import { useEffect, useRef, useState } from 'react';
import { Moon, Sun, Sunset } from 'lucide-react';
import { useLightMode } from '../../context/LightModeContext';
import type { LightMode } from '../../types/content';
import { ClipPathTabs, type ClipTabOption } from '../ui/ClipPathTabs';

const LIGHT_OPTIONS: readonly ClipTabOption<LightMode>[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'golden', label: 'Golden Hour' },
  { value: 'nocturne', label: 'Nocturne' },
];

const MODE_LABELS: Record<LightMode, string> = {
  morning: 'Morning',
  golden: 'Golden Hour',
  nocturne: 'Nocturne',
};

function ModeIcon({ mode }: { mode: LightMode }) {
  if (mode === 'golden') return <Sunset className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === 'nocturne') return <Moon className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Sun className="h-3.5 w-3.5" aria-hidden="true" />;
}

interface LightModeSwitchProps {
  variant?: 'segmented' | 'compact';
  compactTabs?: boolean;
  className?: string;
}

export function LightModeSwitch({
  variant = 'segmented',
  compactTabs = false,
  className = '',
}: LightModeSwitchProps) {
  const { lightMode, setLightMode } = useLightMode();
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  if (variant === 'segmented') {
    return (
      <ClipPathTabs
        options={LIGHT_OPTIONS}
        value={lightMode}
        onChange={setLightMode}
        ariaLabel="Ambient light mode"
        compact={compactTabs}
        className={className}
      />
    );
  }

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Ambient light mode: ${MODE_LABELS[lightMode]}`}
        onClick={() => setIsOpen((prev) => !prev)}
        className="v-pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] px-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[var(--v-ink)] hover:border-[var(--v-accent)]"
      >
        <ModeIcon mode={lightMode} />
        <span className="hidden xl:inline">{MODE_LABELS[lightMode]}</span>
      </button>

      <div
        role="menu"
        aria-label="Choose ambient light mode"
        className="ground-dark absolute right-0 top-[calc(100%+8px)] z-50 w-44 rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] p-1.5 shadow-[var(--v-shadow-e2)]"
        style={{
          transformOrigin: 'top right',
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'scale(1)' : 'scale(0.95)',
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: isOpen
            ? 'opacity 180ms var(--ease-out), transform 180ms var(--ease-out)'
            : 'opacity 140ms var(--ease-out), transform 140ms var(--ease-out)',
        }}
      >
        {LIGHT_OPTIONS.map((option) => {
          const active = option.value === lightMode;
          return (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setLightMode(option.value);
                setIsOpen(false);
              }}
              className={`v-pressable flex w-full cursor-pointer items-center justify-between rounded-[var(--v-radius-sm)] px-3 py-2 text-left font-sans text-[0.75rem] font-medium tracking-[0.06em] ${
                active
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)]'
                  : 'text-[var(--v-ink)] hover:bg-[var(--v-surface)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <ModeIcon mode={option.value} />
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
