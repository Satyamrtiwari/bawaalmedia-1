import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Link2, X } from 'lucide-react';
import { SITE_CONFIG, type WebsiteShowcaseItem } from '../config/siteConfig';
import { TiltSpotlightCard } from './TiltSpotlightCard';
import { OptimizedImage } from './OptimizedImage';

export function WebsitesShowcase() {
  const [selected, setSelected] = useState<WebsiteShowcaseItem | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="websites"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            Our Websites
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Recently Made Websites For Our Clients
          </h2>
        </div>

        {/* 2x2 Showcase Grid matching reference video */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SITE_CONFIG.websiteProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltSpotlightCard
                onClick={() => setSelected(project)}
                cursorLabel="Open"
                maxTilt={4}
                className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-3.5 sm:p-4 cursor-pointer flex flex-col gap-4"
              >
                {/* Styled browser mockup window */}
                <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-950">
                  {/* Browser top bar */}
                  <div className="flex items-center justify-between gap-3 bg-zinc-100 dark:bg-[#18181F] px-3 py-2 border-b border-zinc-200 dark:border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                      {project.urlLabel}
                    </span>
                    <span className="w-8" />
                  </div>

                  {/* Website visual frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {imgErrors[project.id] ? (
                      <div className="h-full w-full bg-gradient-to-br from-[#FF4D1A] to-[#08080A] flex items-center justify-center p-6">
                        <span className="font-display text-3xl font-bold text-white">
                          {project.browserHeadline}
                        </span>
                      </div>
                    ) : (
                      <OptimizedImage
                        src={project.image}
                        alt={project.title}
                        sizes="(max-width: 768px) 92vw, 48vw"
                        width={960}
                        height={716}
                        onError={() =>
                          setImgErrors((p) => ({ ...p, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <p className="font-display text-xl sm:text-2xl font-bold leading-tight">
                        {project.browserHeadline}
                      </p>
                      <p className="text-xs text-white/80 mt-1">
                        {project.browserSub}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer caption + circular link icon matching video */}
                <div className="flex items-center justify-between gap-4 px-1 pb-1">
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-white truncate group-hover:text-[var(--bawaal-accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {project.subtitle} · {project.year}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[var(--bawaal-accent)] dark:group-hover:bg-[var(--bawaal-accent)] dark:group-hover:text-white">
                    <Link2 className="h-4 w-4" />
                  </span>
                </div>
              </TiltSpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111115] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-white/10">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {selected.urlLabel} · {selected.category} · {selected.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 text-zinc-900 dark:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <OptimizedImage
                    src={selected.image}
                    alt={selected.title}
                    sizes="(max-width: 768px) 92vw, 768px"
                    width={960}
                    height={716}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold">
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-3 gap-4 border-b border-zinc-200 dark:border-white/10 pb-5">
                    {selected.metrics.map((m) => (
                      <div key={m.label}>
                        <div
                          className="font-mono text-xl sm:text-2xl font-bold tabular-nums"
                          style={{ color: 'var(--bawaal-accent)' }}
                        >
                          {m.value}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-1.5">
                        The Challenge
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {selected.challenge}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-1.5">
                        What We Built
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {selected.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 dark:border-white/10 pt-5">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {selected.deliverables.join(' · ')}
                    </p>
                    <a
                      href="#contact"
                      onClick={() => setSelected(null)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: 'var(--bawaal-accent)' }}
                    >
                      <span>Build something like this</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
