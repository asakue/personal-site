import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE, type ProjectItem } from '../data/profile';
import {
  ARROW_SPRING,
  FadeInBlock,
  MaskedLineReveal,
  ParallaxMedia,
  SpringArrow,
  SWISS_EASE,
  TACTILE_SPRING,
  TactileButton,
  TactileLink,
} from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<'spread' | 'registry'>('spread');
  const [activeCatalogId, setActiveCatalogId] = useState<string>(
    PROFILE.projects[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  const activeCatalogProject =
    PROFILE.projects.find((p) => p.id === activeCatalogId) ?? PROFILE.projects[0];

  const featuredProject = PROFILE.projects[0];
  const splitWideProject = PROFILE.projects[1];
  const splitNarrowProject = PROFILE.projects[2];
  const invertedProject = PROFILE.projects[3];

  return (
    <section
      id="projects"
      className="border-b border-black/15 py-20 sm:py-28 lg:py-32 dark:border-white/15"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Masthead */}
        <div className="mb-12 flex flex-col gap-6 border-t-2 border-[#0A0A0A] pt-6 border-b border-b-black/15 pb-8 sm:mb-14 md:flex-row md:items-end md:justify-between dark:border-t-[#F4F3EF] dark:border-b-white/15">
          <div>
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#5C5C60] dark:text-[#9A9A9F]">
              <span className="text-[#E63329] tabular-nums">01</span> / Избранные работы
            </div>
            <h2 className="studio-section-title text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold text-[#0A0A0A] dark:text-[#F4F3EF]">
              <MaskedLineReveal>
                Проекты, за которые{' '}
                <em className="font-editorial font-semibold italic tracking-[-0.02em] text-[#E63329]">
                  не стыдно
                </em>
              </MaskedLineReveal>
            </h2>
          </div>

          {/* Tactile Switcher: Разворот / Реестр */}
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <span className="font-mono text-xs uppercase tracking-[0.07em] text-[#5C5C60] tabular-nums dark:text-[#9A9A9F]">
              Флагманов: 0{PROFILE.projects.length}
            </span>
            <div
              role="tablist"
              aria-label="Режим просмотра работ"
              className="inline-flex items-center border border-black/20 bg-white p-0.5 dark:border-white/20 dark:bg-[#141416]"
            >
              {(
                [
                  { id: 'spread', label: 'Разворот' },
                  { id: 'registry', label: 'Реестр' },
                ] as const
              ).map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setViewMode(tab.id)}
                    className={`relative z-10 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#F7F6F2] dark:text-[#0A0A0A]'
                        : 'text-[#5C5C60] hover:text-[#0A0A0A] dark:text-[#9A9A9F] dark:hover:text-[#F4F3EF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-mode-thumb"
                        transition={TACTILE_SPRING}
                        className="absolute inset-0 -z-10 bg-[#0A0A0A] dark:bg-[#F4F3EF]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mode 1: Rebellious Edge-to-Edge Studio Monograph Spread */}
        {viewMode === 'spread' ? (
          <div className="border border-black/20 bg-white dark:border-white/15 dark:bg-[#121214]">
            {/* 01 — Full-Width Flagship Editorial Spread (7 / 5 split) */}
            <article className="group grid grid-cols-1 border-b border-black/20 lg:grid-cols-12 dark:border-white/15">
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject)}
                aria-label={`Открыть паспорт проекта ${featuredProject.title}`}
                className="block w-full overflow-hidden border-b border-black/20 text-left lg:col-span-7 lg:border-b-0 lg:border-r dark:border-white/15"
              >
                <ParallaxMedia
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt}
                  fallbackTitle={featuredProject.title}
                  fallbackIndex={`${featuredProject.index} / ${featuredProject.total}`}
                  aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                />
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="mb-6 flex items-baseline justify-between border-b border-black/15 pb-4 dark:border-white/15">
                    <span className="font-mono text-5xl font-semibold leading-none tracking-[-0.06em] text-[#E63329] tabular-nums sm:text-6xl">
                      {featuredProject.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C60] dark:text-[#9A9A9F]">
                      {featuredProject.category} · {featuredProject.year}
                    </span>
                  </div>

                  <h3 className="studio-subhead text-3xl font-extrabold text-[#0A0A0A] transition-colors group-hover:text-[#E63329] sm:text-[44px] dark:text-[#F4F3EF] dark:group-hover:text-[#E63329]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredProject)}
                      className="text-left"
                    >
                      {featuredProject.title}
                    </button>
                  </h3>

                  <p className="mt-3 font-editorial text-[23px] italic leading-[1.22] text-[#0A0A0A] dark:text-[#F4F3EF]">
                    {featuredProject.verdict}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-black/12 pt-5 text-sm leading-[1.6] text-[#5C5C60] dark:border-white/12 dark:text-[#9A9A9F]">
                    <p>
                      <strong className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#0A0A0A] dark:text-[#F4F3EF]">
                        Задача:{' '}
                      </strong>
                      {featuredProject.problem}
                    </p>
                    <p>
                      <strong className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#0A0A0A] dark:text-[#F4F3EF]">
                        Решение:{' '}
                      </strong>
                      {featuredProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="mb-5 grid grid-cols-3 gap-3 border-y border-black/12 py-3.5 dark:border-white/12">
                    {featuredProject.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#5C5C60] dark:text-[#9A9A9F]">
                          {metric.label}
                        </div>
                        <div className="mt-1 font-mono text-xs font-semibold text-[#0A0A0A] tabular-nums dark:text-[#F4F3EF]">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#5C5C60] dark:text-[#9A9A9F]">
                    {featuredProject.stack.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <TactileButton
                      type="button"
                      onClick={() => onSelectProject(featuredProject)}
                      className="inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#F7F6F2] transition-colors hover:border-[#E63329] hover:bg-[#E63329] hover:text-white dark:border-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0A0A0A] dark:hover:border-[#E63329] dark:hover:bg-[#E63329] dark:hover:text-white"
                    >
                      <span>Паспорт работы</span>
                      <SpringArrow />
                    </TactileButton>
                    {featuredProject.liveUrl && (
                      <TactileLink
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#E63329] hover:underline"
                      >
                        <span>Живое демо</span>
                        <SpringArrow />
                      </TactileLink>
                    )}
                    <TactileLink
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#5C5C60] transition-colors hover:text-[#0A0A0A] dark:text-[#9A9A9F] dark:hover:text-[#F4F3EF]"
                    >
                      <span>GitHub</span>
                      <SpringArrow />
                    </TactileLink>
                  </div>
                </div>
              </div>
            </article>

            {/* Full-Width Art. Lebedev Solid Crimson Editorial Shock Interlude */}
            <div className="border-b border-black/20 bg-[#E63329] px-6 py-11 text-white sm:px-10 sm:py-16 dark:border-white/15">
              <p className="studio-section-title max-w-[1160px] text-[clamp(2.1rem,4.9vw,4.5rem)] font-extrabold text-white">
                <span className="-ml-[0.35em] mr-[0.04em] opacity-75" aria-hidden="true">
                  «
                </span>
                {PROFILE.hero.interludeQuote}{' '}
                <em className="font-editorial font-semibold italic underline decoration-white/55 decoration-[2px] underline-offset-[5px]">
                  {PROFILE.hero.interludeAccent}
                </em>
                <span className="ml-[0.04em] opacity-75" aria-hidden="true">
                  »
                </span>
              </p>
            </div>

            {/* 02 & 03 — Deliberately Asymmetric 7 / 5 Broken Split */}
            <div className="grid grid-cols-1 border-b border-black/20 lg:grid-cols-12 dark:border-white/15">
              {[
                {
                  project: splitWideProject,
                  span: 'lg:col-span-7 lg:border-r lg:border-black/20 dark:lg:border-white/15',
                  aspect: 'aspect-[16/10]',
                },
                {
                  project: splitNarrowProject,
                  span: 'lg:col-span-5 border-t border-black/20 lg:border-t-0 dark:border-white/15',
                  aspect: 'aspect-[4/3]',
                },
              ].map(({ project, span, aspect }) => (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between ${span}`}
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-black/15 px-6 py-4 sm:px-8 dark:border-white/15">
                      <span className="font-mono text-4xl font-semibold leading-none tracking-[-0.06em] text-[#E63329] tabular-nums sm:text-5xl">
                        {project.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C60] dark:text-[#9A9A9F]">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Открыть паспорт проекта ${project.title}`}
                      className="block w-full overflow-hidden border-b border-black/15 text-left dark:border-white/15"
                    >
                      <ParallaxMedia
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fallbackIndex={`№ ${project.index}`}
                        aspectClass={aspect}
                      />
                    </button>

                    <div className="p-6 sm:p-8">
                      <div className="mb-2 flex items-baseline justify-between gap-4">
                        <h3 className="studio-subhead text-2xl font-extrabold text-[#0A0A0A] transition-colors group-hover:text-[#E63329] sm:text-[34px] dark:text-[#F4F3EF] dark:group-hover:text-[#E63329]">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#0A0A0A] tabular-nums whitespace-nowrap dark:text-[#F4F3EF]">
                          {project.metrics[0]?.value}
                        </span>
                      </div>

                      <p className="mb-4 font-editorial text-[21px] italic leading-[1.28] text-[#3A3A3D] dark:text-[#C5C5CA]">
                        {project.verdict}
                      </p>

                      <p className="text-sm leading-[1.6] text-[#5C5C60] dark:text-[#9A9A9F]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-black/15 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-white/15">
                    <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5C5C60] dark:text-[#9A9A9F]">
                      {project.stack.join(' · ')}
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <TactileButton
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#0A0A0A] transition-colors hover:text-[#E63329] whitespace-nowrap dark:text-[#F4F3EF] dark:hover:text-[#E63329]"
                      >
                        <span>Паспорт</span>
                        <SpringArrow />
                      </TactileButton>
                      <TactileLink
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#5C5C60] transition-colors hover:text-[#E63329] whitespace-nowrap dark:text-[#9A9A9F] dark:hover:text-[#E63329]"
                      >
                        <span>GitHub</span>
                        <SpringArrow />
                      </TactileLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* 04 — Signature Art. Lebedev Pitch-Black Inverted Contrast Spread */}
            <article className="group grid grid-cols-1 bg-[#0A0A0A] text-[#F4F3EF] lg:grid-cols-12 dark:bg-[#17171B]">
              <div className="order-2 flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:col-span-5 lg:border-r lg:border-white/15 lg:p-10">
                <div>
                  <div className="mb-6 flex items-baseline justify-between border-b border-white/15 pb-4">
                    <span className="font-mono text-5xl font-semibold leading-none tracking-[-0.06em] text-[#E63329] tabular-nums sm:text-6xl">
                      {invertedProject.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#9A9A9F]">
                      {invertedProject.category} · {invertedProject.year}
                    </span>
                  </div>

                  <h3 className="studio-subhead text-3xl font-extrabold text-[#F4F3EF] transition-colors group-hover:text-[#E63329] sm:text-[42px]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(invertedProject)}
                      className="text-left"
                    >
                      {invertedProject.title}
                    </button>
                  </h3>

                  <p className="mt-3 font-editorial text-[23px] italic leading-[1.24] text-[#D8D7D2]">
                    {invertedProject.verdict}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm leading-[1.6] text-[#A2A2A8]">
                    <p>
                      <strong className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F4F3EF]">
                        Задача:{' '}
                      </strong>
                      {invertedProject.problem}
                    </p>
                    <p>
                      <strong className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F4F3EF]">
                        Решение:{' '}
                      </strong>
                      {invertedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#9A9A9F]">
                    {invertedProject.stack.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <TactileButton
                      type="button"
                      onClick={() => onSelectProject(invertedProject)}
                      className="inline-flex items-center gap-1.5 border border-[#F4F3EF] bg-[#F4F3EF] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#0A0A0A] transition-colors hover:border-[#E63329] hover:bg-[#E63329] hover:text-white"
                    >
                      <span>Паспорт работы</span>
                      <SpringArrow />
                    </TactileButton>
                    <TactileLink
                      href={invertedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#A2A2A8] transition-colors hover:text-[#E63329]"
                    >
                      <span>GitHub</span>
                      <SpringArrow />
                    </TactileLink>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(invertedProject)}
                aria-label={`Открыть паспорт проекта ${invertedProject.title}`}
                className="order-1 block w-full overflow-hidden border-b border-white/15 text-left lg:order-2 lg:col-span-7 lg:border-b-0"
              >
                <ParallaxMedia
                  src={invertedProject.image}
                  alt={invertedProject.imageAlt}
                  fallbackTitle={invertedProject.title}
                  fallbackIndex={`№ ${invertedProject.index}`}
                  aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                />
              </button>
            </article>
          </div>
        ) : (
          /* Mode 2: Interactive Technical Registry with Synchronized Live Preview */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="divide-y divide-black/15 border-y border-black/15 lg:col-span-7 dark:divide-white/15 dark:border-white/15">
              {PROFILE.projects.map((project) => {
                const isActive = project.id === activeCatalogProject.id;

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setActiveCatalogId(project.id)}
                    className={`group relative transition-colors duration-150 ${
                      isActive
                        ? 'bg-white dark:bg-[#141416]'
                        : 'hover:bg-white/60 dark:hover:bg-[#141416]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCatalogId(project.id)}
                      onDoubleClick={() => onSelectProject(project)}
                      aria-expanded={isActive}
                      className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left sm:px-6"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span
                          className={`font-mono text-2xl font-semibold leading-none tabular-nums transition-colors ${
                            isActive
                              ? 'text-[#E63329]'
                              : 'text-[#5C5C60] dark:text-[#9A9A9F]'
                          }`}
                        >
                          {project.index}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h3 className="studio-subhead text-xl font-extrabold text-[#0A0A0A] sm:text-2xl dark:text-[#F4F3EF]">
                              {project.title}
                            </h3>
                            <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#5C5C60] dark:text-[#9A9A9F]">
                              {project.category}
                            </span>
                          </div>
                          <p className="mt-1.5 font-editorial text-lg italic text-[#3A3A3D] dark:text-[#C5C5CA]">
                            {project.verdict}
                          </p>
                          <div className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#5C5C60] dark:text-[#9A9A9F]">
                            {project.stack.join(' · ')}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="font-mono text-xs text-[#5C5C60] tabular-nums dark:text-[#9A9A9F]">
                          {project.year}
                        </span>
                        <motion.span
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : isActive
                                ? { x: 3.5, y: -3.5 }
                                : { x: 0, y: 0 }
                          }
                          transition={ARROW_SPRING}
                          className={`inline-block font-mono text-sm transition-colors will-change-transform ${
                            isActive
                              ? 'text-[#E63329]'
                              : 'text-[#5C5C60] dark:text-[#9A9A9F]'
                          }`}
                          aria-hidden="true"
                        >
                          ↗
                        </motion.span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-black/12 px-4 pb-6 pt-5 sm:px-6 lg:hidden dark:border-white/12"
                        >
                          <div className="mb-4 overflow-hidden border border-black/12 dark:border-white/12">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              referrerPolicy="no-referrer"
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                          <p className="text-sm leading-[1.6] text-[#5C5C60] dark:text-[#9A9A9F]">
                            {project.solution}
                          </p>
                          <div className="mt-4 flex items-center gap-4">
                            <TactileButton
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F7F6F2] transition-colors hover:border-[#E63329] hover:bg-[#E63329] hover:text-white dark:border-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0A0A0A] dark:hover:border-[#E63329] dark:hover:bg-[#E63329] dark:hover:text-white"
                            >
                              <span>Полный паспорт</span>
                              <SpringArrow />
                            </TactileButton>
                            <TactileLink
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C60] transition-colors hover:text-[#E63329] dark:text-[#9A9A9F] dark:hover:text-[#E63329]"
                            >
                              <span>GitHub</span>
                              <SpringArrow />
                            </TactileLink>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCatalogProject.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.22, ease: SWISS_EASE }}
                  className="border border-black/15 bg-white dark:border-white/15 dark:bg-[#141416]"
                >
                  <div className="flex items-center justify-between border-b border-black/12 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.07em] dark:border-white/12">
                    <span className="font-semibold text-[#E63329] tabular-nums">
                      Паспорт · № {activeCatalogProject.index} /{' '}
                      {activeCatalogProject.total}
                    </span>
                    <span className="text-[#5C5C60] dark:text-[#9A9A9F]">
                      {activeCatalogProject.year}
                    </span>
                  </div>

                  <div className="border-b border-black/12 dark:border-white/12">
                    <ParallaxMedia
                      src={activeCatalogProject.image}
                      alt={activeCatalogProject.imageAlt}
                      fallbackTitle={activeCatalogProject.title}
                      fallbackIndex={`№ ${activeCatalogProject.index}`}
                      aspectClass="aspect-[16/10]"
                    />
                  </div>

                  <div className="space-y-4 p-6">
                    <div>
                      <h3 className="studio-subhead text-2xl font-extrabold text-[#0A0A0A] dark:text-[#F4F3EF]">
                        {activeCatalogProject.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#5C5C60] dark:text-[#9A9A9F]">
                        {activeCatalogProject.repoLabel}
                      </p>
                    </div>

                    <div className="space-y-2.5 border-t border-black/12 pt-4 text-sm leading-[1.6] text-[#5C5C60] dark:border-white/12 dark:text-[#9A9A9F]">
                      <p>
                        <strong className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F3EF]">
                          Задача:{' '}
                        </strong>
                        {activeCatalogProject.problem}
                      </p>
                      <p>
                        <strong className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F3EF]">
                          Решение:{' '}
                        </strong>
                        {activeCatalogProject.solution}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 border-t border-black/12 pt-4 dark:border-white/12">
                      {activeCatalogProject.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#5C5C60] dark:text-[#9A9A9F]">
                            {metric.label}
                          </div>
                          <div className="mt-1 font-mono text-xs font-semibold text-[#0A0A0A] tabular-nums dark:text-[#F4F3EF]">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-black/12 pt-4 dark:border-white/12">
                      <TactileButton
                        type="button"
                        onClick={() => onSelectProject(activeCatalogProject)}
                        className="inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#F7F6F2] transition-colors hover:border-[#E63329] hover:bg-[#E63329] hover:text-white dark:border-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0A0A0A] dark:hover:border-[#E63329] dark:hover:bg-[#E63329] dark:hover:text-white"
                      >
                        <span>Открыть детали</span>
                        <SpringArrow />
                      </TactileButton>

                      <TactileLink
                        href={activeCatalogProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#5C5C60] transition-colors hover:text-[#E63329] dark:text-[#9A9A9F] dark:hover:text-[#E63329]"
                      >
                        <span>Репозиторий</span>
                        <SpringArrow />
                      </TactileLink>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Niche Studio Shelf: "Ещё в лаборатории на GitHub" */}
        <FadeInBlock className="mt-16 sm:mt-20">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-black/15 pb-3.5 dark:border-white/15">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E63329]">
                Лаборатория
              </span>
              <h3 className="text-lg font-extrabold tracking-[-0.025em] text-[#0A0A0A] dark:text-[#F4F3EF]">
                Нишевые эксперименты на GitHub
              </h3>
            </div>
            <TactileLink
              href={`${PROFILE.identity.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#5C5C60] transition-colors hover:text-[#E63329] dark:text-[#9A9A9F] dark:hover:text-[#E63329]"
            >
              <span>Все {PROFILE.identity.publicReposCount} репозиториев</span>
              <SpringArrow />
            </TactileLink>
          </div>

          <div className="divide-y divide-black/15 border-b border-black/20 dark:divide-white/15 dark:border-white/20">
            {PROFILE.labRepos.map((repo) => (
              <motion.a
                key={repo.code}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial="rest"
                whileHover={prefersReducedMotion ? undefined : 'hover'}
                whileTap={prefersReducedMotion ? undefined : 'tap'}
                className="group grid grid-cols-1 items-baseline gap-2 py-4 transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-[#F7F6F2] sm:grid-cols-12 sm:gap-4 sm:px-4 dark:hover:bg-[#F4F3EF] dark:hover:text-[#0A0A0A]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#E63329] tabular-nums sm:col-span-1">
                  {repo.code}
                </span>
                <span className="font-mono text-sm font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#F7F6F2] sm:col-span-3 dark:text-[#F4F3EF] dark:group-hover:text-[#0A0A0A]">
                  {repo.name}
                </span>
                <span className="text-sm text-[#5C5C60] transition-colors group-hover:text-[#D0D0D5] sm:col-span-6 dark:text-[#9A9A9F] dark:group-hover:text-[#3A3A3D]">
                  {repo.note}
                </span>
                <span className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C60] tabular-nums transition-colors group-hover:text-[#F7F6F2] sm:col-span-2 sm:justify-end dark:text-[#9A9A9F] dark:group-hover:text-[#0A0A0A]">
                  <span>{repo.language}</span>
                  <span aria-hidden="true" className="opacity-35">
                    ·
                  </span>
                  <span>{repo.year}</span>
                  <SpringArrow className="text-[#E63329]" />
                </span>
              </motion.a>
            ))}
          </div>
        </FadeInBlock>
      </div>
    </section>
  );
}
