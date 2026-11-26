import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TACTILE_SPRING } from './MotionPrimitives';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex justify-end"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={TACTILE_SPRING}
            className="pointer-events-auto flex items-center gap-3 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-3 text-[#F4F3EF] shadow-xl dark:border-[#F4F3EF]/25 dark:bg-[#F4F3EF] dark:text-[#0A0A0A]"
          >
            <span className="h-2.5 w-2.5 shrink-0 bg-[#E63329]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.06em] whitespace-nowrap">
              {message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
