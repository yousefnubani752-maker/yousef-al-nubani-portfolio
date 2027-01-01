import { useCallback, useState } from 'react';
import { Aperture, ArrowDownRight, ArrowDownLeft } from 'lucide-react';
import { HERO_IMAGE } from '../data/photos';

const HERO_SLIDES = [
  {
    src: HERO_IMAGE,
    code: '01',
    meta: 'CANON EOS 750D · 50mm · f/2.0',
    labelEn: 'Behind the lens, Amman',
    labelAr: 'خلف العدسة، عمّان',
  },
  {
    src: './photos/food/food-03.jpg',
    code: '02',
    meta: 'FOOD · 50mm · f/2.8',
    labelEn: 'Culinary light & texture',
    labelAr: 'إضاءة وملمس الطعام',
  },
  {
    src: './photos/people/people-04.jpg',
    code: '03',
    meta: 'PEOPLE · 50mm · f/1.8',
    labelEn: 'Unposed portrait study',
    labelAr: 'بورتريه عفوي بإضاءة طبيعية',
  },
  {
    src: './photos/places/places-01.jpg',
    code: '04',
    meta: 'PLACES · 35mm · f/4.0',
    labelEn: 'Amman street geometry',
    labelAr: 'هندسة شوارع عمّان',
  },
  {
    src: './photos/food/food-02.jpg',
    code: '05',
    meta: 'FOOD · 50mm · f/2.5',
    labelEn: 'Artisan bakery frame',
    labelAr: 'لقطة مخبوزات حرفية',
  },
];

