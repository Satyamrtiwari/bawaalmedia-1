import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG, type StoryMetric } from '../config/siteConfig';

function AnimatedStoryMetric({ metric }: { metric: StoryMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? metric.value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setVal(metric.value);
      return;
    }

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - pct, 3);
      setVal(metric.value * eased);
      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVal(metric.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, metric.value, prefersReduced]);

  const formatted = metric.decimals
    ? val.toFixed(metric.decimals)
    : Math.round(val).toString();

  return (
    <div ref={ref} className="space-y-2">
      <div
        className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums"
        style={{ color: 'var(--bawaal-accent)' }}
      >
        {formatted}
        {metric.suffix}
      </div>
      <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
        {metric.label}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {metric.detail}
      </p>
    </div>
  );
}

export function StorySection() {
  return (
    <section
      id="story"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-14">
        {/* Centered highlighted story statement matching reference video */}
        <div className="text-center space-y-5">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {SITE_CONFIG.brand.storyTag}
          </p>
          <p className="font-display text-2xl sm:text-4xl font-semibold leading-[1.28] tracking-tight text-zinc-950 dark:text-white">
            We’re a{' '}
            <span
              className="italic font-normal"
              style={{
                fontFamily: 'var(--font-serif)',
                color: 'var(--bawaal-accent)',
              }}
            >
              digital chaos
            </span>{' '}
            agency helping creators and brands transform ideas into{' '}
            <span style={{ color: 'var(--bawaal-accent)' }}>
              Websites, Films, Reels, Designs and Marketing
            </span>{' '}
            — fast, engaging and tailored to trends that perform.
          </p>
        </div>

        {/* 3-column metrics strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-zinc-200 dark:border-white/10">
          {SITE_CONFIG.storyMetrics.map((m) => (
            <AnimatedStoryMetric key={m.id} metric={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
