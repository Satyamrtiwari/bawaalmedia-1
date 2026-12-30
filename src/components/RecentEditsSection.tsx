import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Play, Pause, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG, type VerticalEditReel } from '../config/siteConfig';
import { OptimizedImage } from './OptimizedImage';

function VerticalReelCard({
  reel,
  index,
  active,
  onOpen,
}: {
  reel: VerticalEditReel;
  index: number;
  active: boolean;
  onOpen: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [captionIdx, setCaptionIdx] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    if (prefersReduced || !active) return;
    const timer = window.setInterval(
      () => setCaptionIdx((i) => (i + 1) % reel.captions.length),
      1550 + index * 220
    );
    return () => window.clearInterval(timer);
  }, [reel.captions.length, index, prefersReduced, active]);

  const activeCaption = reel.captions[captionIdx];

  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="Watch"
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-950 text-left cursor-pointer"
      aria-label={`Watch ${reel.title} reel`}
    >
      {/* Animated background video simulation */}
      {reel.variant === 'kinetic-card' ? (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${reel.bgGradient} flex flex-col items-center justify-center p-5 text-center`}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-700 uppercase mb-3">
            {reel.client}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={activeCaption}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
            >
              {activeCaption}
            </motion.span>
          </AnimatePresence>
        </div>
      ) : (
        <>
          {reel.image && !imgErr ? (
            <OptimizedImage
              src={reel.image}
              alt={reel.title}
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
              width={960}
              height={716}
              onError={() => setImgErr(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                !prefersReduced ? 'animate-reel-pan' : ''
              }`}
              style={{
                animationDelay: `${index * -1.8}s`,
                animationPlayState: active ? 'running' : 'paused',
              }}
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${reel.bgGradient}`} />
          )}

          {/* Measured contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45"
          />

          {/* Popping kinetic captions like real viral reels */}
          <div className="absolute inset-0 flex items-center justify-center p-4 text-center pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeCaption}
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -8 }}
                transition={{ duration: 0.25 }}
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] px-2.5 py-1 rounded-md"
                style={{
                  backgroundColor:
                    captionIdx % 2 === 0 ? reel.accentColor : 'rgba(0,0,0,0.55)',
                }}
              >
                {activeCaption}
              </motion.span>
            </AnimatePresence>
          </div>
        </>
      )}

      {/* Top reel time & view count */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono tabular-nums z-10">
        <span
          className={`px-2 py-0.5 rounded-full backdrop-blur-md ${
            reel.variant === 'kinetic-card'
              ? 'bg-zinc-900/10 text-zinc-900'
              : 'bg-black/45 text-white'
          }`}
        >
          {reel.duration}
        </span>
        <span
          className={`px-2 py-0.5 rounded-full backdrop-blur-md ${
            reel.variant === 'kinetic-card'
              ? 'bg-zinc-900/10 text-zinc-900'
              : 'bg-black/45 text-white'
          }`}
        >
          {reel.views}
        </span>
      </div>

      {/* Hover center play button */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-zinc-950 shadow-xl">
          <Play className="h-5 w-5 fill-current ml-0.5" />
        </span>
      </div>

      {/* Bottom client & title */}
      <div
        className={`absolute bottom-3 left-3 right-3 z-10 ${
          reel.variant === 'kinetic-card' ? 'text-zinc-900' : 'text-white'
        }`}
      >
        <p className="text-[11px] opacity-80 truncate">{reel.client}</p>
        <p className="font-display text-sm font-bold leading-tight truncate">
          {reel.title}
        </p>
        {/* Running mini progress bar */}
        <div
          className={`mt-2 h-[2px] w-full overflow-hidden rounded-full ${
            reel.variant === 'kinetic-card' ? 'bg-zinc-900/15' : 'bg-white/25'
          }`}
        >
          <motion.div
            key={captionIdx}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: (1550 + index * 220) / 1000, ease: 'linear' }}
            className="h-full"
            style={{ backgroundColor: reel.accentColor }}
          />
        </div>
      </div>
    </button>
  );
}

export function RecentEditsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [modalCaptionIdx, setModalCaptionIdx] = useState(0);

  const selectedReel =
    selectedIdx !== null ? SITE_CONFIG.verticalEdits[selectedIdx] : null;

  useEffect(() => {
    if (!selectedReel || !playing) return;
    const t = window.setInterval(
      () => setModalCaptionIdx((i) => (i + 1) % selectedReel.captions.length),
      1300
    );
    return () => window.clearInterval(t);
  }, [selectedReel, playing]);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((i) =>
          i === null ? null : (i + 1) % SITE_CONFIG.verticalEdits.length
        );
        setModalCaptionIdx(0);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) =>
          i === null
            ? null
            : (i - 1 + SITE_CONFIG.verticalEdits.length) %
              SITE_CONFIG.verticalEdits.length
        );
        setModalCaptionIdx(0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx]);

  return (
    <section
      ref={sectionRef}
      id="edits"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            Our Edits
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Recent Edits For Our Clients
          </h2>
        </div>

        {/* 5-column vertical 9:16 video reel strip matching reference video */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {SITE_CONFIG.verticalEdits.map((reel, idx) => (
            <VerticalReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              active={inView && selectedIdx === null}
              onOpen={() => {
                setSelectedIdx(idx);
                setModalCaptionIdx(0);
                setPlaying(true);
              }}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 dark:border-white/20 bg-white dark:bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white hover:border-[var(--bawaal-accent)] transition-colors whitespace-nowrap"
          >
            View Our Works
          </a>
        </div>
      </div>

      {/* Fullscreen Vertical Reel Lightbox Player */}
      <AnimatePresence>
        {selectedReel && selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedReel.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close reel"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx(
                  (selectedIdx - 1 + SITE_CONFIG.verticalEdits.length) %
                    SITE_CONFIG.verticalEdits.length
                );
                setModalCaptionIdx(0);
              }}
              aria-label="Previous reel"
              className="hidden sm:flex mr-6 h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedReel.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/20 bg-zinc-950 shadow-2xl"
            >
              {selectedReel.image ? (
                <OptimizedImage
                  src={selectedReel.image}
                  alt={selectedReel.title}
                  sizes="360px"
                  width={960}
                  height={716}
                  loading="eager"
                  className={`absolute inset-0 h-full w-full object-cover ${
                    playing ? 'animate-reel-pan' : ''
                  }`}
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${selectedReel.bgGradient}`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />

              <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={selectedReel.captions[modalCaptionIdx]}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.08 }}
                    transition={{ duration: 0.24 }}
                    className={`font-display text-4xl font-extrabold tracking-tight px-3 py-1.5 rounded-lg ${
                      selectedReel.variant === 'kinetic-card'
                        ? 'text-zinc-950 bg-white/80'
                        : 'text-white'
                    }`}
                    style={
                      selectedReel.variant !== 'kinetic-card'
                        ? { backgroundColor: selectedReel.accentColor }
                        : undefined
                    }
                  >
                    {selectedReel.captions[modalCaptionIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white z-10">
                <div>
                  <p className="text-xs text-white/75">
                    {selectedReel.client} · {selectedReel.views}
                  </p>
                  <p className="font-display text-lg font-bold">
                    {selectedReel.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause reel' : 'Play reel'}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black cursor-pointer shrink-0"
                >
                  {playing ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  )}
                </button>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx(
                  (selectedIdx + 1) % SITE_CONFIG.verticalEdits.length
                );
                setModalCaptionIdx(0);
              }}
              aria-label="Next reel"
              className="hidden sm:flex ml-6 h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
