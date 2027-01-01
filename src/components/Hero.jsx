import { useCallback, useRef, useState } from 'react';
import { Aperture, ArrowDown, Camera } from 'lucide-react';
import { HERO_IMAGE, PHOTOS } from '../data/photos';

const HERO_SLIDES = [
  {
    src: HERO_IMAGE,
    code: '01',
    focal: '50mm',
    aperture: 'f/2.0',
    shutter: '1/160',
    iso: 'ISO 400',
    labelEn: 'Behind the lens, Amman',
    labelAr: 'خلف العدسة، عمّان',
  },
  {
    src: './photos/food/food-03.jpg',
    code: '02',
    focal: '50mm',
    aperture: 'f/2.8',
    shutter: '1/250',
    iso: 'ISO 200',
    labelEn: 'Culinary light & texture',
    labelAr: 'إضاءة وملمس الطعام',
  },
  {
    src: './photos/people/people-04.jpg',
    code: '03',
    focal: '50mm',
    aperture: 'f/1.8',
    shutter: '1/500',
    iso: 'ISO 100',
    labelEn: 'Unposed portrait study',
    labelAr: 'بورتريه عفوي بإضاءة طبيعية',
  },
  {
    src: './photos/places/places-01.jpg',
    code: '04',
    focal: '35mm',
    aperture: 'f/4.0',
    shutter: '1/320',
    iso: 'ISO 100',
    labelEn: 'Amman street geometry',
    labelAr: 'هندسة شوارع عمّان',
  },
  {
    src: './photos/food/food-02.jpg',
    code: '05',
    focal: '50mm',
    aperture: 'f/2.5',
    shutter: '1/200',
    iso: 'ISO 250',
    labelEn: 'Artisan bakery frame',
    labelAr: 'لقطة مخبوزات حرفية',
  },
];

/**
 * Synthesizes a realistic 2-stage mechanical DSLR shutter click using Web Audio API.
 * Zero external audio files needed — always plays instantaneously on click.
 */
