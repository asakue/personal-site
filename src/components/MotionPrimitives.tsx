import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 32,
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
    <span className={`block overflow-hidden pt-[0.08em] -mt-[0.08em] pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '108%', opacity: 0.001 }}
        animate={immediate ? { y: '0%', opacity: 1 } : undefined}
        whileInView={!immediate ? { y: '0%', opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.68,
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
      initial={{ opacity: 0, y: 12 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={!immediate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: SWISS_EASE }}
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

const CURSOR_SPRING = { stiffness: 170, damping: 24, mass: 0.45 };
const SCROLL_SPRING = { stiffness: 120, damping: 28, mass: 0.3 };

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

  // Scroll-driven parallax vertical shift + subtle Apple-style scale
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const scrollY = useTransform(smoothProgress, [0, 1], ['-3.5%', '3.5%']);
  const scrollScale = useTransform(smoothProgress, [0, 0.5, 1], [1.11, 1.055, 1.09]);

  // Tactile mouse-follow offset & gentle hover scale (zero React re-renders)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const rawHoverScale = useMotionValue(1);

  const mouseX = useSpring(rawMouseX, CURSOR_SPRING);
  const mouseY = useSpring(rawMouseY, CURSOR_SPRING);
  const hoverScale = useSpring(rawHoverScale, CURSOR_SPRING);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    // Restrained ±9px tactile shift keeps minimalism intact and edges sealed
    rawMouseX.set(normX * -18);
    rawMouseY.set(normY * -14);
  };

  const handleMouseEnter = () => {
    if (prefersReducedMotion) return;
    rawHoverScale.set(1.03);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
    rawHoverScale.set(1);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden bg-[#E9E7E0] dark:bg-[#19191C] ${aspectClass} ${className}`}
    >
      {!imgError ? (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: scrollY, scale: scrollScale }}
          className="h-full w-full will-change-transform"
        >
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            style={
              prefersReducedMotion
                ? undefined
                : { x: mouseX, y: mouseY, scale: hoverScale }
            }
            className="h-full w-full object-cover will-change-transform"
          />
        </motion.div>
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-6 text-[#0A0A0A] dark:text-[#F4F3EF]">
          <span className="font-mono text-xs tracking-wider text-[#E63329] tabular-nums">
            {fallbackIndex}
          </span>
          <span className="text-lg font-bold tracking-tight">
            {fallbackTitle}
          </span>
        </div>
      )}
    </div>
  );
}

export const ARROW_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 22,
  mass: 0.55,
};

export const PRESS_SPRING = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 28,
  mass: 0.6,
};

const ARROW_VARIANTS = {
  ne: {
    rest: { x: 0, y: 0, transition: ARROW_SPRING },
    hover: { x: 3.5, y: -3.5, transition: ARROW_SPRING },
    tap: { x: 1.5, y: -1.5, transition: ARROW_SPRING },
  },
  down: {
    rest: { x: 0, y: 0, transition: ARROW_SPRING },
    hover: { x: 0, y: 3.5, transition: ARROW_SPRING },
    tap: { x: 0, y: 1.5, transition: ARROW_SPRING },
  },
  up: {
    rest: { x: 0, y: 0, transition: ARROW_SPRING },
    hover: { x: 0, y: -3.5, transition: ARROW_SPRING },
    tap: { x: 0, y: -1.5, transition: ARROW_SPRING },
  },
};

const ARROW_GLYPHS = {
  ne: '↗',
  down: '↓',
  up: '↑',
} as const;

interface SpringArrowProps {
  className?: string;
  direction?: 'ne' | 'down' | 'up';
}

export function SpringArrow({
  className = '',
  direction = 'ne',
}: SpringArrowProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <span aria-hidden="true" className={`inline-block ${className}`}>
        {ARROW_GLYPHS[direction]}
      </span>
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      variants={ARROW_VARIANTS[direction]}
      className={`inline-block will-change-transform ${className}`}
    >
      {ARROW_GLYPHS[direction]}
    </motion.span>
  );
}

type TactileButtonProps = React.ComponentPropsWithoutRef<typeof motion.button>;

export function TactileButton({
  children,
  className = '',
  ...props
}: TactileButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      initial="rest"
      whileHover={prefersReducedMotion ? undefined : 'hover'}
      whileTap={prefersReducedMotion ? undefined : 'tap'}
      variants={
        prefersReducedMotion
          ? undefined
          : {
              rest: { scale: 1, transition: PRESS_SPRING },
              hover: { scale: 1.01, transition: PRESS_SPRING },
              tap: { scale: 0.975, transition: PRESS_SPRING },
            }
      }
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

type TactileLinkProps = React.ComponentPropsWithoutRef<typeof motion.a>;

export function TactileLink({
  children,
  className = '',
  ...props
}: TactileLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      initial="rest"
      whileHover={prefersReducedMotion ? undefined : 'hover'}
      whileTap={prefersReducedMotion ? undefined : 'tap'}
      variants={
        prefersReducedMotion
          ? undefined
          : {
              rest: { scale: 1, transition: PRESS_SPRING },
              hover: { scale: 1.01, transition: PRESS_SPRING },
              tap: { scale: 0.98, transition: PRESS_SPRING },
            }
      }
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
}
