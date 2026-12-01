import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { ValeoraLogo } from '../brand/ValeoraLogo';
import { Button } from '../ui/Button';
import { LightModeSwitch } from '../atelier/LightModeSwitch';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}

export function MobileDrawer({ isOpen, onClose, returnFocusTo }: MobileDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.body.style.overflow = '';
      returnFocusTo.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, returnFocusTo]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <div
      aria-hidden={!isOpen}
      className="fixed inset-0 z-50 overflow-hidden lg:hidden"
      style={{
        pointerEvents: isOpen ? 'auto' : 'none',
        visibility: isOpen ? 'visible' : 'hidden',
        transition: isOpen ? 'visibility 0ms linear 0ms' : 'visibility 0ms linear 260ms',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#230F0F]/60"
        style={{
          opacity: isOpen ? 1 : 0,
          transition: isOpen
            ? 'opacity 320ms var(--ease-out)'
            : 'opacity 220ms var(--ease-out)',
        }}
      />

      {/* Drawer Sheet */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="ground-dark absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col justify-between overflow-y-auto border-l border-[var(--v-hairline)] px-6 py-5 shadow-[var(--v-shadow-e2)]"
        style={{
          transform: isOpen ? 'translate3d(0, 0, 0)' : 'translate3d(100%, 0, 0)',
          transition: isOpen
            ? 'transform 360ms var(--ease-drawer)'
            : 'transform 240ms var(--ease-out)',
        }}
      >
        <div>
          <div className="flex items-center justify-between pb-6 v-hairline-b">
            <ValeoraLogo variant="full" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="v-pressable inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] text-[var(--v-ink)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="mt-4 flex flex-col">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex h-14 items-center justify-between v-hairline-b font-display text-2xl font-semibold tracking-[-0.01em] ${
                    isActive ? 'text-[var(--v-accent)]' : 'text-[var(--v-ink)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8">
            <p className="v-label mb-3 text-[var(--v-ink-soft)]">Ambient Light</p>
            <LightModeSwitch variant="segmented" compactTabs />
          </div>
        </div>

        <div className="pt-6">
          <Button
            to={siteConfig.primaryCtaTo}
            onClick={onClose}
            className="w-full"
          >
            {siteConfig.primaryCtaLabel}
          </Button>
        </div>
      </aside>
    </div>
  );
}
