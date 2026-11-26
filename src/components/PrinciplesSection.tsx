import { PROFILE } from '../data/profile';
import { FadeInBlock, MaskedLineReveal } from './MotionPrimitives';

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="border-b border-black/8 py-20 sm:py-28 lg:py-32 dark:border-white/8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-black/8 pb-8 sm:mb-16 lg:grid-cols-12 lg:items-end dark:border-white/8">
          <div className="lg:col-span-7">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
              <span className="text-[#FF4D00] tabular-nums">02</span> / Подход
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#111111] dark:text-[#F5F5F3]">
              <MaskedLineReveal>Принципы работы</MaskedLineReveal>
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-[1.6] text-[#6E6E73] lg:col-span-5 lg:justify-self-end dark:text-[#8E8E93]">
            Четыре правила, по которым проектируется и собирается каждый
            интерфейс — от личной утилиты на GitHub до корпоративной платформы.
          </p>
        </div>

        {/* Strict 2×2 Swiss Hairline Grid — No icons, no cards-within-cards */}
        <div className="grid grid-cols-1 border-t border-black/8 md:grid-cols-2 dark:border-white/8">
          {PROFILE.principles.map((item, idx) => {
            const isRightCol = idx % 2 === 1;
            const isBottomRow = idx >= 2;

            return (
              <FadeInBlock
                key={item.index}
                delay={idx * 0.06}
                className={`flex flex-col justify-between border-b border-black/8 py-10 sm:py-12 dark:border-white/8 ${
                  isRightCol
                    ? 'md:border-l md:pl-10 lg:pl-14'
                    : 'md:pr-10 lg:pr-14'
                } ${isBottomRow ? 'md:border-b-0' : ''}`}
              >
                <div className="mb-8 flex items-baseline gap-3">
                  <span className="font-mono text-4xl font-medium leading-none tracking-[-0.04em] text-[#111111] tabular-nums sm:text-5xl dark:text-[#F5F5F3]">
                    {item.index}
                  </span>
                  <span
                    className="font-mono text-lg text-[#FF4D00]"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </div>

                <div>
                  <h3 className="mb-3.5 text-xl font-bold leading-[1.15] tracking-[-0.03em] text-[#111111] sm:text-2xl dark:text-[#F5F5F3]">
                    {item.title}
                  </h3>
                  <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[#6E6E73] dark:text-[#8E8E93]">
                    {item.description}
                  </p>
                </div>
              </FadeInBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
