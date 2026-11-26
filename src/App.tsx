import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import type { ProjectItem } from './data/profile';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { TechSpecsSection } from './components/TechSpecsSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { Toast } from './components/Toast';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      return localStorage.getItem('theme-preference') === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync theme with <html class="dark"> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme-preference', theme);
    } catch {
      // Ignore storage errors in sandboxed frames
    }
  }, [theme]);

  // Initialize Lenis smooth inertial scrolling (disabled under prefers-reduced-motion)
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    if (reducedMotionQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while project datasheet modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  const scrollToTarget = useCallback((target: string) => {
    const lenis = lenisRef.current;
    if (target === '#top') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(target);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el as HTMLElement, { offset: -64, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        try {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          copied = true;
        } catch {
          copied = false;
        }
      }

      showToast(
        copied ? `Скопировано · ${value}` : `${label}: ${value}`
      );
    },
    [showToast]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F5F5F3] text-[#111111] transition-colors duration-200 dark:bg-[#0E0E10] dark:text-[#F5F5F3]">
        {/* Subtle 12-column Swiss architectural guide lines on wide desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-full max-w-[1440px] -translate-x-1/2 px-12 opacity-45 xl:block"
        >
          <div className="swiss-guides h-full w-full border-r border-black/8 dark:border-white/8" />
        </div>

        <div className="relative z-10">
          <Header
            theme={theme}
            onToggleTheme={setTheme}
            onNavigate={scrollToTarget}
          />

          <main>
            <Hero onNavigate={scrollToTarget} />
            <ProjectsSection onSelectProject={setSelectedProject} />
            <PrinciplesSection />
            <TechSpecsSection />
          </main>

          <Footer
            onCopy={handleCopy}
            onScrollTop={() => scrollToTarget('#top')}
          />
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
