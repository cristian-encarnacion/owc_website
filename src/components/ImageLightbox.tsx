import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ImageLightboxProps {
  open: boolean;
  src: string;
  alt: string;
  caption?: ReactNode;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ImageLightbox({
  open,
  src,
  alt,
  caption,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const handlersRef = useRef({ onClose, onPrev, onNext });
  handlersRef.current = { onClose, onPrev, onNext };

  useEffect(() => {
    if (!open) {
      return;
    }

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      const handlers = handlersRef.current;
      if (event.key === 'Escape') {
        handlers.onClose();
      } else if (event.key === 'ArrowLeft' && handlers.onPrev) {
        handlers.onPrev();
      } else if (event.key === 'ArrowRight' && handlers.onNext) {
        handlers.onNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus();
    };
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar imagen"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#16181f]/90 text-[#dfe1e5] transition-colors hover:bg-[#1e212b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0]"
          >
            <X className="h-5 w-5" />
          </button>

          {onPrev ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onPrev();
              }}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#16181f]/90 text-[#dfe1e5] transition-colors hover:bg-[#1e212b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          {onNext ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onNext();
              }}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#16181f]/90 text-[#dfe1e5] transition-colors hover:bg-[#1e212b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}

          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-full max-w-full flex-col items-center gap-3"
          >
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] max-w-[92vw] rounded-xl border border-white/10 bg-[#0d0f14] object-contain shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]"
            />
            {caption ? (
              <figcaption className="max-w-2xl text-center text-sm text-[#9da3ae]">
                {caption}
              </figcaption>
            ) : null}
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
