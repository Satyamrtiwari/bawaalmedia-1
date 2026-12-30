import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setIsDone(true);
      onComplete();
      return;
    }

    const duration = 760;
    const stepMs = 76;
    const totalSteps = Math.max(1, Math.round(duration / stepMs));
    let step = 0;

    const timer = window.setInterval(() => {
      step += 1;
      const pct = Math.min(1, step / totalSteps);
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));

      if (step >= totalSteps) {
        window.clearInterval(timer);
        doneTimeout = window.setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 120);
      }
    }, stepMs);

    let doneTimeout = 0;
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(doneTimeout);
    };
  }, [onComplete, prefersReduced]);

  const handleSkip = () => {
    setIsDone(true);
    onComplete();
  };

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#08080A] text-[#F7F6F2] p-6 sm:p-10 select-none overflow-hidden"
          aria-label="Loading Bawaal Media"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-wider text-zinc-400 tabular-nums">
              {SITE_CONFIG.brand.headquarters}
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors px-3 py-1.5 border border-white/15 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skip intro
            </button>
          </div>

          {/* Center kinetic mark */}
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <motion.span
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl font-extrabold leading-none"
              style={{
                fontFamily: 'var(--font-devanagari)',
                color: 'var(--bawaal-accent)',
              }}
            >
              {SITE_CONFIG.brand.hindiMark}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
            >
              {SITE_CONFIG.brand.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-sm text-zinc-400 max-w-sm"
            >
              {SITE_CONFIG.brand.meaning}
            </motion.p>
          </div>

          {/* Bottom counter & progress bar */}
          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="text-xs text-zinc-400">
                Cueing showreel &amp; studio assets
              </span>
              <span className="font-mono text-4xl sm:text-6xl font-semibold tabular-nums leading-none text-white">
                {String(progress).padStart(2, '0')}
                <span style={{ color: 'var(--bawaal-accent)' }}>%</span>
              </span>
            </div>
            <div className="h-[3px] w-full bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left rounded-full"
                style={{ backgroundColor: 'var(--bawaal-accent)' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
