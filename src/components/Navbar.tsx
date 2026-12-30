import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onCreateBawaal: (e: React.MouseEvent<HTMLElement>) => void;
}

export function Navbar({ isDark, onToggleTheme, onCreateBawaal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, backgroundColor: 'var(--bawaal-accent)' }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left"
      />

      {/* Floating Rounded Card Navbar matching attached reference */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-[60] px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 rounded-2xl border px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? 'bg-white/95 dark:bg-[#111115]/92 backdrop-blur-xl border-zinc-200 dark:border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
              : 'bg-white/92 dark:bg-[#111115]/88 backdrop-blur-md border-zinc-200/80 dark:border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)]'
          }`}
        >
          {/* Zone 1: Crisp Geometric Brand Monogram + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 shrink-0 text-zinc-950 dark:text-white transition-transform duration-200 group-hover:scale-105"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 7L12 7L17.5 16L12 25L5 25L10.5 16L5 7Z"
                fill="currentColor"
              />
              <path
                d="M15.5 7L27 7L21.5 16L27 25L15.5 25L21 16L15.5 7Z"
                fill="var(--bawaal-accent)"
              />
            </svg>
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight uppercase text-zinc-950 dark:text-white">
              {SITE_CONFIG.brand.name}
            </span>
          </a>

          {/* Zone 2: Clean centered single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: 'var(--bawaal-accent)' }}
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Rounded solid Let's Talk button + mobile menu trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-5 py-2.5 text-xs font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Let’s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/15 text-zinc-900 dark:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer matching floating card style */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-22 z-[59] rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#111115] p-6 md:hidden shadow-2xl"
          >
            <nav className="flex flex-col gap-1 mb-6">
              {SITE_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-lg font-semibold text-zinc-900 dark:text-white border-b border-zinc-200/70 dark:border-white/10"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
              <button
                type="button"
                onClick={(e) => {
                  setMobileOpen(false);
                  onCreateBawaal(e);
                }}
                className="rounded-full border border-zinc-300 dark:border-white/20 px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-white cursor-pointer"
              >
                Create Bawaal
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-xl px-5 py-3 text-sm font-semibold text-white mt-2"
                style={{ backgroundColor: 'var(--bawaal-accent)' }}
              >
                Let’s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
