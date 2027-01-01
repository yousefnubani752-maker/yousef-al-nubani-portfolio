import { useState, useMemo, useRef } from 'react';
import { Expand, Grid2x2, LayoutGrid, ArrowDownRight, ArrowDownLeft } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import Lightbox from './Lightbox';

const CATEGORIES = ['all', 'food', 'people', 'places'];

function TiltPlate({ photo, plateCode, title, caption, eager, onOpen, openLabel }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const [loaded, setLoaded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const imgSrc = retryCount > 0 ? `${photo.imageUrl}?r=${retryCount}` : photo.imageUrl;

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    setStyle({
      transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`,
    });
    setSheen({ x: px * 100, y: py * 100 });
  };

  const handlePointerLeave = () => {
    setStyle({
      transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
    });
  };

  return (
    <figure className="gallery-masonry-item m-0">
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${title} — ${openLabel}`}
        style={style}
        className="tilt-card group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#F4F7F4]/12 bg-[#1B1B1B] text-start focus:outline-none focus:ring-2 focus:ring-[#457D58]"
      >
        <div className="relative min-h-[220px] overflow-hidden bg-[#111111]">
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-[#1E1E1E]"
            />
          )}
          <img
            src={imgSrc}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            alt={`${title} — ${caption}`}
            onLoad={() => setLoaded(true)}
            onError={() => {
              if (retryCount < 2) {
                window.setTimeout(() => setRetryCount((c) => c + 1), 600);
              }
            }}
            className={`block h-auto w-full transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Optical specular sheen following cursor */}
          <div
            aria-hidden="true"
            className="tilt-sheen absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(203, 221, 209, 0.24) 0%, rgba(69, 125, 88, 0.08) 38%, transparent 65%)`,
            }}
          />

          {/* Hover frame metadata overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(14, 14, 14, 0.92) 100%)',
            }}
          >
            <div>
              <p className="text-sm font-semibold text-[#F4F7F4]">{title}</p>
              <p className="text-xs text-[#CBDDD1]/85">{caption}</p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#457D58] bg-[#141414]/85 text-[#CBDDD1]">
              <Expand size={14} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-[#F4F7F4]/10 bg-[#1B1B1B] px-4 py-3">
          <span className="text-sm font-medium text-[#F4F7F4] transition-colors duration-200 group-hover:text-[#CBDDD1]">
            {title}
          </span>
          <span className="font-mono text-xs font-semibold text-[#63A378]">
            {plateCode}
          </span>
        </div>
      </button>
    </figure>
  );
}

export default function PortfolioGallery({ lang, t }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('editorial');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return PHOTOS;
    return PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(
    () => ({
      all: PHOTOS.length,
      food: PHOTOS.filter((p) => p.category === 'food').length,
      people: PHOTOS.filter((p) => p.category === 'people').length,
      places: PHOTOS.filter((p) => p.category === 'places').length,
    }),
    []
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#CBDDD1]/10 bg-[#0E100F] py-20 sm:py-28"
    >
      {/* Wide Spacious Container so photos breathe like v2 */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header + Filter Pills + View Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-end gap-3">
              <h2 className="font-poster-display text-6xl font-normal uppercase leading-none text-[#F4F7F4] sm:text-7xl">
                {t.gallery.title}
              </h2>
              <ArrowIcon className="mb-1.5 h-8 w-8 text-[#63A378] sm:h-10 sm:w-10" strokeWidth={2.2} />
            </div>
            <p className="mt-3 text-sm text-[#CBDDD1]/75 sm:text-base">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
            {/* Large, Crisp, Easy-to-Click Category Filter Pills */}
            <div
              role="tablist"
              aria-label={t.gallery.title}
              className="flex flex-wrap gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-[#457D58] text-[#F4F7F4] font-semibold shadow-md'
                        : 'border border-[#CBDDD1]/20 bg-[#161A18] text-[#CBDDD1] hover:border-[#457D58] hover:text-[#F4F7F4]'
                    }`}
                  >
                    <span>{t.gallery.filters[category]}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                        isActive
                          ? 'bg-[#141414]/25 text-[#F4F7F4]'
                          : 'bg-[#F4F7F4]/10 text-[#63A378]'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Editorial vs Contact Sheet View Toggle */}
            <div className="inline-flex items-center rounded-full border border-[#CBDDD1]/20 bg-[#161A18] p-1">
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                aria-pressed={viewMode === 'editorial'}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'editorial'
                    ? 'bg-[#457D58] text-[#F4F7F4]'
                    : 'text-[#CBDDD1]/75 hover:text-[#F4F7F4]'
                }`}
              >
                <LayoutGrid size={14} aria-hidden="true" />
                <span>{t.gallery.viewEditorial}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                aria-pressed={viewMode === 'sheet'}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'sheet'
                    ? 'bg-[#457D58] text-[#F4F7F4]'
                    : 'text-[#CBDDD1]/75 hover:text-[#F4F7F4]'
                }`}
              >
                <Grid2x2 size={14} aria-hidden="true" />
                <span>{t.gallery.viewSheet}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Wide Rich Black Exhibition Frame with generous spacing */}
        <div className="mt-10 rounded-2xl border border-[#CBDDD1]/10 bg-[#151817] p-4 shadow-xl sm:p-7 lg:p-9">
          {filteredPhotos.length === 0 ? (
            <div className="py-16 text-center text-[#CBDDD1]/75">
              {t.gallery.emptyState}
            </div>
          ) : viewMode === 'editorial' ? (
            <div className="gallery-masonry">
              {filteredPhotos.map((photo, index) => (
                <TiltPlate
                  key={photo.id}
                  photo={photo}
                  plateCode={String(index + 1).padStart(2, '0')}
                  title={lang === 'ar' ? photo.titleAr : photo.titleEn}
                  caption={lang === 'ar' ? photo.descriptionAr : photo.descriptionEn}
                  eager={index < 6}
                  openLabel={t.gallery.viewImage}
                  onOpen={() => setLightboxIndex(index)}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredPhotos.map((photo, index) => {
                const title = lang === 'ar' ? photo.titleAr : photo.titleEn;
                const plateCode = String(index + 1).padStart(2, '0');
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${title} — ${t.gallery.viewImage}`}
                    className="group flex min-w-0 cursor-pointer flex-col rounded-lg border border-[#F4F7F4]/12 bg-[#1B1B1B] p-2.5 text-start transition-transform duration-200 hover:-translate-y-1 hover:border-[#457D58]"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden rounded bg-[#0D0D0D]">
                      <img
                        src={photo.imageUrl}
                        loading="lazy"
                        decoding="async"
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate text-[#CBDDD1]">{title}</span>
                      <span className="font-mono shrink-0 text-[#63A378]">{plateCode}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Palette Swatches Bar */}
          <div className="mt-6 grid grid-cols-3 gap-3" aria-hidden="true">
            <div className="h-10 rounded bg-[#457D58] sm:h-11" />
            <div className="h-10 rounded bg-[#CBDDD1] sm:h-11" />
            <div className="h-10 rounded border border-[#F4F7F4]/15 bg-[#0A0A0A] sm:h-11" />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-9 w-1 bg-[#457D58]" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBDDD1]/60">
              {t.gallery.categoryMetaLabel}
            </p>
            <p className="text-base font-semibold text-[#F4F7F4]">
              {t.gallery.filters[activeCategory]} ({filteredPhotos.length})
            </p>
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={filteredPhotos}
          currentIndex={lightboxIndex}
          lang={lang}
          t={t}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
