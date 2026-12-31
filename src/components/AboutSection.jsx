import {
  ArrowDownRight,
  ArrowDownLeft,
  Camera,
  UtensilsCrossed,
  User,
  Building2,
  Sun,
} from 'lucide-react';

const TOOL_ICONS = {
  camera: Camera,
  food: UtensilsCrossed,
  people: User,
  places: Building2,
  light: Sun,
};

export default function AboutSection({ lang, t }) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#262626]/10 bg-[#CBDDD1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Directional Arrow */}
        <div className="flex items-end gap-3">
          <h2 className="font-poster-display text-6xl font-normal uppercase leading-none text-[#262626] sm:text-7xl">
            {t.about.title}
          </h2>
          <ArrowIcon className="mb-1.5 h-8 w-8 text-[#457D58] sm:h-10 sm:w-10" strokeWidth={2.2} />
        </div>

        {/* Intro Bio Paragraphs */}
        <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-[#262626]/90 sm:text-lg">
          <p>{t.about.bio1}</p>
          <p>{t.about.bio2}</p>
        </div>

        {/* Tools / Skills Row with Circular Green Rings (Layout Reference #4) */}
        <div className="mt-16">
          <div className="flex items-end gap-3">
            <h3 className="font-poster-display text-5xl font-normal uppercase leading-none text-[#262626] sm:text-6xl">
              {t.about.toolsTitle}
            </h3>
            <ArrowIcon className="mb-1 h-7 w-7 text-[#457D58] sm:h-8 sm:w-8" strokeWidth={2.2} />
          </div>

          <div className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
            {t.about.tools.map((tool) => {
              const Icon = TOOL_ICONS[tool.id] || Camera;
              return (
                <div
                  key={tool.id}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-[3.5px] border-[#457D58] bg-[#F4F7F4]/65 text-[#262626] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#457D58] group-hover:text-[#F4F7F4] sm:h-24 sm:w-24">
                    <div className="flex flex-col items-center gap-1">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                      <span className="font-poster-sub text-xs tracking-wider">
                        {tool.short}
                      </span>
                    </div>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[#262626]/85 sm:text-sm">
                    {tool.label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-[#262626]/75 sm:text-base">
            {t.about.toolsNote}
          </p>
        </div>
      </div>
    </section>
  );
}
