import { useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { useLocalClock } from './Header';
import { FadeInBlock, MaskedLineReveal, SpringArrow } from './MotionPrimitives';

interface HeroProps {
  onNavigate: (target: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const timeStr = useLocalClock(PROFILE.identity.timezone);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative border-b border-black/8 dark:border-white/8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Compact live availability strip for mobile/laptop (shown in header on xl+) */}
        <div className="flex items-center justify-between border-b border-black/8 py-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6E6E73] xl:hidden dark:border-white/8 dark:text-[#8E8E93]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D00] opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D00]" />
            </span>
            <span className="text-[#111111] dark:text-[#F5F5F3]">
              {PROFILE.identity.statusText}
            </span>
          </div>
          <span className="tabular-nums">
            {timeStr} {PROFILE.identity.timezoneLabel}
          </span>
        </div>

        {/* Main Hero Typography Stage */}
        <div className="grid grid-cols-1 gap-y-10 pb-14 pt-12 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:gap-x-8 lg:pb-24 lg:pt-24">
          {/* Index Meta Rail */}
          <div className="flex items-center justify-between lg:col-span-12">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
              {PROFILE.identity.name} · {PROFILE.identity.role}
            </span>
            <a
              href={PROFILE.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] transition-colors hover:text-[#FF4D00] dark:text-[#8E8E93] dark:hover:text-[#FF4D00]"
            >
              <span>github.com/{PROFILE.identity.handle}</span>
              <SpringArrow />
            </a>
          </div>

          {/* Massive Neo-Grotesque Manifesto (80%+ width) */}
          <div className="lg:col-span-11">
            <h1 className="text-[clamp(2.35rem,6.3vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#111111] [text-wrap:balance] dark:text-[#F5F5F3]">
              {PROFILE.hero.manifestoLines.map((line, index) => (
                <MaskedLineReveal
                  key={line}
                  immediate
                  delay={index * 0.08}
                  className={
                    index === PROFILE.hero.manifestoLines.length - 1
                      ? 'text-[#6E6E73] dark:text-[#8E8E93]'
                      : ''
                  }
                >
                  {line}
                </MaskedLineReveal>
              ))}
            </h1>
          </div>

          {/* Lead Copy & Direct Actions */}
          <FadeInBlock
            immediate
            delay={0.24}
            className="grid grid-cols-1 gap-8 pt-2 lg:col-span-12 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-[58ch] text-base leading-[1.6] text-[#6E6E73] sm:text-[18px] lg:col-span-7 dark:text-[#8E8E93]">
              {PROFILE.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('#projects')}
                className="group inline-flex items-center gap-2.5 border border-[#111111] bg-[#111111] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.07em] text-[#F5F5F3] transition-colors duration-150 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white whitespace-nowrap dark:border-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#111111] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
              >
                <span>Избранные проекты</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </button>

              <a
                href={PROFILE.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-black/15 bg-white px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.07em] text-[#111111] transition-colors duration-150 hover:border-[#111111] whitespace-nowrap dark:border-white/15 dark:bg-[#161618] dark:text-[#F5F5F3] dark:hover:border-[#F5F5F3]"
              >
                <span>GitHub профиль</span>
                <SpringArrow />
              </a>
            </div>
          </FadeInBlock>
        </div>

        {/* Bottom First-Screen 3 Dry Facts Strip */}
        <FadeInBlock
          immediate
          delay={0.32}
          className="grid grid-cols-1 border-t border-black/8 md:grid-cols-3 md:divide-x md:divide-black/8 dark:border-white/8 dark:md:divide-white/8"
        >
          {PROFILE.hero.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-5 sm:py-6 ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'border-t border-black/8 md:border-t-0 md:px-8 dark:border-white/8'
                    : 'border-t border-black/8 md:border-t-0 md:pl-8 dark:border-white/8'
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
                <span className="text-[#FF4D00] tabular-nums">0{idx + 1}</span>
                <span>{fact.label}</span>
              </div>
              <p className="text-[15px] font-medium leading-[1.45] text-[#111111] dark:text-[#F5F5F3]">
                {fact.value}
              </p>
            </div>
          ))}
        </FadeInBlock>
      </div>
    </section>
  );
}
