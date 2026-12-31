import { ArrowDownRight, ArrowDownLeft } from 'lucide-react';
import { HERO_IMAGE } from '../data/photos';

export default function Hero({ lang, t }) {
  const isRtl = lang === 'ar';

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#CBDDD1] pb-20 pt-10 sm:pb-28 sm:pt-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Poster Top Typography */}
        <div className="animate-fade-up text-center">
          <h1
            className={`font-poster-display uppercase text-[#262626] select-none ${
              isRtl
                ? 'text-[clamp(2.8rem,9vw,6.2rem)] font-medium leading-[1.25]'
                : 'text-[clamp(4.2rem,14vw,9.5rem)] font-light leading-[0.88]'
            }`}
          >
            {t.hero.displayTitle}
          </h1>

          {/* Small Author Line aligned to the end like the poster */}
          <div className={`mx-auto flex max-w-3xl justify-end px-2 ${isRtl ? 'mt-5' : 'mt-3'}`}>
            <p className="text-sm font-medium tracking-wide text-[#262626]/80 sm:text-base">
              {t.hero.authorLine}
            </p>
          </div>

          {/* Short Condensed Uppercase Quote / Tagline */}
          <p className="font-poster-sub mx-auto mt-6 max-w-xl text-lg leading-snug tracking-wider text-[#262626] sm:mt-8 sm:text-2xl">
            {t.hero.quote}
          </p>
        </div>

        {/* Centerpiece: Large Solid Leaf-Green Circle + B&W Photographer + Portfolio Folder */}
        <div className="animate-fade-up relative mx-auto mt-10 flex max-w-3xl flex-col items-center sm:mt-14">
          {/* Large Solid Green Circle (Poster Anchor) */}
          <div className="relative flex w-full items-center justify-center py-6 sm:py-10">
            <div
              aria-hidden="true"
              className="h-[290px] w-[290px] rounded-full bg-[#457D58] sm:h-[420px] sm:w-[420px] md:h-[470px] md:w-[470px]"
            />

            {/* B&W Photographer Photo positioned over the green circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-[260px] w-[210px] overflow-hidden rounded-full border-4 border-[#F4F7F4] bg-[#262626] shadow-xl sm:h-[360px] sm:w-[290px] md:h-[400px] md:w-[320px]">
                <img
                  src={HERO_IMAGE}
                  alt={t.brand.name}
                  className="h-full w-full object-cover object-center grayscale contrast-110 transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Stylized Deep Leaf-Green Portfolio Folder Card (Layout Reference #1) */}
          <div className="relative -mt-12 w-full max-w-xl sm:-mt-16">
            {/* Folder Tab */}
            <div className="ms-6 h-6 w-36 rounded-t-2xl bg-[#366546] sm:ms-8 sm:h-7 sm:w-44" />

            {/* Folder Body */}
            <div className="relative rounded-2xl rounded-ts-none bg-[#457D58] p-6 text-[#F4F7F4] shadow-xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F4F7F4]/30 text-[#F4F7F4]">
                  {isRtl ? (
                    <ArrowDownLeft className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </span>
                <span className="font-poster-sub text-sm tracking-widest text-[#F4F7F4]/80">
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
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F4F7F4] px-5 py-2.5 text-sm font-semibold text-[#262626] transition-transform hover:-translate-y-0.5 hover:bg-[#CBDDD1]"
                  >
                    {t.hero.viewPortfolio}
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F4F7F4]/50 px-5 py-2.5 text-sm font-medium text-[#F4F7F4] transition-colors hover:border-[#F4F7F4] hover:bg-[#F4F7F4]/10"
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
