import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Locale } from '../data/content';
import { AppIcon } from './AppIcon';
import { ImageLightbox } from './ImageLightbox';

interface LauncherScreenshotProps {
  locale: Locale;
}

export function LauncherScreenshot({ locale }: LauncherScreenshotProps) {
  const [imgError, setImgError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const alt =
    locale === 'es'
      ? 'Ventana principal del lanzador Open With Code en Linux'
      : 'Open With Code main launcher window on Linux';

  return (
    <div className="bg-[#0d0f14] p-3">
      {!imgError ? (
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={
            locale === 'es'
              ? 'Ampliar la captura del lanzador Open With Code'
              : 'Enlarge the Open With Code launcher screenshot'
          }
          className="group relative block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
        >
          <img
            src="./captures/0.png"
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="mx-auto w-full max-h-[560px] rounded-lg border border-white/[0.07] object-contain"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0d0f14]/85 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
            {locale === 'es' ? 'Ampliar' : 'Enlarge'}
          </span>
        </button>
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg border border-white/10 bg-[#16181f] p-6 text-center">
          <AppIcon className="h-10 w-10 mb-2" />
          <p className="text-sm font-medium text-[#dfe1e5]">Open With Code</p>
        </div>
      )}

      <ImageLightbox
        open={lightboxOpen}
        src="./captures/0.png"
        alt={alt}
        caption={
          <>
            <span className="font-mono text-xs text-[#5b96ff]">
              {locale === 'es' ? 'Captura original' : 'Original screenshot'}
            </span>
            <span className="mt-1 block text-white">Open With Code</span>
          </>
        }
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
