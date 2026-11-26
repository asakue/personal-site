import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { FadeInBlock, MaskedLineReveal } from './MotionPrimitives';

export function PrinciplesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="principles"
      className="border-b border-black/15 py-20 sm:py-28 lg:py-32 dark:border-white/15"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Header — 2px Constructivist Editorial Top Rule, Zero Explanatory Clutter */}
        <div className="mb-14 border-t-2 border-[#0A0A0A] pt-6 border-b border-b-black/15 pb-8 sm:mb-16 dark:border-t-[#F4F3EF] dark:border-b-white/15">
          <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#5C5C60] dark:text-[#9A9A9F]">
            <span className="text-[#E63329] tabular-nums">02</span> / Ководство
          </div>
          <h2 className="studio-section-title text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold text-[#0A0A0A] dark:text-[#F4F3EF]">
            <MaskedLineReveal>
              Четыре параграфа{' '}
              <em className="font-editorial font-semibold italic tracking-[-0.02em] text-[#E63329]">
                подхода
              </em>
            </MaskedLineReveal>
          </h2>
        </div>

        {/* Avant-Garde Kovodstvo Book Spread: Live Sticky § Rail + Staggered Chapters */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Sticky Left Chapter Rail */}
          <div className="hidden lg:col-span-3 lg:block lg:border-r lg:border-black/15 lg:pr-8 dark:lg:border-white/15">
            <div className="sticky top-28">
              <div className="flex items-baseline gap-2 select-none">
                <span
                  aria-hidden="true"
                  className="font-editorial text-[128px] font-semibold italic leading-[0.78] text-[#E63329]"
                >
                  §
                </span>
                <span className="font-mono text-4xl font-semibold tracking-[-0.06em] text-[#0A0A0A] tabular-nums dark:text-[#F4F3EF]">
                  0{activeIdx + 1}
                </span>
              </div>

              <div className="mt-6 border-t border-black/15 pt-4 dark:border-white/15">
                <div className="font-editorial text-xl italic leading-[1.3] text-[#0A0A0A] dark:text-[#F4F3EF]">
                  {PROFILE.principles[activeIdx]?.marginNote}
                </div>
                <div className="mt-4 flex items-center gap-2 font-mono text-[11px] tabular-nums">
                  {PROFILE.principles.map((p, idx) => (
                    <span
                      key={p.paragraph}
                      className={`px-1.5 py-0.5 transition-colors ${
                        idx === activeIdx
                          ? 'bg-[#E63329] font-semibold text-white'
                          : 'text-[#5C5C60] dark:text-[#9A9A9F]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 9 Cols: Staggered Alternating Monograph Chapters with Drop-Cap Initials */}
          <div className="divide-y divide-black/15 lg:col-span-9 lg:pl-10 dark:divide-white/15">
            {PROFILE.principles.map((item, idx) => {
              const isShiftedRight = idx % 2 === 1;

              return (
                <div
                  key={item.paragraph}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <FadeInBlock
                    delay={idx * 0.06}
                    className={`group py-10 first:pt-0 last:pb-0 sm:py-14 ${
                      isShiftedRight
                        ? 'lg:pl-[14%] xl:pl-[18%]'
                        : 'lg:pr-[12%] xl:pr-[16%]'
                    }`}
                  >
                    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-black/12 pb-3.5 dark:border-white/12">
                      <span className="-ml-[0.04em] font-mono text-3xl font-semibold leading-none tracking-[-0.05em] text-[#E63329] tabular-nums sm:text-4xl">
                        {item.paragraph}
                      </span>
                      <span className="font-editorial text-xl italic text-[#5C5C60] transition-colors group-hover:text-[#0A0A0A] dark:text-[#9A9A9F] dark:group-hover:text-[#F4F3EF]">
                        {item.marginNote}
                      </span>
                    </div>

                    <h3 className="studio-subhead mb-6 text-[28px] font-extrabold text-[#0A0A0A] sm:text-[38px] dark:text-[#F4F3EF]">
                      {item.title}
                    </h3>

                    <p className="studio-dropcap max-w-[58ch] text-[16px] leading-[1.68] text-[#3A3A3D] dark:text-[#B4B4BA]">
                      {item.description}
                    </p>
                  </FadeInBlock>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
