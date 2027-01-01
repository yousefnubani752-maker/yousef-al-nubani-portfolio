import { useEffect, useRef, useCallback, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({
  photos,
  currentIndex,
  lang,
  t,
  onClose,
  onChangeIndex,
}) {
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const isRtl = lang === 'ar';

  const photo = photos[currentIndex];
  const total = photos.length;

  const goPrev = useCallback(() => {
    onChangeIndex((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onChangeIndex]);

  const goNext = useCallback(() => {
    onChangeIndex((currentIndex + 1) % total);
  }, [currentIndex, total, onChangeIndex]);

  // Reset load state & preload adjacent photos so switching is instant
  useEffect(() => {
    setImgLoaded(false);
    setRetryCount(0);

    if (total > 1) {
      const nextPhoto = photos[(currentIndex + 1) % total];
      const prevPhoto = photos[(currentIndex - 1 + total) % total];
      if (nextPhoto) {
        const imgNext = new Image();
        imgNext.src = nextPhoto.imageUrl;
      }
      if (prevPhoto) {
        const imgPrev = new Image();
        imgPrev.src = prevPhoto.imageUrl;
      }
    }
  }, [currentIndex, photos, total]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        isRtl ? goPrev() : goNext();
      }
      if (e.key === 'ArrowLeft') {
        isRtl ? goNext() : goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goNext, goPrev, isRtl]);

  if (!photo) return null;

  const title = lang === 'ar' ? photo.titleAr : photo.titleEn;
  const description = lang === 'ar' ? photo.descriptionAr : photo.descriptionEn;
  const categoryLabel = t.gallery.filters[photo.category];
  const imgSrc = retryCount > 0 ? `${photo.imageUrl}?retry=${retryCount}` : photo.imageUrl;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        isRtl ? goPrev() : goNext();
      } else {
        isRtl ? goNext() : goPrev();
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141414]/96 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#457D58] px-3.5 py-1 text-xs font-semibold text-[#F4F7F4]">
            {categoryLabel}
          </span>
          <span className="font-mono text-xs font-medium text-[#CBDDD1]">
            {currentIndex + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.lightbox.close}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F7F4]/25 bg-[#F4F7F4]/10 text-[#F4F7F4] transition-colors hover:bg-[#457D58] hover:border-[#457D58] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.lightbox.previous}
            className="absolute start-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F7F4]/25 bg-[#141414]/85 text-[#F4F7F4] transition-colors hover:border-[#457D58] hover:bg-[#457D58] sm:start-3 sm:h-12 sm:w-12 cursor-pointer"
          >
            {isRtl ? <ChevronRight className="h-6 w-6" /> : <ChevronLeft className="h-6 w-6" />}
          </button>
        )}

        <figure className="animate-modal-in relative flex max-h-[74vh] w-full flex-col items-center justify-center px-12 sm:px-16">
          {!imgLoaded && (
            <div className="flex h-48 w-48 items-center justify-center">
              <span className="h-9 w-9 animate-spin rounded-full border-2 border-[#457D58] border-t-transparent" />
            </div>
          )}
          <img
            key={`${photo.id}-${retryCount}`}
            src={imgSrc}
            alt={title}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              if (retryCount < 2) {
                window.setTimeout(() => setRetryCount((c) => c + 1), 600);
              }
            }}
            className={`max-h-[70vh] w-auto max-w-full rounded-lg border-2 border-[#457D58]/70 object-contain shadow-2xl transition-opacity duration-300 ${
              imgLoaded ? 'opacity-100' : 'absolute opacity-0'
            }`}
          />
        </figure>

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.lightbox.next}
            className="absolute end-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F7F4]/25 bg-[#141414]/85 text-[#F4F7F4] transition-colors hover:border-[#457D58] hover:bg-[#457D58] sm:end-3 sm:h-12 sm:w-12 cursor-pointer"
          >
            {isRtl ? <ChevronLeft className="h-6 w-6" /> : <ChevronRight className="h-6 w-6" />}
          </button>
        )}
      </div>

      <div
        className="mx-auto w-full max-w-3xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-[#F4F7F4] sm:text-xl">{title}</h3>
        <p className="mt-1 text-sm text-[#CBDDD1]">{description}</p>
        <p className="mt-2 text-[11px] text-[#CBDDD1]/65">{t.lightbox.swipeHint}</p>
      </div>
    </div>
  );
}
