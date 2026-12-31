import { useState, useMemo } from 'react';
import { Expand, ArrowDownRight, ArrowDownLeft } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import Lightbox from './Lightbox';

const CATEGORIES = ['all', 'food', 'people', 'places'];

export default function PortfolioGallery({ lang, t }) {
  const [activeCategory, setActiveCategory] = useState('all');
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
      className="scroll-mt-20 border-t border-[#262626]/10 bg-[#CBDDD1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-end gap-3">
              <h2 className="font-poster-display text-6xl font-normal uppercase leading-none text-[#262626] sm:text-7xl">
                {t.gallery.title}
              </h2>
              <ArrowIcon className="mb-1.5 h-8 w-8 text-[#457D58] sm:h-10 sm:w-10" strokeWidth={2.2} />
            </div>
            <p className="mt-3 text-sm text-[#262626]/75 sm:text-base">
              {t.gallery.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.gallery.title}
            className="flex flex-wrap gap-2"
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
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#457D58] text-[#F4F7F4] font-semibold'
                      : 'border border-[#457D58]/35 bg-[#F4F7F4]/60 text-[#262626] hover:border-[#457D58] hover:bg-[#F4F7F4]'
                  }`}
                >
                  <span>{t.gallery.filters[category]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                      isActive
                        ? 'bg-[#F4F7F4]/20 text-[#F4F7F4]'
                        : 'bg-[#457D58]/10 text-[#457D58]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Light Editorial Frame (Layout Reference #6) */}
        <div className="mt-10 rounded-xl bg-[#F4F7F4] p-3 shadow-sm sm:p-4 md:p-5">
          {filteredPhotos.length === 0 ? (
            <div className="py-16 text-center text-[#262626]/70">
              {t.gallery.emptyState}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 lg:gap-4">
              {filteredPhotos.map((photo, index) => {
                const title = lang === 'ar' ? photo.titleAr : photo.titleEn;
                const categoryLabel = t.gallery.filters[photo.category];

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${title} — ${t.gallery.viewImage}`}
                    className="group relative aspect-[4/5] w-full overflow-hidden bg-[#262626]/10 text-start focus:outline-none focus:ring-2 focus:ring-[#457D58] cursor-pointer"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover grayscale contrast-[1.06] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    />

                    {/* Subtle hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F7F4]/90 text-[#262626] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-4 text-[#F4F7F4] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-block rounded-full bg-[#457D58] px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-[#F4F7F4]">
                        {categoryLabel}
                      </span>
                      <h3 className="mt-1.5 text-base font-semibold">{title}</h3>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Color Swatches Bar inside the light frame (Layout Reference #6) */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3" aria-hidden="true">
            <div className="h-10 bg-[#457D58] sm:h-12" />
            <div className="h-10 bg-[#CBDDD1] sm:h-12" />
            <div className="h-10 bg-[#262626] sm:h-12" />
          </div>
        </div>

        {/* Category Meta Label below frame (Layout Reference #6) */}
        <div className="mt-6 flex items-center gap-3">
          <span className="h-9 w-1 bg-[#457D58]" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#262626]/65">
              {t.gallery.categoryMetaLabel}
            </p>
            <p className="text-base font-semibold text-[#262626]">
              {t.gallery.filters[activeCategory]} ({filteredPhotos.length})
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal (Full Color High-Res Preview) */}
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
