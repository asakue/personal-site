import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SpringArrow, TACTILE_SPRING } from './MotionPrimitives';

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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-[#F5F5F3]/92 backdrop-blur-md transition-colors duration-200 dark:border-white/8 dark:bg-[#0E0E10]/92">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Brand mark + Live availability status on wide desktop */}
        <div className="flex items-center gap-6 shrink-0">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group inline-flex items-center gap-1.5 text-[17px] font-bold tracking-[-0.03em] text-[#111111] whitespace-nowrap shrink-0 dark:text-[#F5F5F3]"
          >
            <span>{PROFILE.identity.handle}</span>
            <span
              className="inline-block h-1.5 w-1.5 bg-[#FF4D00] transition-transform duration-200 group-hover:scale-125"
              aria-hidden="true"
            />
          </a>

          <div
            className="hidden xl:flex items-center gap-2.5 border-l border-black/10 pl-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6E6E73] dark:border-white/10 dark:text-[#8E8E93]"
            aria-label={`Статус: ${PROFILE.identity.statusText}, локальное время ${timeStr}`}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D00] opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D00]" />
            </span>
            <span className="text-[#111111] dark:text-[#F5F5F3] whitespace-nowrap">
              {PROFILE.identity.statusText}
            </span>
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
            <span className="tabular-nums whitespace-nowrap">
              {timeStr} {PROFILE.identity.timezoneLabel}
            </span>
          </div>
        </div>

        {/* Zone 2: Clean single-line navigation */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {PROFILE.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="relative py-1 text-[14px] font-medium text-[#6E6E73] transition-colors duration-150 hover:text-[#111111] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#FF4D00] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-[#8E8E93] dark:hover:text-[#F5F5F3]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Tactile LIGHT / DARK switch + Quick contact CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Переключатель темы"
            className="relative inline-flex items-center border border-black/10 bg-white p-0.5 dark:border-white/10 dark:bg-[#161618]"
          >
            {(['light', 'dark'] as const).map((mode) => {
              const active = theme === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onToggleTheme(mode)}
                  aria-pressed={active}
                  className={`relative z-10 px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F5F5F3] dark:text-[#111111]'
                      : 'text-[#6E6E73] hover:text-[#111111] dark:text-[#8E8E93] dark:hover:text-[#F5F5F3]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="theme-toggle-thumb"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 -z-10 bg-[#111111] dark:bg-[#F5F5F3]"
                    />
                  )}
                  {mode === 'light' ? 'LIGHT' : 'DARK'}
                </button>
              );
            })}
          </div>

          <a
            href="#contacts"
            onClick={(e) => handleLinkClick(e, '#contacts')}
            className="group hidden sm:inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F5F5F3] transition-colors duration-150 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white whitespace-nowrap shrink-0 dark:border-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#111111] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
          >
            <span>Связаться</span>
            <SpringArrow />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex h-10 w-10 items-center justify-center border border-black/10 bg-white text-[#111111] md:hidden dark:border-white/10 dark:bg-[#161618] dark:text-[#F5F5F3]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Мобильная навигация"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-black/8 bg-[#F5F5F3] px-5 py-4 md:hidden dark:border-white/8 dark:bg-[#0E0E10]"
          >
            <div className="flex flex-col divide-y divide-black/8 dark:divide-white/8">
              {PROFILE.nav.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-center justify-between py-3.5 text-base font-medium text-[#111111] dark:text-[#F5F5F3]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#6E6E73] tabular-nums dark:text-[#8E8E93]">
                    0{idx + 1}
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
