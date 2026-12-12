import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale, UI_COPY } from '../data/content';
import { AppIcon } from './AppIcon';

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#flujo', label: UI_COPY.nav.flow[locale] },
    { href: '#capturas', label: UI_COPY.nav.screenshots[locale] },
    { href: '#documentacion', label: UI_COPY.nav.docs[locale] },
    { href: '#descargas', label: UI_COPY.nav.downloads[locale] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0d0f14]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single brand element */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] rounded"
        >
          <AppIcon className="h-6 w-6 shrink-0" />
          <span>Open With Code</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label={locale === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9da3ae]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] rounded py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#descargas"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#3574f0] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(53,116,240,0.65)] transition-all duration-150 hover:bg-[#4b85f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0f14]"
          >
            {UI_COPY.nav.cta[locale]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={locale === 'es' ? 'Abrir menú' : 'Toggle menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/10 bg-[#16181f] p-2 text-[#dfe1e5] hover:bg-[#1e212b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0d0f14]/95 backdrop-blur-xl px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#9da3ae]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-[#dfe1e5] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#descargas"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#3574f0] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4b85f5]"
            >
              {UI_COPY.nav.cta[locale]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
