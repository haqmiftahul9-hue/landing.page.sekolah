import { useEffect, useId, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/contentData';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handleDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handleUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handleDown);
    dialog.addEventListener('pointerup', handleUp);
    return () => {
      dialog.removeEventListener('pointerdown', handleDown);
      dialog.removeEventListener('pointerup', handleUp);
    };
  }, []);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isOpen || activeIndex === null || items.length < 2) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      className="gallery-dialog"
    >
      {activeItem && activeIndex !== null && (
        <div className="bg-surface border border-on-surface/15 rounded-2xl overflow-hidden text-on-surface flex flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-on-surface/10 bg-surface">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-surface-sage text-on-surface-sage px-3.5 py-1 font-label text-label-sm">
                {activeItem.category}
              </span>
              <span className="inline-flex items-center rounded-full bg-accent-container text-on-accent-container px-3.5 py-1 font-label text-label-sm">
                {activeItem.unitLabel}
              </span>
              <span className="font-label text-label-md text-on-surface-muted tabular-nums ml-1">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Tutup pratinjau foto"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-stone text-on-surface hover:bg-surface-sage transition-colors duration-state-change shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bg-surface-stone relative flex items-center justify-center max-h-[65dvh] overflow-hidden">
            <img
              src={activeItem.imageUrl}
              alt={activeItem.imageAlt}
              className="w-full max-h-[65dvh] object-contain"
            />
          </div>

          <div className="p-5 lg:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-5 bg-surface border-t border-on-surface/10">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <div className="flex items-center gap-2 font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                <span>{activeItem.dateLabel}</span>
              </div>
              <h1 id={titleId} className="font-headline text-headline-sm text-on-surface">
                {activeItem.title}
              </h1>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {activeItem.caption}
              </p>
            </div>

            {items.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-stone border border-on-surface/10 text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-stone border border-on-surface/10 text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
