import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import { OptimizedImage } from './OptimizedImage';

function MovingBinocularsIcon({ active }: { active: boolean }) {
  const prefersReduced = useReducedMotion();
  const animate = !prefersReduced && active;

  return (
    <motion.span
      aria-hidden="true"
      animate={animate ? { rotate: [-4, 4, -4] } : undefined}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      className="inline-flex items-center justify-center align-middle shrink-0"
    >
      <svg
        viewBox="0 0 68 38"
        className="h-8 w-14 sm:h-10 sm:w-18 text-zinc-950 dark:text-white"
        fill="none"
      >
        {/* Left & right binocular/telescope rings */}
        <circle
          cx="18"
          cy="19"
          r="15"
          className="fill-white dark:fill-zinc-900"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="50"
          cy="19"
          r="15"
          className="fill-white dark:fill-zinc-900"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* Center bridge */}
        <path
          d="M32 16.5C33 14.5 35 14.5 36 16.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Animated moving pupils looking across the carousel */}
        <motion.circle
          cy="19"
          r="5.5"
          fill="var(--bawaal-accent)"
          animate={
            !animate
              ? { cx: 18 }
              : { cx: [13, 23, 18, 13], cy: [19, 17, 21, 19] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cy="19"
          r="5.5"
          fill="var(--bawaal-accent)"
          animate={
            !animate
              ? { cx: 50 }
              : { cx: [45, 55, 50, 45], cy: [19, 17, 21, 19] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Inner dark iris + shine */}
        <motion.circle
          r="2.6"
          fill="#0A0A0D"
          animate={
            !animate
              ? { cx: 18, cy: 19 }
              : { cx: [13, 23, 18, 13], cy: [19, 17, 21, 19] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          r="2.6"
          fill="#0A0A0D"
          animate={
            !animate
              ? { cx: 50, cy: 19 }
              : { cx: [45, 55, 50, 45], cy: [19, 17, 21, 19] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          r="1.3"
          fill="#FFFFFF"
          animate={
            !animate
              ? { cx: 19.5, cy: 17 }
              : { cx: [14.5, 24.5, 19.5, 14.5], cy: [17, 15, 19, 17] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          r="1.3"
          fill="#FFFFFF"
          animate={
            !animate
              ? { cx: 51.5, cy: 17 }
              : { cx: [46.5, 56.5, 51.5, 46.5], cy: [17, 15, 19, 17] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </motion.span>
  );
}

export function TestimonialsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const items = [...SITE_CONFIG.testimonials, ...SITE_CONFIG.testimonials];

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10 overflow-hidden bg-zinc-50/70 dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center mb-12">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
          Client Voices
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <MovingBinocularsIcon active={inView} />
          <span>What Businesses &amp; Founders Say About Us</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          We partner with ambitious brands to create loud websites, viral reels, and campaigns that drive measurable results.
        </p>
      </div>

      {/* Smooth infinite horizontal marquee matching the reference video */}
      <div className="marquee-wrapper relative">
        <div
          className="flex w-max animate-marquee-left gap-5 px-4"
          style={{ animationPlayState: inView ? 'running' : 'paused' }}
        >
          {items.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="w-[300px] sm:w-[360px] shrink-0 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121217] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Campaign preview thumbnail on top */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                {item.image && !imgErrors[`${item.id}-${idx}`] ? (
                  <OptimizedImage
                    src={item.image}
                    alt={`${item.brand} campaign preview`}
                    sizes="(max-width: 640px) 300px, 360px"
                    width={960}
                    height={716}
                    onError={() =>
                      setImgErrors((p) => ({ ...p, [`${item.id}-${idx}`]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`h-full w-full bg-gradient-to-br ${item.accentBg} flex items-center justify-center p-4`}
                  >
                    <span className="font-display text-2xl font-extrabold text-white">
                      {item.previewTitle}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] text-white/80">{item.previewTag}</p>
                  <p className="font-display text-base font-bold leading-tight">
                    {item.previewTitle}
                  </p>
                </div>
              </div>

              {/* Quote + 2-way chat reply bubble */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium leading-snug text-zinc-950 dark:text-white">
                    “{item.quote}”
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.author} · {item.brand}
                  </p>
                </div>

                {/* Agency reply bubble */}
                <div className="self-end max-w-[88%] rounded-xl rounded-br-sm bg-zinc-100 dark:bg-white/10 px-3.5 py-2.5 text-right">
                  <p className="text-xs font-medium text-zinc-800 dark:text-zinc-100">
                    {item.reply}
                  </p>
                  <p
                    className="mt-1 text-[10px] font-semibold"
                    style={{ color: 'var(--bawaal-accent)' }}
                  >
                    {SITE_CONFIG.brand.shortName}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
