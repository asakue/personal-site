import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE, type ProjectItem } from '../data/profile';
import {
  FadeInBlock,
  MaskedLineReveal,
  ParallaxMedia,
  SpringArrow,
  SWISS_EASE,
  TACTILE_SPRING,
} from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<'bento' | 'catalog'>('bento');
  const [activeCatalogId, setActiveCatalogId] = useState<string>(
    PROFILE.projects[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  const activeCatalogProject =
    PROFILE.projects.find((p) => p.id === activeCatalogId) ?? PROFILE.projects[0];

  return (
    <section
      id="projects"
      className="border-b border-black/8 py-20 sm:py-28 lg:py-32 dark:border-white/8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 border-b border-black/8 pb-8 sm:mb-16 md:flex-row md:items-end md:justify-between dark:border-white/8">
          <div>
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
              <span className="text-[#FF4D00] tabular-nums">01</span> / Избранные работы
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#111111] dark:text-[#F5F5F3]">
              <MaskedLineReveal>Продукты и инструменты</MaskedLineReveal>
            </h2>
          </div>

          {/* Tactile View Mode Switcher: Витрина / Каталог */}
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#6E6E73] tabular-nums dark:text-[#8E8E93]">
              Всего: 0{PROFILE.projects.length}
            </span>
            <div
              role="tablist"
              aria-label="Режим просмотра проектов"
              className="inline-flex items-center border border-black/10 bg-white p-0.5 dark:border-white/10 dark:bg-[#161618]"
            >
              {(
                [
                  { id: 'bento', label: 'Витрина' },
                  { id: 'catalog', label: 'Каталог' },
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
                    className={`relative z-10 px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.07em] transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#F5F5F3] dark:text-[#111111]'
                        : 'text-[#6E6E73] hover:text-[#111111] dark:text-[#8E8E93] dark:hover:text-[#F5F5F3]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-view-thumb"
                        transition={TACTILE_SPRING}
                        className="absolute inset-0 -z-10 bg-[#111111] dark:bg-[#F5F5F3]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mode 1: Asymmetric 12-Column Swiss Bento Showcase */}
        {viewMode === 'bento' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {PROFILE.projects.map((project, idx) => {
              const spanClass =
                project.gridSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';
              const aspectClass =
                project.gridSpan === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

              return (
                <FadeInBlock
                  key={project.id}
                  delay={idx * 0.06}
                  className={spanClass}
                >
                  <article className="group flex h-full flex-col border border-black/8 bg-white transition-colors duration-200 hover:border-black/22 dark:border-white/8 dark:bg-[#161618] dark:hover:border-white/22">
                    {/* Card Top Metadata Bar */}
                    <div className="flex items-center justify-between border-b border-black/8 px-6 py-4 dark:border-white/8">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] tabular-nums">
                        <span className="font-semibold text-[#FF4D00]">
                          {project.index}
                        </span>
                        <span className="text-[#6E6E73] dark:text-[#8E8E93]">
                          / {project.total}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#8E8E93]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                    </div>

                    {/* Visual Studio Preview with Apple-grade scroll parallax */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Открыть паспорт проекта ${project.title}`}
                      className="block w-full overflow-hidden border-b border-black/8 text-left focus-visible:outline-offset-[-2px] dark:border-white/8"
                    >
                      <ParallaxMedia
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fallbackIndex={`${project.index} / ${project.total}`}
                        aspectClass={aspectClass}
                      />
                    </button>

                    {/* Editorial Copy & Problem -> Solution */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="mb-3 flex items-baseline justify-between gap-4">
                          <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-[#FF4D00] sm:text-[28px] dark:text-[#F5F5F3] dark:group-hover:text-[#FF4D00]">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="text-left"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <span className="font-mono text-xs text-[#6E6E73] tabular-nums whitespace-nowrap dark:text-[#8E8E93]">
                            {project.metrics[0]?.value}
                          </span>
                        </div>

                        <p className="mb-5 text-[15px] leading-[1.55] text-[#111111] dark:text-[#E5E5E7]">
                          {project.summary}
                        </p>

                        <div className="space-y-2.5 border-t border-black/8 pt-4 text-[14px] leading-[1.55] text-[#6E6E73] dark:border-white/8 dark:text-[#8E8E93]">
                          <p>
                            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                              Проблема:{' '}
                            </span>
                            {project.problem}
                          </p>
                          <p>
                            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                              Решение:{' '}
                            </span>
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Footer: Monospace Unboxed Stack + Links */}
                      <div className="mt-6 flex flex-col gap-4 border-t border-black/8 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/8">
                        <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#8E8E93]">
                          {project.stack.join(' · ')}
                        </div>

                        <div className="flex items-center gap-5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="group/btn inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-[#111111] transition-colors hover:text-[#FF4D00] whitespace-nowrap dark:text-[#F5F5F3] dark:hover:text-[#FF4D00]"
                          >
                            <span>Паспорт</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-150 group-hover/btn:translate-x-[2px] group-hover/btn:-translate-y-[2px]"
                            >
                              ↗
                            </span>
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/repo inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-[#6E6E73] transition-colors hover:text-[#FF4D00] whitespace-nowrap dark:text-[#8E8E93] dark:hover:text-[#FF4D00]"
                          >
                            <span>GitHub</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-150 group-hover/repo:translate-x-[2px] group-hover/repo:-translate-y-[2px]"
                            >
                              ↗
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeInBlock>
              );
            })}
          </div>
        ) : (
          /* Mode 2: Interactive Technical Catalog with Live Side Preview & Passport */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left 7 Cols: Interactive Project Rows */}
            <div className="divide-y divide-black/8 border-y border-black/8 lg:col-span-7 dark:divide-white/8 dark:border-white/8">
              {PROFILE.projects.map((project) => {
                const isActive = project.id === activeCatalogProject.id;

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setActiveCatalogId(project.id)}
                    className={`group relative transition-colors duration-150 ${
                      isActive
                        ? 'bg-white dark:bg-[#161618]'
                        : 'hover:bg-white/60 dark:hover:bg-[#161618]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCatalogId(project.id);
                      }}
                      onDoubleClick={() => onSelectProject(project)}
                      aria-expanded={isActive}
                      className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left sm:px-6"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums transition-colors ${
                            isActive
                              ? 'text-[#FF4D00]'
                              : 'text-[#6E6E73] dark:text-[#8E8E93]'
                          }`}
                        >
                          {project.index}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h3 className="text-xl font-bold tracking-[-0.03em] text-[#111111] sm:text-2xl dark:text-[#F5F5F3]">
                              {project.title}
                            </h3>
                            <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#8E8E93]">
                              {project.category}
                            </span>
                          </div>
                          <p className="mt-2 max-w-[54ch] text-sm leading-[1.55] text-[#6E6E73] dark:text-[#8E8E93]">
                            {project.summary}
                          </p>
                          <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#8E8E93]">
                            {project.stack.join(' · ')}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="font-mono text-xs text-[#6E6E73] tabular-nums dark:text-[#8E8E93]">
                          {project.year}
                        </span>
                        <span
                          className={`font-mono text-sm transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-0.5 -translate-y-0.5 text-[#FF4D00]'
                              : 'text-[#6E6E73] dark:text-[#8E8E93]'
                          }`}
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </div>
                    </button>

                    {/* Mobile/Tablet inline expandable technical passport */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-black/8 px-4 pb-6 pt-5 sm:px-6 lg:hidden dark:border-white/8"
                        >
                          <div className="mb-4 overflow-hidden border border-black/8 dark:border-white/8">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              referrerPolicy="no-referrer"
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                          <div className="space-y-2.5 text-sm leading-[1.55] text-[#6E6E73] dark:text-[#8E8E93]">
                            <p>
                              <strong className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                                Задача:{' '}
                              </strong>
                              {project.problem}
                            </p>
                            <p>
                              <strong className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                                Решение:{' '}
                              </strong>
                              {project.solution}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F5F5F3] dark:border-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#111111]"
                            >
                              <span>Полный паспорт</span>
                              <SpringArrow />
                            </button>
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6E6E73] hover:text-[#FF4D00] dark:text-[#8E8E93]"
                            >
                              GitHub ↗
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Cols: Sticky Synchronized Technical Passport Preview (Desktop) */}
            <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCatalogProject.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.24, ease: SWISS_EASE }}
                  className="border border-black/8 bg-white dark:border-white/8 dark:bg-[#161618]"
                >
                  <div className="flex items-center justify-between border-b border-black/8 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.07em] dark:border-white/8">
                    <span className="text-[#FF4D00] tabular-nums">
                      Технический паспорт · {activeCatalogProject.index} /{' '}
                      {activeCatalogProject.total}
                    </span>
                    <span className="text-[#6E6E73] dark:text-[#8E8E93]">
                      {activeCatalogProject.year}
                    </span>
                  </div>

                  <div className="overflow-hidden border-b border-black/8 bg-[#EAEAE6] dark:border-white/8 dark:bg-[#1D1D20]">
                    <img
                      src={activeCatalogProject.image}
                      alt={activeCatalogProject.imageAlt}
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  <div className="space-y-4 p-6">
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3]">
                        {activeCatalogProject.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#8E8E93]">
                        {activeCatalogProject.repoLabel}
                      </p>
                    </div>

                    <div className="space-y-2.5 border-t border-black/8 pt-4 text-sm leading-[1.55] text-[#6E6E73] dark:border-white/8 dark:text-[#8E8E93]">
                      <p>
                        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                          Задача:{' '}
                        </span>
                        {activeCatalogProject.problem}
                      </p>
                      <p>
                        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111] dark:text-[#F5F5F3]">
                          Решение:{' '}
                        </span>
                        {activeCatalogProject.solution}
                      </p>
                    </div>

                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-3 gap-3 border-t border-black/8 pt-4 dark:border-white/8">
                      {activeCatalogProject.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#8E8E93]">
                            {metric.label}
                          </div>
                          <div className="mt-1 font-mono text-xs font-semibold text-[#111111] tabular-nums dark:text-[#F5F5F3]">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between border-t border-black/8 pt-4 dark:border-white/8">
                      <button
                        type="button"
                        onClick={() => onSelectProject(activeCatalogProject)}
                        className="group inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-[#F5F5F3] transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white dark:border-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#111111] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
                      >
                        <span>Открыть детали</span>
                        <SpringArrow />
                      </button>

                      <a
                        href={activeCatalogProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] transition-colors hover:text-[#FF4D00] dark:text-[#8E8E93] dark:hover:text-[#FF4D00]"
                      >
                        <span>Репозиторий</span>
                        <SpringArrow />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
