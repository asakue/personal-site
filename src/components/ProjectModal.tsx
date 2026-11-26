import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { SpringArrow, SWISS_EASE } from './MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E0E10]/70 backdrop-blur-xs"
          />

          {/* Modal Datasheet Surface */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.985 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.99 }
            }
            transition={{ duration: 0.28, ease: SWISS_EASE }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-black/15 bg-[#F5F5F3] text-[#111111] shadow-2xl dark:border-white/15 dark:bg-[#161618] dark:text-[#F5F5F3]"
          >
            {/* Top Technical Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-black/10 bg-[#F5F5F3]/95 px-6 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#161618]/95">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.08em] tabular-nums">
                <span className="font-semibold text-[#FF4D00]">
                  {project.index} / {project.total}
                </span>
                <span aria-hidden="true" className="opacity-35">
                  ·
                </span>
                <span className="text-[#6E6E73] dark:text-[#8E8E93]">
                  Технический паспорт
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть паспорт проекта"
                className="inline-flex h-9 w-9 items-center justify-center border border-black/12 bg-white text-[#111111] transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white dark:border-white/12 dark:bg-[#0E0E10] dark:text-[#F5F5F3] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* High-Resolution Preview */}
            <div className="border-b border-black/10 bg-[#EAEAE6] dark:border-white/10 dark:bg-[#0E0E10]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {/* Datasheet Content */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-3 border-b border-black/10 pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-white/10">
                <div>
                  <div className="mb-2 font-mono text-xs uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#8E8E93]">
                    {project.category} · {project.year}
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl"
                  >
                    {project.title}
                  </h2>
                </div>

                <div className="font-mono text-xs text-[#6E6E73] dark:text-[#8E8E93]">
                  {project.repoLabel}
                </div>
              </div>

              {/* Problem / Solution / Architecture Grid */}
              <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                <div>
                  <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FF4D00]">
                    01 / Проблема
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#6E6E73] dark:text-[#8E8E93]">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FF4D00]">
                    02 / Решение
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#6E6E73] dark:text-[#8E8E93]">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FF4D00]">
                    03 / Архитектура
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#6E6E73] dark:text-[#8E8E93]">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="mb-8 grid grid-cols-1 divide-y divide-black/10 border-y border-black/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/10 dark:border-white/10">
                {project.metrics.map((metric, i) => (
                  <div
                    key={metric.label}
                    className={`py-4 ${
                      i === 0
                        ? 'sm:pr-6'
                        : i === 1
                          ? 'sm:px-6'
                          : 'sm:pl-6'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
                      {metric.label}
                    </div>
                    <div className="mt-1.5 font-mono text-base font-semibold tabular-nums text-[#111111] dark:text-[#F5F5F3]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Stack & External Links */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
                    Технологический стек
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.05em] text-[#111111] dark:text-[#F5F5F3]">
                    {project.stack.join(' · ')}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-[#111111] bg-[#111111] px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.07em] text-[#F5F5F3] transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white dark:border-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#111111] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
                  >
                    <span>Код на GitHub</span>
                    <SpringArrow />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-black/15 bg-white px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.07em] text-[#111111] transition-colors hover:border-[#111111] dark:border-white/15 dark:bg-[#0E0E10] dark:text-[#F5F5F3] dark:hover:border-[#F5F5F3]"
                    >
                      <span>Демо</span>
                      <SpringArrow />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
