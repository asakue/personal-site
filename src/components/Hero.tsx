import { PROFILE } from '../data/profile';
import {
  FadeInBlock,
  MaskedLineReveal,
  SpringArrow,
} from './MotionPrimitives';

interface HeroProps {
  onNavigate: (target: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const copy = PROFILE.hero;

  return (
    <section
      id="top"
      className="relative border-b border-black/15 dark:border-white/15"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Full-Width Avant-Garde Poster Stage (No top masthead bar, No marquee) */}
        <div className="py-12 sm:py-16 lg:py-22">
          {/* Ironic Crossed-Out Web Cliché Kicker */}
          <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 font-mono text-xs sm:text-[13px]">
            <span className="text-[#78787D] line-through decoration-[#E63329] decoration-2 dark:text-[#7E7E85]">
              {copy.clicheCrossed}
            </span>
            <span aria-hidden="true" className="font-bold text-[#E63329]">
              →
            </span>
            <span className="font-semibold uppercase tracking-[0.05em] text-[#0A0A0A] dark:text-[#F4F3EF]">
              {copy.clicheReplacement}
            </span>
          </div>

          {/* Monumental Edge-to-Edge Asymmetric Poster Headline */}
          <h1 className="studio-headline text-[clamp(3.1rem,9.1vw,9.2rem)] font-extrabold text-[#0A0A0A] dark:text-[#F4F3EF]">
            <MaskedLineReveal immediate>{copy.line1Prefix}</MaskedLineReveal>
            <MaskedLineReveal
              immediate
              delay={0.07}
              className="md:pl-[10%] lg:pl-[16%]"
            >
              <span>{copy.line2Prefix}</span>
              <em className="font-editorial font-semibold italic tracking-[-0.02em] text-[#E63329] underline decoration-[#E63329]/45 decoration-[3px] underline-offset-[6px]">
                {copy.line2Italic}
              </em>
              <span>{copy.line2Suffix}</span>
            </MaskedLineReveal>
            <MaskedLineReveal
              immediate
              delay={0.14}
              className="text-[#5C5C60] dark:text-[#8E8E93]"
            >
              {copy.line3}
            </MaskedLineReveal>
          </h1>

          {/* Asymmetric Lead & Direct Studio Actions */}
          <FadeInBlock
            immediate
            delay={0.2}
            className="mt-10 grid grid-cols-1 gap-8 border-t border-black/15 pt-8 lg:grid-cols-12 lg:items-end dark:border-white/15"
          >
            <p className="max-w-[58ch] text-base leading-[1.6] text-[#3A3A3D] sm:text-[19px] lg:col-span-7 dark:text-[#C5C5CA]">
              {copy.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('#projects')}
                className="group inline-flex items-center gap-2.5 border border-[#0A0A0A] bg-[#0A0A0A] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F6F2] transition-colors duration-150 hover:border-[#E63329] hover:bg-[#E63329] hover:text-white whitespace-nowrap dark:border-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0A0A0A] dark:hover:border-[#E63329] dark:hover:bg-[#E63329] dark:hover:text-white"
              >
                <span>Смотреть 04 работы</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </button>

              <a
                href={PROFILE.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-black/25 bg-white px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors duration-150 hover:border-[#E63329] hover:text-[#E63329] whitespace-nowrap dark:border-white/25 dark:bg-[#141416] dark:text-[#F4F3EF] dark:hover:border-[#E63329] dark:hover:text-[#E63329]"
              >
                <span>github.com/{PROFILE.identity.handle}</span>
                <SpringArrow />
              </a>
            </div>
          </FadeInBlock>
        </div>

        {/* Rebellious Asymmetric Bottom Strip: Solid Crimson Manifesto Tile + 3 Crisp Facts */}
        <FadeInBlock
          immediate
          delay={0.26}
          className="grid grid-cols-1 border-t border-black/15 lg:grid-cols-12 dark:border-white/15"
        >
          {/* Solid Crimson Studio Punch Block */}
          <div className="flex flex-col justify-between bg-[#E63329] p-6 text-white lg:col-span-4 lg:p-7">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
              {copy.crimsonTag}
            </div>
            <p className="studio-subhead mt-3 text-xl font-extrabold text-white sm:text-2xl">
              {copy.crimsonStatement}
            </p>
          </div>

          {/* 3 Dry Engineering Facts */}
          <div className="grid grid-cols-1 divide-y divide-black/15 md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-8 dark:divide-white/15">
            {PROFILE.hero.facts.map((fact, idx) => (
              <div key={fact.label} className="flex flex-col justify-between p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5C5C60] dark:text-[#9A9A9F]">
                  <span className="text-[#E63329] tabular-nums">0{idx + 1}</span>
                  <span>{fact.label}</span>
                </div>
                <p className="text-[14.5px] font-semibold leading-[1.45] text-[#0A0A0A] dark:text-[#F4F3EF]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </FadeInBlock>
      </div>
    </section>
  );
}
