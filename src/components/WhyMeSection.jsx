import { ArrowDownRight, ArrowDownLeft } from 'lucide-react';

export default function WhyMeSection({ lang, t }) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="why-me"
      className="scroll-mt-20 border-t border-[#CBDDD1]/10 bg-[#0E100F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Directional Arrow */}
        <div className="flex items-end gap-3">
          <h2 className="font-poster-display text-6xl font-normal uppercase leading-none text-[#F4F7F4] sm:text-7xl">
            {t.whyMe.title}
          </h2>
          <ArrowIcon className="mb-1.5 h-8 w-8 text-[#457D58] sm:h-10 sm:w-10" strokeWidth={2.2} />
        </div>

        {/* Three Editorial Blocks with Leaf-Green Titles (Layout Reference #3) */}
        <div className="mt-12 space-y-11">
          {t.whyMe.blocks.map((block, idx) => (
            <div
              key={block.title}
              className="group border-s-2 border-[#457D58]/35 ps-5 transition-colors hover:border-[#457D58] sm:ps-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-poster-sub text-sm tracking-widest text-[#63A378]/80">
                  0{idx + 1}
                </span>
                <h3 className="font-poster-sub text-2xl tracking-wide text-[#63A378] sm:text-3xl">
                  {block.title}
                </h3>
              </div>
              <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#CBDDD1]/90 sm:text-lg">
                {block.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