export default function Hero({ lang, t }) {
  const isRtl = lang === 'ar';
  const [slideIdx, setSlideIdx] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [isSnapping, setIsSnapping] = useState(false);

  const slide = HERO_SLIDES[slideIdx];

  const triggerShutter = useCallback(
    (nextIndex) => {
      if (isSnapping) return;
      setIsSnapping(true);
      setFlashKey((k) => k + 1);
      window.setTimeout(() => {
        setSlideIdx((prev) =>
          typeof nextIndex === 'number' ? nextIndex : (prev + 1) % HERO_SLIDES.length
        );
      }, 320);
      window.setTimeout(() => {
        setIsSnapping(false);
      }, 790);
    },
    [isSnapping]
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#CBDDD1] pb-20 pt-10 sm:pb-28 sm:pt-14"
    >
      {/* Full-Screen Mechanical Lens Shutter Overlay (Snap a Photo) */}
      {flashKey > 0 && (
        <div
          key={`lens-overlay-${flashKey}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          <div className="fullscreen-blackout absolute inset-0 bg-[#141414]" />
          <div className="fullscreen-blade-top absolute inset-x-0 top-0 h-1/2 border-b border-[#457D58]/60 bg-[#141414]" />
          <div className="fullscreen-blade-bottom absolute inset-x-0 bottom-0 h-1/2 border-t border-[#457D58]/60 bg-[#141414]" />

          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="fullscreen-iris-ring h-[92vmax] w-[92vmax]">
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="rgba(69, 125, 88, 0.75)"
                strokeWidth="1.2"
              />
              <circle
                cx="100"
                cy="100"
                r="62"
                fill="none"
                stroke="rgba(203, 221, 209, 0.4)"
                strokeWidth="0.7"
                strokeDasharray="4 6"
              />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="12"
                  x2="152"
                  y2="78"
                  stroke="rgba(69, 125, 88, 0.8)"
                  strokeWidth="1.2"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </svg>
          </div>

          <div
            className="shutter-flash absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(203, 221, 209, 0.85) 0%, rgba(69, 125, 88, 0.35) 55%, transparent 100%)',
            }}
          />
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Poster Top Typography */}
        <div className="animate-fade-up text-center">
          <h1
            className={`font-poster-display uppercase text-[#141414] select-none ${
              isRtl
                ? 'text-[clamp(2.8rem,9vw,6.2rem)] font-medium leading-[1.25]'
                : 'text-[clamp(4.2rem,14vw,9.5rem)] font-light leading-[0.88]'
            }`}
          >
            {t.hero.displayTitle}
          </h1>

          <div className={`mx-auto flex max-w-3xl justify-end px-2 ${isRtl ? 'mt-5' : 'mt-3'}`}>
            <p className="text-sm font-medium tracking-wide text-[#141414]/80 sm:text-base">
              {t.hero.authorLine}
            </p>
          </div>

          <p className="font-poster-sub mx-auto mt-6 max-w-xl text-lg leading-snug tracking-wider text-[#141414] sm:mt-8 sm:text-2xl">
            {t.hero.quote}
          </p>
        </div>

        {/* Centerpiece: Large Solid Leaf-Green Circle + Black-Framed Camera Deck + Portfolio Folder */}
        <div className="animate-fade-up relative mx-auto mt-10 flex max-w-3xl flex-col items-center sm:mt-14">
          <div className="relative flex w-full items-center justify-center py-6 sm:py-10">
            {/* Large Solid Leaf-Green Circle */}
            <div
              aria-hidden="true"
              className="h-[300px] w-[300px] rounded-full bg-[#457D58] sm:h-[430px] sm:w-[430px] md:h-[480px] md:w-[480px]"
            />

            {/* Interactive Black Camera Preview Plate */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                key={`plate-${flashKey}`}
                className={`relative w-[240px] rounded-2xl border-2 border-[#141414] bg-[#141414] p-2.5 shadow-2xl sm:w-[310px] md:w-[340px] ${
                  flashKey > 0 ? 'camera-recoil' : ''
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0D0D0D]">
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={isRtl ? slide.labelAr : slide.labelEn}
                    className={`iris-reveal h-full w-full object-cover object-center ${
                      slideIdx === 0 ? 'grayscale contrast-110' : ''
                    }`}
                  />

                  {/* Subtle viewfinder corner brackets */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-3 opacity-60">
                    <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#457D58]" />
                    <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[#457D58]" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#457D58]" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#457D58]" />
                  </div>

                  {/* Captured RAW badge after shutter */}
                  {flashKey > 0 && (
                    <div
                      key={`badge-${flashKey}`}
                      aria-live="polite"
                      className="captured-badge pointer-events-none absolute start-3 top-3 z-20 flex items-center gap-1.5 rounded-md border border-[#457D58] bg-[#141414]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#CBDDD1]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#457D58]" />
                      <span>{isRtl ? 'تم الالتقاط · RAW' : 'CAPTURED · RAW'}</span>
                    </div>
                  )}
                </div>

                {/* Tactile Snap a Photo Control Bar */}
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1 pt-0.5">
                  <button
                    type="button"
                    onClick={() => triggerShutter()}
                    aria-label={isRtl ? 'التقط صورة للانتقال للقطة التالية' : 'Snap a photo to preview next frame'}
                    className="group relative inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#457D58] bg-[#457D58] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7F4] transition-colors hover:bg-[#366546] cursor-pointer"
                  >
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      {flashKey > 0 && (
                        <span
                          key={`ring-${flashKey}`}
                          aria-hidden="true"
                          className="shutter-ring-pulse pointer-events-none absolute inset-0 rounded-full border border-[#CBDDD1]"
                        />
                      )}
                      <Aperture
                        key={`ap-${flashKey}`}
                        className={`h-4 w-4 ${flashKey > 0 ? 'aperture-spin' : ''}`}
                      />
                    </span>
                    <span>{isRtl ? 'التقط صورة' : 'Snap a photo'}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[11px] text-[#CBDDD1]/75">
                      {slide.code}/05
                    </span>
                    <div className="flex items-center gap-1">
                      {HERO_SLIDES.map((s, i) => (
                        <button
                          key={s.code}
                          type="button"
                          onClick={() => triggerShutter(i)}
                          aria-label={`Frame ${s.code}`}
                          className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                          style={{
                            width: i === slideIdx ? '1.1rem' : '0.4rem',
                            backgroundColor:
                              i === slideIdx ? '#457D58' : 'rgba(203, 221, 209, 0.35)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stylized Deep Leaf-Green Portfolio Folder Card with Black Accent CTA */}
          <div className="relative mt-4 w-full max-w-xl sm:mt-6">
            <div className="ms-6 h-6 w-36 rounded-t-2xl bg-[#366546] sm:ms-8 sm:h-7 sm:w-44" />

            <div className="relative rounded-2xl rounded-ts-none bg-[#457D58] p-6 text-[#F4F7F4] shadow-xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/30 bg-[#141414] text-[#CBDDD1]">
                  {isRtl ? (
                    <ArrowDownLeft className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </span>
                <span className="font-poster-sub text-sm tracking-widest text-[#CBDDD1]">
                  {t.hero.folderYear}
                </span>
              </div>

              <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#CBDDD1] sm:text-sm">
                {t.hero.folderRoles}
              </p>

              <div className="mt-1 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <p className="font-poster-display text-5xl font-semibold leading-none tracking-wide text-[#F4F7F4] sm:text-6xl">
                  {t.hero.folderTitle}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#141414] px-5 py-2.5 text-sm font-semibold text-[#F4F7F4] transition-transform hover:-translate-y-0.5 hover:bg-[#262626]"
                  >
                    {t.hero.viewPortfolio}
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#141414]/60 bg-[#141414]/15 px-5 py-2.5 text-sm font-medium text-[#F4F7F4] transition-colors hover:bg-[#141414] hover:text-[#F4F7F4]"
                  >
                    {t.hero.getInTouch}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
