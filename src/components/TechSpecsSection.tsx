import { PROFILE } from '../data/profile';
import { FadeInBlock, MaskedLineReveal } from './MotionPrimitives';

export function TechSpecsSection() {
  return (
    <section
      id="specs"
      className="border-b border-black/8 py-20 sm:py-28 lg:py-32 dark:border-white/8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-black/8 pb-8 sm:mb-16 lg:grid-cols-12 lg:items-end dark:border-white/8">
          <div className="lg:col-span-7">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
              <span className="text-[#FF4D00] tabular-nums">03</span> / Tech Specs
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#111111] dark:text-[#F5F5F3]">
              <MaskedLineReveal>Стек и спецификации</MaskedLineReveal>
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-[1.6] text-[#6E6E73] lg:col-span-5 lg:justify-self-end dark:text-[#8E8E93]">
            Без шкал прогресса и искусственных процентов — только рабочие
            технологии, инструменты и зоны ответственности.
          </p>
        </div>

        {/* Apple-style Two-Column Tech Specs Table */}
        <div className="divide-y divide-black/8 border-b border-black/8 dark:divide-white/8 dark:border-white/8">
          {PROFILE.techSpecs.map((row, rowIdx) => (
            <FadeInBlock
              key={row.category}
              delay={rowIdx * 0.05}
              className="grid grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
            >
              {/* Left Column: Specification Category */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#FF4D00] tabular-nums">
                    0{rowIdx + 1}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[#111111] sm:text-xl dark:text-[#F5F5F3]">
                    {row.category}
                  </h3>
                </div>
              </div>

              {/* Right Column: Structured Specification Entries */}
              <div className="divide-y divide-black/6 lg:col-span-8 dark:divide-white/6">
                {row.items.map((spec, itemIdx) => (
                  <div
                    key={spec.name}
                    className={`grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:items-baseline sm:gap-6 ${
                      itemIdx === 0 ? 'pb-4' : 'py-4'
                    } ${itemIdx === row.items.length - 1 ? 'pb-0' : ''}`}
                  >
                    <div className="font-mono text-[13px] font-medium text-[#111111] sm:col-span-5 dark:text-[#F5F5F3]">
                      {spec.name}
                    </div>
                    {spec.detail && (
                      <div className="text-sm leading-[1.55] text-[#6E6E73] sm:col-span-7 dark:text-[#8E8E93]">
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
