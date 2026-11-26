import { PROFILE } from '../data/profile';
import { FadeInBlock, MaskedLineReveal } from './MotionPrimitives';

export function TechSpecsSection() {
  return (
    <section
      id="specs"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 border-t-2 border-[#0A0A0A] pt-6 border-b border-b-black/15 pb-8 sm:mb-16 dark:border-t-[#F4F3EF] dark:border-b-white/15">
          <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#5C5C60] dark:text-[#9A9A9F]">
            <span className="text-[#E63329] tabular-nums">03</span> / Спецификация изделия
          </div>
          <h2 className="studio-section-title text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold text-[#0A0A0A] dark:text-[#F4F3EF]">
            <MaskedLineReveal>
              Стек, среда и{' '}
              <em className="font-editorial font-semibold italic tracking-[-0.02em] text-[#E63329]">
                база
              </em>
            </MaskedLineReveal>
          </h2>
        </div>

        {/* Technical Blueprint Two-Column Table */}
        <div className="divide-y divide-black/12 border-b border-black/12 dark:divide-white/12 dark:border-white/12">
          {PROFILE.techSpecs.map((row, rowIdx) => (
            <FadeInBlock
              key={row.category}
              delay={rowIdx * 0.05}
              className="grid grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#E63329] tabular-nums">
                    0{rowIdx + 1}
                  </span>
                  <h3 className="studio-subhead text-2xl font-extrabold text-[#0A0A0A] sm:text-[26px] dark:text-[#F4F3EF]">
                    {row.category}
                  </h3>
                </div>
              </div>

              <div className="divide-y divide-black/10 lg:col-span-8 dark:divide-white/10">
                {row.items.map((spec, itemIdx) => (
                  <div
                    key={spec.name}
                    className={`grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:items-baseline sm:gap-6 ${
                      itemIdx === 0 ? 'pb-4' : 'py-4'
                    } ${itemIdx === row.items.length - 1 ? 'pb-0' : ''}`}
                  >
                    <div className="font-mono text-[13px] font-semibold text-[#0A0A0A] sm:col-span-5 dark:text-[#F4F3EF]">
                      {spec.name}
                    </div>
                    {spec.detail && (
                      <div className="text-sm leading-[1.55] text-[#5C5C60] sm:col-span-7 dark:text-[#9A9A9F]">
                        {spec.detail}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </FadeInBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
