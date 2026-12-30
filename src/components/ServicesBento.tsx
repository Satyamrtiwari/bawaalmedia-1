import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Sparkles, Zap } from 'lucide-react';
import { TiltSpotlightCard } from './TiltSpotlightCard';
import { OptimizedImage } from './OptimizedImage';

export function ServicesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered section header */}
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            Our Services
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Every Service you’ll ever Need
          </h2>
        </div>

        {/* Top Row: 3 Bento Cards with signature lime-highlighted card titles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {/* Card 1: Website & App Development */}
          <TiltSpotlightCard
            maxTilt={4}
            className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 flex flex-col justify-between gap-6 min-h-[300px]"
          >
            <div>
              <h3 className="inline-block rounded-full bg-[#78C800] px-4 py-1.5 font-display text-sm sm:text-base font-bold tracking-tight text-[#1A3300]">
                Website &amp; App Development
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3">
                Fast, responsive sites &amp; launch funnels
              </p>
            </div>

            {/* Layered miniature UI preview frames */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#18181F] p-3 space-y-2 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                </div>
                <div className="h-2.5 w-3/4 rounded bg-zinc-900 dark:bg-white" />
                <div className="h-2 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <div
                    className="h-9 rounded-md opacity-90"
                    style={{ backgroundColor: 'var(--bawaal-accent)' }}
                  />
                  <div className="h-9 rounded-md bg-zinc-200 dark:bg-zinc-700" />
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-950 text-white p-3 space-y-2 translate-y-2 transition-transform duration-300 hover:-translate-y-1">
                <div className="h-2 w-1/2 rounded bg-white/40" />
                <div className="h-2.5 w-5/6 rounded bg-white" />
                <div className="h-2 w-2/3 rounded bg-white/30" />
                <div className="pt-2 flex items-center justify-between">
                  <span
                    className="h-5 w-12 rounded-full"
                    style={{ backgroundColor: 'var(--bawaal-accent)' }}
                  />
                  <span className="font-mono text-[10px] text-white/70">98/100</span>
                </div>
              </div>
            </div>
          </TiltSpotlightCard>

          {/* Card 2: Editing & Shooting */}
          <TiltSpotlightCard
            maxTilt={5}
            className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 flex flex-col justify-between items-center text-center gap-6 min-h-[300px]"
          >
            <div className="w-full text-left">
              <h3 className="inline-block rounded-full bg-[#78C800] px-4 py-1.5 font-display text-sm sm:text-base font-bold tracking-tight text-[#1A3300]">
                Editing &amp; Shooting
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3">
                High-retention edits &amp; studio shoots
              </p>
            </div>

            <motion.div
              animate={!prefersReduced && inView ? { rotate: [0, -3, 3, 0] } : undefined}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-28 w-28 items-center justify-center rounded-3xl shadow-2xl text-white transition-transform duration-300 group-hover:scale-110 bg-gradient-to-br from-[#FF4D1A] via-[#E11D48] to-[#7C3AED]"
            >
              <Film className="h-14 w-14 stroke-[1.8]" />
            </motion.div>

            <p className="font-display text-base font-bold text-zinc-900 dark:text-white">
              Reels &amp; Shorts &amp; Long-form
            </p>
          </TiltSpotlightCard>

          {/* Card 3: Designing & Branding */}
          <TiltSpotlightCard
            maxTilt={4}
            className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 flex flex-col justify-between gap-6 min-h-[300px]"
          >
            <div>
              <h3 className="inline-block rounded-full bg-[#78C800] px-4 py-1.5 font-display text-sm sm:text-base font-bold tracking-tight text-[#1A3300]">
                Designing &amp; Branding
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3">
                Loud visual identities &amp; social kits
              </p>
            </div>

            {/* Mini brand collage */}
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-900">
                <OptimizedImage
                  src="/src/assets/images/work_beverage_drop_1798634553427.webp"
                  alt="Brand packaging design preview"
                  sizes="140px"
                  width={960}
                  height={716}
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="aspect-square rounded-lg flex items-center justify-center text-white font-display text-2xl font-extrabold"
                style={{ backgroundColor: 'var(--bawaal-accent)' }}
              >
                Aa
              </div>
              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-900">
                <OptimizedImage
                  src="/src/assets/images/work_streetwear_campaign_1798634553428.webp"
                  alt="Editorial poster design preview"
                  sizes="140px"
                  width={960}
                  height={716}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 h-14 rounded-lg bg-zinc-950 dark:bg-zinc-900 border border-white/10 px-3 flex items-center justify-between text-white">
                <span
                  className="font-extrabold text-xl"
                  style={{ fontFamily: 'var(--font-devanagari)' }}
                >
                  बवाल
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  Identity Kit
                </span>
              </div>
              <div className="h-14 rounded-lg overflow-hidden bg-zinc-900">
                <OptimizedImage
                  src="/src/assets/images/work_ev_mobility_1798634554892.webp"
                  alt="Mobility identity preview"
                  sizes="140px"
                  width={960}
                  height={716}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </TiltSpotlightCard>
        </div>

        {/* Full-width balanced CTA Banner (UGC & Digital Marketing card removed cleanly) */}
        <div className="rounded-2xl border border-zinc-900 dark:border-white/15 bg-zinc-950 dark:bg-[#16161C] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
              style={{ backgroundColor: 'var(--bawaal-accent)' }}
            >
              <Zap className="h-6 w-6 fill-current" />
            </span>
            <div className="space-y-1">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug flex items-center gap-2">
                <span>Fast turnaround and loud quality work</span>
                <Sparkles className="hidden sm:inline h-5 w-5 text-white/35" />
              </h3>
              <p className="text-sm text-zinc-400">
                No slow committees. Bring the brief and we ship fast.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-zinc-950 px-7 py-3.5 text-sm font-semibold hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get Started Now</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
