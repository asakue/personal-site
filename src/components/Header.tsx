import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SpringArrow, TACTILE_SPRING, TactileLink } from './MotionPrimitives';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onNavigate: (target: string) => void;
}

export function useLocalClock(timeZone: string) {
  const [timeStr, setTimeStr] = useState<string>(() => formatClock(timeZone));

  useEffect(() => {
    const update = () => setTimeStr(formatClock(timeZone));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return timeStr;
}

function formatClock(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone,
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString('ru-RU', { hour12: false });
  }
}

export function Header({ theme, onToggleTheme, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeStr = useLocalClock(PROFILE.identity.timezone);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/15 bg-[#F7F6F2]/95 backdrop-blur-md transition-colors duration-200 dark:border-white/15 dark:bg-[#0B0B0C]/95">
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute right-0 bottom-[-1px] left-0 h-[2px] origin-left bg-[#E63329]"
        />
      )}
      <div className="mx-auto flex h-15 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Studio Wordmark Stamp + Live Coordinates/Clock */}
        <div className="flex items-center gap-5 shrink-0">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group inline-flex items-baseline gap-0.5 text-[20px] font-extrabold tracking-[-0.05em] text-[#0A0A0A] whitespace-nowrap shrink-0 dark:text-[#F4F3EF]"
          >
            <span>{PROFILE.identity.handle}</span>
            <span
              className="inline-block text-[#E63329] transition-transform duration-200 group-hover:scale-125"
              aria-hidden="true"
            >
              .
            </span>
          </a>

          <div
            className="hidden xl:flex items-center gap-2.5 border-l border-black/15 pl-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C60] dark:border-white/15 dark:text-[#9A9A9F]"
            aria-label={`Статус: ${PROFILE.identity.statusText}, локальное время ${timeStr}`}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E63329] opacity-55" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E63329]" />
            </span>
            <span className="font-medium text-[#0A0A0A] dark:text-[#F4F3EF] whitespace-nowrap">
              {PROFILE.identity.statusText}
            </span>
            <span aria-hidden="true" className="opacity-35">
              /
            </span>
            <span className="tabular-nums whitespace-nowrap">
              {timeStr} {PROFILE.identity.timezoneLabel}
            </span>
          </div>
        </div>

        {/* Zone 2: Numbered Editorial Navigation */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {PROFILE.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="group relative inline-flex items-baseline gap-1.5 py-1 text-[13px] font-semibold tracking-[-0.01em] text-[#5C5C60] transition-colors duration-150 hover:text-[#0A0A0A] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#E63329] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-[#9A9A9F] dark:hover:text-[#F4F3EF]"
            >
              <span className="font-mono text-[10px] text-[#E63329] tabular-nums">
                {item.index}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Zone 3: Tactile ДЕНЬ / НОЧЬ Toggle + Studio Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Переключатель темы"
            className="relative inline-flex items-center border border-black/20 bg-white p-0.5 dark:border-white/20 dark:bg-[#141416]"
          >
            {(
              [
                { mode: 'light', label: 'ДЕНЬ' },
                { mode: 'dark', label: 'НОЧЬ' },
              ] as const
            ).map(({ mode, label }) => {
              const active = theme === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onToggleTheme(mode)}
                  aria-pressed={active}
                  className={`relative z-10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F7F6F2] dark:text-[#0A0A0A]'
                      : 'text-[#5C5C60] hover:text-[#0A0A0A] dark:text-[#9A9A9F] dark:hover:text-[#F4F3EF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-theme-thumb"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 -z-10 bg-[#0A0A0A] dark:bg-[#F4F3EF]"
                    />
                  )}
                  {label}
                </button>
              );
            })}
          </div>

          <TactileLink
            href="#contacts"
            onClick={(e) => handleLinkClick(e, '#contacts')}
            className="group hidden sm:inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F7F6F2] transition-colors duration-150 hover:border-[#E63329] hover:bg-[#E63329] hover:text-white whitespace-nowrap shrink-0 dark:border-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0A0A0A] dark:hover:border-[#E63329] dark:hover:bg-[#E63329] dark:hover:text-white"
          >
            <span>Написать</span>
            <SpringArrow />
          </TactileLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#0A0A0A] md:hidden dark:border-white/20 dark:bg-[#141416] dark:text-[#F4F3EF]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Мобильная навигация"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="border-t border-black/15 bg-[#F7F6F2] px-5 py-4 md:hidden dark:border-white/15 dark:bg-[#0B0B0C]"
          >
            <div className="flex flex-col divide-y divide-black/12 dark:divide-white/12">
              {PROFILE.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-center justify-between py-3.5 text-base font-bold tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F4F3EF]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#E63329] tabular-nums">
                    {item.index}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
