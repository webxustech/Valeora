import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { ValeoraLogo } from '../brand/ValeoraLogo';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ground-dark v-grain v-hairline-t v-defer-section">
      <div className="v-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="VALEORA Home" className="text-[var(--v-display-ink)]">
              <ValeoraLogo variant="full" />
            </Link>
            <p className="v-body mt-5 text-[var(--v-ink-soft)]">{siteConfig.colophonNote}</p>
          </div>

          <div className="lg:col-span-2">
            <p className="v-label mb-4 text-[var(--v-accent)]">Directory</p>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="v-link-underline font-sans text-sm text-[var(--v-ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="v-label mb-4 text-[var(--v-accent)]">Ateliers</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {siteConfig.studios.map((studio) => (
                <div key={studio.city} className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[var(--v-display-ink)]">
                    {studio.city}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--v-ink-soft)]">
                    {studio.address}
                  </p>
                  <p className="v-meta text-xs text-[var(--v-ink)]">{studio.phone}</p>
                  <a
                    href={`mailto:${studio.email}`}
                    className="v-link-underline inline-block text-xs text-[var(--v-accent)]"
                  >
                    {studio.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 pt-6 v-hairline-t sm:flex-row sm:items-center sm:justify-between">
          <p className="v-meta text-xs text-[var(--v-ink-soft)]">
            {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="v-meta text-xs text-[var(--v-ink-soft)]">
            Milan, London, New York
          </p>
        </div>
      </div>
    </footer>
  );
}
