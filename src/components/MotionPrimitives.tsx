import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

export const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

interface MaskedLineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedLineReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: MaskedLineRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '108%', opacity: 0.001 }}
        animate={immediate ? { y: '0%', opacity: 1 } : undefined}
        whileInView={!immediate ? { y: '0%', opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.72,
          delay,
          ease: SWISS_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface FadeInBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function FadeInBlock({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: FadeInBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={!immediate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxMediaProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackIndex: string;
  aspectClass?: string;
  className?: string;
}

export function ParallaxMedia({
  src,
  alt,
  fallbackTitle,
  fallbackIndex,
  aspectClass = 'aspect-[16/10]',
  className = '',
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.0]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#EAEAE6] dark:bg-[#1D1D20] ${aspectClass} ${className}`}
    >
      {!imgError ? (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          style={prefersReducedMotion ? undefined : { y, scale }}
          className="h-full w-full object-cover will-change-transform transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-6 text-[#111111] dark:text-[#F5F5F3]">
          <span className="font-mono text-xs tracking-wider text-[#FF4D00] tabular-nums">
            {fallbackIndex}
          </span>
          <span className="text-lg font-semibold tracking-tight">
            {fallbackTitle}
          </span>
        </div>
      )}
    </div>
  );
}

interface SpringArrowProps {
  className?: string;
}

export function SpringArrow({ className = '' }: SpringArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] ${className}`}
    >
      ↗
    </span>
  );
}
