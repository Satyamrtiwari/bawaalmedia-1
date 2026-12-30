import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MonitorPlay, Zap } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MagneticButton } from './MagneticButton';
import { ThemeToggle } from './ThemeToggle';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onCreateBawaal: (e: React.MouseEvent<HTMLElement>) => void;
  bawaalCount: number;
}

export function HeroSection({
  isDark,
  onToggleTheme,
  onCreateBawaal,
  bawaalCount,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden"
    >
      {/* Ambient studio spotlight behind hero (lighter blur on mobile GPU) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[320px] sm:h-[420px] w-[92vw] max-w-[760px] rounded-full blur-[64px] sm:blur-[110px] opacity-20 dark:opacity-22"
        style={{ backgroundColor: 'var(--bawaal-accent)' }}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center flex flex-col items-center">
        {/* Clean trust kicker */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-7 flex items-center gap-2"
        >
          <span>{SITE_CONFIG.brand.heroBadge}</span>
        </motion.p>

        {/* Exact requested tagline with centered Bawaal & glowing Hindi ground reflection */}
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center w-full"
        >
          <span className="font-display text-[clamp(2rem,4.4vw,3.85rem)] font-bold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-white">
            We build brands by doing
          </span>

          {/* Centered focal "Bawaal" with luminous Hindi reflection "बवाल" cast on the ground */}
          <span className="relative my-2 sm:my-3 flex flex-col items-center justify-center w-full pb-12 sm:pb-16">
            {/* Soft pool of ground light underneath Bawaal */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 h-8 sm:h-12 w-56 sm:w-80 rounded-full blur-2xl opacity-45 dark:opacity-55"
              style={{ backgroundColor: 'var(--bawaal-accent)' }}
            />

            {/* Primary English "Bawaal" */}
            <span
              className="relative z-10 italic font-bold text-[clamp(3.6rem,9.2vw,7.4rem)] leading-[0.9] tracking-[-0.03em]"
              style={{
                fontFamily: 'var(--font-serif)',
                color: 'var(--bawaal-accent)',
              }}
            >
              Bawaal
            </span>

            {/* Crisp floor reflection line */}
            <span
              aria-hidden="true"
              className="relative z-10 mt-1 h-[1px] w-44 sm:w-64 opacity-40"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, var(--bawaal-accent) 50%, transparent 100%)',
              }}
            />

            {/* Flipped Hindi "बवाल" ground reflection in soft light */}
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none select-none absolute top-[62%] sm:top-[61%] left-1/2 -translate-x-1/2 text-[clamp(2.5rem,6.4vw,5.1rem)] font-extrabold leading-none tracking-wide"
              style={{
                fontFamily: 'var(--font-devanagari)',
                color: 'var(--bawaal-accent)',
                transform: 'scaleY(-0.78)',
                WebkitMaskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)',
                filter: 'blur(0.4px)',
                textShadow: '0 0 28px var(--bawaal-accent-glow)',
              }}
            >
              {SITE_CONFIG.brand.hindiMark}
            </motion.span>
          </span>

          <span className="font-display text-[clamp(2rem,4.4vw,3.85rem)] font-bold tracking-[-0.03em] leading-[1.05] text-zinc-950 dark:text-white">
            work
          </span>
        </motion.h1>

        {/* Subcopy */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed"
        >
          {SITE_CONFIG.brand.heroSubcopy}
        </motion.p>

        {/* Dual primary & secondary CTA buttons */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton
            href="#contact"
            cursorLabel="Book"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-6 py-3.5 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>{SITE_CONFIG.brand.heroPrimaryCta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            href="#edits"
            cursorLabel="Watch"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/20 bg-white/80 dark:bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white hover:border-[var(--bawaal-accent)] transition-colors whitespace-nowrap shrink-0"
          >
            <MonitorPlay className="h-4 w-4" style={{ color: 'var(--bawaal-accent)' }} />
            <span>{SITE_CONFIG.brand.heroSecondaryCta}</span>
          </MagneticButton>
        </motion.div>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.38 }}
          className="mt-4 text-xs text-zinc-500 dark:text-zinc-400"
        >
          {SITE_CONFIG.brand.heroHelperNote}
        </motion.p>

        {/* Utility controls: Day/Night Eclipse Toggle + Create Bawaal burst */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-zinc-200/80 dark:border-white/10 w-full max-w-md"
        >
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <MagneticButton
            onClick={onCreateBawaal}
            cursorLabel="Boom"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--bawaal-accent)] bg-[var(--bawaal-accent-soft)] px-4 py-2 text-xs font-semibold text-zinc-950 dark:text-white transition-transform hover:scale-[1.04] active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Zap
              className="h-3.5 w-3.5 fill-current"
              style={{ color: 'var(--bawaal-accent)' }}
            />
            <span>
              Create Bawaal{bawaalCount > 0 ? ` (${bawaalCount})` : ''}
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
