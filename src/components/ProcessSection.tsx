import { useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import { TiltSpotlightCard } from './TiltSpotlightCard';
import { OptimizedImage } from './OptimizedImage';

export function ProcessSection() {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="process"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            This is how you grow your brand with us
          </p>
        </div>

        {/* Reference-matched 3-column numbered process cards with photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.processSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <TiltSpotlightCard
                maxTilt={4}
                className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <span
                    className="inline-block font-mono text-sm font-bold tabular-nums"
                    style={{ color: 'var(--bawaal-accent)' }}
                  >
                    {step.number}
                  </span>

                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                </div>

                {/* Bottom rounded 4:3 visual */}
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] w-full bg-zinc-900">
                  {imgErrors[step.number] ? (
                    <div
                      className="h-full w-full flex items-center justify-center"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 30%, var(--bawaal-accent), #111115 70%)',
                      }}
                    >
                      <span className="font-mono text-4xl font-bold text-white/90">
                        {step.number}
                      </span>
                    </div>
                  ) : (
                    <OptimizedImage
                      src={step.image}
                      alt={step.imageAlt}
                      sizes="(max-width: 768px) 92vw, 32vw"
                      width={960}
                      height={536}
                      onError={() =>
                        setImgErrors((p) => ({ ...p, [step.number]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  )}
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