function playShutterSound(audioCtxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;

    const createClickBurst = (startTime, duration, freq, q, gainPeak) => {
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const decay = Math.exp((-i / bufferSize) * 10);
        data[i] = (Math.random() * 2 - 1) * decay;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, startTime);
      filter.Q.setValueAtTime(q, startTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainPeak, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(startTime);
      noise.stop(startTime + duration);
    };

    // Stage 1: Mirror flip / shutter open snap
    createClickBurst(now, 0.045, 2200, 1.4, 0.45);
    createClickBurst(now + 0.004, 0.03, 750, 1.0, 0.3);

    // Stage 2: Second curtain close snap (~65ms later)
    createClickBurst(now + 0.068, 0.04, 2800, 1.6, 0.38);
    createClickBurst(now + 0.072, 0.028, 900, 1.1, 0.22);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export default function Hero({ lang, t }) {
  const isRtl = lang === 'ar';
  const [slideIdx, setSlideIdx] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [isSnapping, setIsSnapping] = useState(false);
  const audioCtxRef = useRef(null);

  const slide = HERO_SLIDES[slideIdx];

  const triggerShutter = useCallback(
    (nextIndex) => {
      if (isSnapping) return;
      playShutterSound(audioCtxRef);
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
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-between overflow-hidden border-b border-[#457D58]/30 bg-[#141414]"
    >
      {/* Full-Bleed Cycling Backdrop Photography (fills whole hero cleanly) */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        {HERO_SLIDES.map((s, i) => {
          const active = i === slideIdx;
          return (
            <img
              key={s.src}
              src={s.src}
              alt=""
              aria-hidden="true"
              fetchPriority={i === 0 ? 'high' : 'low'}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                active ? 'opacity-65 scale-[1.03]' : 'opacity-0 scale-100'
              }`}
              style={{
                filter: 'contrast(1.06) saturate(0.95)',
                transition: 'opacity 900ms ease, transform 10s linear',
              }}
            />
          );
        })}

        {/* Sage-tinted darkroom directional vignette keeping our Black + Leaf Green + Sage palette */}
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(255deg, rgba(16,20,18,0.92) 0%, rgba(18,26,21,0.74) 48%, rgba(20,30,24,0.38) 100%), linear-gradient(180deg, rgba(16,20,18,0.52) 0%, rgba(16,20,18,0.18) 45%, rgba(16,20,18,0.92) 100%)'
              : 'linear-gradient(105deg, rgba(16,20,18,0.92) 0%, rgba(18,26,21,0.74) 48%, rgba(20,30,24,0.38) 100%), linear-gradient(180deg, rgba(16,20,18,0.52) 0%, rgba(16,20,18,0.18) 45%, rgba(16,20,18,0.92) 100%)',
          }}
        />
      </div>

      {/* Full-Screen Mechanical Lens Shutter Overlay (Snap a Photo) */}
      {flashKey > 0 && (
        <div
          key={`lens-overlay-${flashKey}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          <div className="fullscreen-blackout absolute inset-0 bg-[#141414]" />
          <div className="fullscreen-blade-top absolute inset-x-0 top-0 h-1/2 border-b border-[#457D58]/70 bg-[#141414]" />
          <div className="fullscreen-blade-bottom absolute inset-x-0 bottom-0 h-1/2 border-t border-[#457D58]/70 bg-[#141414]" />

          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="fullscreen-iris-ring h-[92vmax] w-[92vmax]">
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="rgba(69, 125, 88, 0.8)"
                strokeWidth="1.2"
              />
              <circle
                cx="100"
                cy="100"
                r="62"
                fill="none"
                stroke="rgba(203, 221, 209, 0.45)"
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
                  stroke="rgba(69, 125, 88, 0.85)"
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

      {/* Subtle Leaf-Green Viewfinder Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 z-10 hidden sm:inset-7 md:block"
      >
        <span className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-[#457D58]/70" />
        <span className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-[#457D58]/70" />
        <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-[#457D58]/70" />
        <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-[#457D58]/70" />
      </div>

      {/* Top Viewfinder Readout Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-3 font-mono text-xs text-[#CBDDD1]/85">
          <Camera size={14} aria-hidden="true" className="text-[#63A378]" />
          <span>CANON EOS 750D</span>
          <span className="hidden text-[#CBDDD1]/30 sm:inline">|</span>
          <span className="hidden text-[#63A378] sm:inline">
            {isRtl ? slide.labelAr : slide.labelEn}
          </span>
        </div>

        <div dir="ltr" className="flex items-center gap-3 font-mono text-xs text-[#CBDDD1]/85">
          <span>{slide.focal}</span>
          <span>{slide.aperture}</span>
          <span className="hidden sm:inline">{slide.shutter}</span>
          <span className="text-[#63A378]">{slide.iso}</span>
        </div>
      </div>

      {/* Center Stage: Name Headline + Smaller Photography Subtitle on Left, Interactive Camera Plate on Right */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
        {/* Left/Start Column: Name Big + Photography Smaller Below */}
        <div className="animate-fade-up min-w-0">
          <h1
            className={`font-poster-display uppercase text-[#F4F7F4] ${
              isRtl
                ? 'text-[clamp(3rem,8vw,6.2rem)] font-semibold leading-[1.15]'
                : 'text-[clamp(3.8rem,9vw,7.4rem)] font-semibold leading-[0.94] tracking-wide'
            }`}
          >
            {t.brand.name}
          </h1>

          {/* Smaller Photography Subtitle Below Name */}
          <div className="mt-3 flex items-center gap-3">
            <span className="h-0.5 w-10 bg-[#457D58]" aria-hidden="true" />
            <p className="font-poster-sub text-lg uppercase tracking-[0.22em] text-[#CBDDD1] sm:text-2xl">
              {t.brand.subtitle}
            </p>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CBDDD1]/90 sm:text-lg">
            {t.hero.quote}
          </p>

          <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-[#63A378]">
            {t.hero.folderRoles}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#457D58] px-7 py-3 text-sm font-semibold text-[#F4F7F4] transition-all hover:-translate-y-0.5 hover:bg-[#366546]"
            >
              <span>{t.hero.viewPortfolio}</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#CBDDD1]/45 bg-[#141414]/60 px-7 py-3 text-sm font-medium text-[#F4F7F4] backdrop-blur-sm transition-colors hover:border-[#457D58] hover:bg-[#457D58]/20 hover:text-[#CBDDD1]"
            >
              {t.hero.getInTouch}
            </a>
          </div>
        </div>

        {/* Right/End Column: Interactive Black Camera Preview Plate on the Side */}
        <div className="animate-fade-up flex justify-center lg:justify-end">
          <div className="relative">
            {/* Subtle Leaf-Green Circle Accent behind the side plate */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -end-5 h-44 w-44 rounded-full bg-[#457D58]/65 sm:h-52 sm:w-52"
            />

            <div
              key={`plate-${flashKey}`}
              className={`relative w-full max-w-[22.5rem] rounded-2xl border border-[#457D58]/50 bg-[#141414]/92 p-3 shadow-2xl backdrop-blur-sm ${
                flashKey > 0 ? 'camera-recoil' : ''
              }`}
            >
              {/* Optical Frame Window */}
              <div className="relative aspect-[4/5] max-h-[24rem] w-full overflow-hidden rounded-xl bg-[#0B0B0B] lg:max-h-[26rem]">
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={isRtl ? slide.labelAr : slide.labelEn}
                  className="iris-reveal h-full w-full object-cover object-center"
                />

                {/* Captured RAW badge after shutter */}
                {flashKey > 0 && (
                  <div
                    key={`badge-${flashKey}`}
                    aria-live="polite"
                    className="captured-badge pointer-events-none absolute start-3 top-3 z-20 flex items-center gap-1.5 rounded-md border border-[#457D58] bg-[#141414]/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#CBDDD1]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#63A378]" />
                    <span>{isRtl ? 'تم الالتقاط · RAW' : 'CAPTURED · RAW'}</span>
                  </div>
                )}

                {/* Subtle inner viewfinder crosshairs */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-3 opacity-60">
                  <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#457D58]" />
                  <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[#457D58]" />
                  <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#457D58]" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#457D58]" />
                </div>
              </div>

              {/* Tactile Camera Control Deck: Snap a Photo + Sound + Frame Selector */}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#F4F7F4]/12 pt-3">
                <button
                  type="button"
                  onClick={() => triggerShutter()}
                  aria-label={
                    isRtl
                      ? 'التقط صورة للانتقال للقطة التالية'
                      : 'Snap a photo to preview next frame'
                  }
                  className="group relative inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#457D58] bg-[#457D58] px-4 py-2 text-xs font-semibold text-[#F4F7F4] transition-colors hover:bg-[#366546]"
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

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[#CBDDD1]/75">{slide.code}/05</span>
                  <div className="flex items-center gap-1">
                    {HERO_SLIDES.map((s, i) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => triggerShutter(i)}
                        aria-label={`Frame ${s.code}`}
                        className="h-2 cursor-pointer rounded-full transition-all duration-300"
                        style={{
                          width: i === slideIdx ? '1.3rem' : '0.42rem',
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
      </div>

      {/* Bottom Viewfinder Exposure Scale & Archive Count */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pb-6 sm:px-8 sm:pb-8">
        <div dir="ltr" className="flex items-center gap-2 font-mono text-xs text-[#CBDDD1]/65">
          <span>-2</span>
          <span className="tracking-widest">··|··</span>
          <span className="text-[#63A378]">0</span>
          <span className="tracking-widest">··|··</span>
          <span>+2</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-[#CBDDD1]/85">
          <span>
            {isRtl ? `${PHOTOS.length} لقطة في الأرشيف` : `${PHOTOS.length} PLATES IN ARCHIVE`}
          </span>
          <span className="text-[#63A378]">AMMAN, JO</span>
        </div>
      </div>
    </section>
  );
}
