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
            className="pointer-events-auto flex items-center gap-3 border border-black/12 bg-[#111111] px-4 py-3 text-[#F5F5F3] shadow-lg dark:border-white/15 dark:bg-[#F5F5F3] dark:text-[#111111]"
          >
            <span className="h-2 w-2 shrink-0 bg-[#FF4D00]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.06em] whitespace-nowrap">
              {message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
