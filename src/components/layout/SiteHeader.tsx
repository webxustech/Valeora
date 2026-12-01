import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { ValeoraLogo } from '../brand/ValeoraLogo';
import { Button } from '../ui/Button';
import { LightModeSwitch } from '../atelier/LightModeSwitch';
import { MobileDrawer } from './MobileDrawer';

export function SiteHeader() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const update = () => {
      setIsScrolled(window.scrollY > 36);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  const overHero = isHome && !isScrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-16 lg:h-[72px] ${
          overHero ? 'ground-dark bg-transparent' : 'ground-dark'
        }`}
        style={{
          backgroundColor: overHero ? 'transparent' : 'rgba(35, 15, 15, 0.88)',
          backdropFilter: overHero ? 'none' : 'blur(14px)',
          borderBottom: overHero ? '1px solid transparent' : '1px solid var(--v-hairline)',
          transition: 'background-color 220ms var(--ease-out), border-color 220ms var(--ease-out)',
        }}
      >
        {overHero && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{
              background:
                'linear-gradient(to bottom, rgba(35, 15, 15, 0.68) 0%, rgba(35, 15, 15, 0) 100%)',
            }}
          />
        )}

        <div className="v-container relative z-10 flex h-full items-center justify-between gap-6">
          <Link
            to="/"
            aria-label="VALEORA Home"
            className="text-[var(--v-display-ink)] hover:opacity-90"
          >
            <ValeoraLogo variant="full" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `v-link-underline font-sans text-[0.78rem] font-semibold uppercase tracking-[0.12em] ${
                    isActive ? 'text-[var(--v-accent)]' : 'text-[var(--v-ink)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span data-active={isActive ? 'true' : 'false'}>{item.label}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LightModeSwitch variant="compact" />
            <Button to={siteConfig.primaryCtaTo} size="compact">
              {siteConfig.primaryCtaLabel}
            </Button>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen(true)}
            className="v-pressable inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--v-radius-sm)] border border-[var(--v-hairline)] text-[var(--v-ink)] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        returnFocusTo={menuBtnRef}
      />
    </>
  );
}
