import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Locale, SCREENSHOTS, UI_COPY } from '../data/content';
import { ImageLightbox } from './ImageLightbox';

interface ScreenshotTourProps {
  locale: Locale;
}

export function ScreenshotTour({ locale }: ScreenshotTourProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = SCREENSHOTS[activeIndex] ?? SCREENSHOTS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SCREENSHOTS.length);
  };

  return (
    <section id="capturas" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              {UI_COPY.tour.heading[locale]}
            </h2>
            <p className="mt-4 text-base text-[#9da3ae] leading-relaxed">
              {UI_COPY.tour.subheading[locale]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs tabular-nums text-[#9da3ae] mr-2">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(SCREENSHOTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={locale === 'es' ? 'Vista anterior' : 'Previous view'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#16181f]/90 text-[#dfe1e5] hover:bg-[#1e212b] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={locale === 'es' ? 'Vista siguiente' : 'Next view'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#16181f]/90 text-[#dfe1e5] hover:bg-[#1e212b] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive View Selector */}
        <div
          role="tablist"
          aria-label={locale === 'es' ? 'Vistas de la aplicación' : 'Application views'}
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#16181f]/85 backdrop-blur-md p-1.5 mb-6"
        >
          {SCREENSHOTS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] ${
                  isSelected
                    ? 'bg-[#3574f0] text-white'
                    : 'text-[#9da3ae] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {item.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Screenshot Stage + Editorial Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 hero-frame-glow rounded-2xl p-[1px] shadow-[0_24px_70px_-25px_rgba(53,116,240,0.35)]">
            <div className="rounded-[15px] bg-[#16181f] p-3 overflow-hidden">
              <div className="rounded-lg bg-[#0d0f14] border border-white/[0.07] overflow-hidden flex items-center justify-center min-h-[260px] sm:min-h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full flex items-center justify-center"
                  >
                    {!failedImages[current.id] ? (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`${current.title[locale]} — ${
                          locale === 'es' ? 'ampliar imagen' : 'enlarge image'
                        }`}
                        className="group relative flex w-full cursor-zoom-in items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
                      >
                        <img
                          src={current.src}
                          alt={current.title[locale]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                          }
                          className="w-full max-h-[500px] object-contain"
                        />
                        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0d0f14]/85 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" />
                          {locale === 'es' ? 'Ampliar' : 'Enlarge'}
                        </span>
                      </button>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-10 text-center">
                        <Monitor className="h-10 w-10 text-[#3574f0] mb-3" />
                        <p className="font-display text-base font-semibold text-white">
                          {current.label[locale]}
                        </p>
                        <p className="mt-1 text-sm text-[#9da3ae] max-w-md">
                          {current.title[locale]}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-7">
            <div className="text-xs font-mono text-[#5b96ff]">
              {String(activeIndex + 1).padStart(2, '0')} · {current.label[locale]}
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white text-balance">
              {current.title[locale]}
            </h3>
            <p className="mt-3 text-sm text-[#9da3ae] leading-relaxed">
              {current.description[locale]}
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
              {current.highlights[locale].map((point) => (
                <li
                  key={point}
                  className="text-sm text-[#dfe1e5] leading-relaxed"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ImageLightbox
        open={lightboxOpen}
        src={current.src}
        alt={current.title[locale]}
        caption={
          <>
            <span className="font-mono text-xs text-[#5b96ff]">
              {String(activeIndex + 1).padStart(2, '0')} · {current.label[locale]}
            </span>
            <span className="mt-1 block text-white">{current.title[locale]}</span>
          </>
        }
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
