import { useState } from 'react';
import { ArrowUpRight, BookOpen, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedBackdrop } from './components/AnimatedBackdrop';
import { AppIcon } from './components/AppIcon';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { DocumentationHub } from './components/DocumentationHub';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { LauncherSimulator } from './components/LauncherSimulator';
import { Navbar } from './components/Navbar';
import { ScreenshotTour } from './components/ScreenshotTour';
import { Locale, REPO_URL, UI_COPY } from './data/content';

export default function App() {
  const [locale, setLocale] = useState<Locale>('es');

  return (
    <div id="top" className="relative min-h-screen bg-[#0d0f14] text-[#dfe1e5]">
      <AnimatedBackdrop />

      <div className="relative z-10">
        <Navbar locale={locale} />

        <main>
          {/* Dramatic Centered Hero over Animated Canvas */}
          <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
            <div className="mx-auto max-w-6xl px-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-3xl text-center"
              >
                <div className="inline-flex items-center justify-center gap-3 mb-6">
                  <AppIcon className="h-9 w-9 shrink-0 shadow-[0_8px_24px_-6px_rgba(53,116,240,0.6)]" />
                  <span className="text-xs sm:text-sm font-medium text-[#6ca4ff]">
                    {UI_COPY.hero.kicker[locale]}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.05] text-balance">
                  {locale === 'es' ? (
                    <>
                      Lanza cualquier proyecto desde el teclado{' '}
                      <span className="bg-gradient-to-r from-[#5b96ff] via-[#8bb8ff] to-white bg-clip-text text-transparent">
                        en milisegundos.
                      </span>
                    </>
                  ) : (
                    <>
                      Launch any project from your keyboard{' '}
                      <span className="bg-gradient-to-r from-[#5b96ff] via-[#8bb8ff] to-white bg-clip-text text-transparent">
                        in milliseconds.
                      </span>
                    </>
                  )}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#9da3ae] leading-relaxed max-w-2xl mx-auto">
                  {UI_COPY.hero.subhead[locale]}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href="#descargas"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3574f0] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_12px_32px_-8px_rgba(53,116,240,0.7)] transition-all duration-150 hover:bg-[#4b85f5] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0f14]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>{UI_COPY.hero.primaryCta[locale]}</span>
                  </a>

                  <a
                    href="#documentacion"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#16181f]/80 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-[#dfe1e5] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
                  >
                    <BookOpen className="h-4 w-4 text-[#5b96ff] shrink-0" />
                    <span>{UI_COPY.hero.docsCta[locale]}</span>
                  </a>

                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-3.5 text-sm font-medium text-[#9da3ae] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] rounded-lg"
                  >
                    <span>{UI_COPY.hero.secondaryCta[locale]}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                <p className="mt-6 text-xs text-[#808794]">
                  {UI_COPY.hero.metaLine[locale]}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 sm:mt-14 mx-auto max-w-4xl"
              >
                <LauncherSimulator locale={locale} />
              </motion.div>
            </div>
          </section>

          <CapabilitiesBento locale={locale} />
          <ScreenshotTour locale={locale} />
          <DocumentationHub locale={locale} />
          <DownloadSection locale={locale} />
        </main>

        <Footer locale={locale} onChangeLocale={setLocale} />
      </div>
    </div>
  );
}
