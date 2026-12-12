import { ALL_RELEASES_URL, Locale, REPO_URL, UI_COPY } from '../data/content';
import { AppIcon } from './AppIcon';

interface FooterProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
}

export function Footer({ locale, onChangeLocale }: FooterProps) {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#0d0f14]/90 backdrop-blur-md py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <AppIcon className="h-8 w-8 shrink-0" />
          <div>
            <div className="font-display text-base font-bold text-white">
              Open With Code
            </div>
            <p className="mt-0.5 text-xs text-[#808794]">
              {locale === 'es'
                ? 'Proyecto de código abierto para la comunidad Linux · Publicado en GitHub.'
                : 'Open-source project for the Linux developer community · Hosted on GitHub.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9da3ae]">
          <a href="#flujo" className="hover:text-white transition-colors">
            {UI_COPY.nav.flow[locale]}
          </a>
          <a href="#capturas" className="hover:text-white transition-colors">
            {UI_COPY.nav.screenshots[locale]}
          </a>
          <a href="#documentacion" className="hover:text-white transition-colors">
            {UI_COPY.nav.docs[locale]}
          </a>
          <a href="#descargas" className="hover:text-white transition-colors">
            {UI_COPY.nav.downloads[locale]}
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={ALL_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Releases
          </a>

          <div
            role="group"
            aria-label={locale === 'es' ? 'Idioma de la página' : 'Page language'}
            className="flex items-center gap-1 rounded-md border border-white/10 bg-[#16181f] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLocale('es')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                locale === 'es'
                  ? 'bg-[#3574f0] text-white'
                  : 'text-[#9da3ae] hover:text-white'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLocale('en')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                locale === 'en'
                  ? 'bg-[#3574f0] text-white'
                  : 'text-[#9da3ae] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
