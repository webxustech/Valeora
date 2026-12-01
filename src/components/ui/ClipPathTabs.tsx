import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface ClipTabOption<T extends string> {
  value: T;
  label: string;
}

interface ClipPathTabsProps<T extends string> {
  options: readonly ClipTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  compact?: boolean;
  className?: string;
}

/**
 * Duplicate-layer clip-path segmented control (emil-design-eng).
 * Slides a rectangular clip window over a duplicate high-contrast active layer
 * for clean color transitions without muddying letterforms.
 */
export function ClipPathTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  compact = false,
  className = '',
}: ClipPathTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [clipInset, setClipInset] = useState('inset(0 100% 0 0 round 2px)');

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = buttonRefs.current[value];
    if (!container || !activeBtn) return;

    const containerWidth = container.offsetWidth;
    if (containerWidth <= 0) return;

    const leftPct = (activeBtn.offsetLeft / containerWidth) * 100;
    const rightPct =
      ((containerWidth - (activeBtn.offsetLeft + activeBtn.offsetWidth)) / containerWidth) * 100;
    setClipInset(`inset(0 ${Math.max(0, rightPct).toFixed(2)}% 0 ${Math.max(0, leftPct).toFixed(2)}% round 2px)`);
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + options.length) % options.length;
    const nextOption = options[nextIndex];
    onChange(nextOption.value);
    buttonRefs.current[nextOption.value]?.focus();
  };

  const pad = compact ? 'px-3 py-1.5 text-[0.7rem]' : 'px-4 py-2 text-[0.74rem]';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] p-0.5 ${className}`}
    >
      {/* Resting layer */}
      <div className="flex items-center">
        {options.map((opt, idx) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                buttonRefs.current[opt.value] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(opt.value)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`v-pressable relative z-10 cursor-pointer whitespace-nowrap font-sans font-semibold uppercase tracking-[0.11em] text-[var(--v-ink-soft)] hover:text-[var(--v-ink)] ${pad}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Clipped high-contrast active overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0.5 z-20 flex items-center bg-[var(--v-accent)] text-[var(--v-accent-ink)]"
        style={{
          clipPath: clipInset,
          transition: 'clip-path 260ms var(--ease-in-out)',
        }}
      >
        {options.map((opt) => (
          <span
            key={opt.value}
            className={`whitespace-nowrap font-sans font-semibold uppercase tracking-[0.11em] ${pad}`}
          >
            {opt.label}
          </span>
        ))}
      </div>
    </div>
  );
}
