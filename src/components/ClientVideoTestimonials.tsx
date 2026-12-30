import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { OptimizedImage } from './OptimizedImage';

function formatSec(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function ClientVideoTestimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });
  const items = SITE_CONFIG.clientVideoTestimonials;
  const prefersReduced = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(Math.floor(items.length / 2));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  const active = items[activeIdx];
  const hasRealVideo = Boolean(active.videoUrl && active.videoUrl.trim().length > 0);

  // Switch card & reset playback cleanly
  const selectIndex = (idx: number) => {
    setActiveIdx(idx);
    setElapsed(0);
    setIsPlaying(false);
  };

  const prev = () => selectIndex((activeIdx - 1 + items.length) % items.length);
  const next = () => selectIndex((activeIdx + 1) % items.length);

  // Simulate video playback timer for dummy videos
  useEffect(() => {
    if (!isPlaying || hasRealVideo) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setElapsed((prevSec) => {
        const nextSec = prevSec + dt;
        if (nextSec >= active.durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return nextSec;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, hasRealVideo, active.durationSec]);

  // Sync real HTML5 video element if user plugs in videoUrl in siteConfig.ts
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasRealVideo) return;
    vid.muted = isMuted;
    if (isPlaying && inView) {
      vid.play().catch(() => setIsPlaying(false));
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted, hasRealVideo, activeIdx, inView]);

  const progressPct = Math.min(100, (elapsed / active.durationSec) * 100);
  const captionIdx = Math.min(
    active.captions.length - 1,
    Math.floor((elapsed / active.durationSec) * active.captions.length)
  );

  // Compute circular signed offset from center card (-3..+3)
  const getOffset = (idx: number) => {
    let diff = idx - activeIdx;
    const half = Math.floor(items.length / 2);
    if (diff > half) diff -= items.length;
    if (diff < -half) diff += items.length;
    return diff;
  };

  return (
    <section
      ref={sectionRef}
      id="client-stories"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10 overflow-hidden bg-white dark:bg-[#0D0D11]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Header matching reference recording */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-white/10 inline-block px-3.5 py-1 rounded-full mb-4">
            Client Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Hear It From{' '}
            <span className="font-extrabold">Our Clients</span>
          </h2>
        </div>

        {/* 3D Curved Perspective Fan + Center iPhone Dynamic Island Frame */}
        <div className="relative h-[470px] sm:h-[520px] flex items-center justify-center perspective-1200">
          {items.map((item, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            if (absOffset > 3) return null;

            // Curved fan positioning
            const xSpread = offset * (absOffset === 1 ? 215 : absOffset === 2 ? 185 : 165);
            const scale = isCenter ? 1 : Math.max(0.7, 1 - absOffset * 0.11);
            const rotateY = offset * -14;
            const zIndex = 30 - absOffset * 6;
            const opacity = isCenter ? 1 : Math.max(0.38, 1 - absOffset * 0.22);

            return (
              <motion.div
                key={item.id}
                animate={{
                  x: xSpread,
                  scale,
                  rotateY: prefersReduced ? 0 : rotateY,
                  opacity,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{ zIndex, transformStyle: 'preserve-3d' }}
                onClick={() => {
                  if (!isCenter) selectIndex(idx);
                }}
                className={`absolute flex flex-col items-center ${
                  isCenter ? 'w-[258px] sm:w-[278px]' : 'w-[195px] sm:w-[215px] cursor-pointer hidden sm:flex'
                }`}
              >
                {/* Center card renders inside realistic iPhone frame with Dynamic Island */}
                <div
                  className={`relative w-full aspect-[9/16] overflow-hidden bg-zinc-950 text-white shadow-2xl ${
                    isCenter
                      ? 'rounded-[36px] border-[8px] border-zinc-900 dark:border-zinc-800 ring-1 ring-white/15'
                      : 'rounded-2xl border border-zinc-200/80 dark:border-white/10'
                  }`}
                >
                  {/* Dynamic Island notch strictly on center phone */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 h-5 w-20 rounded-full bg-black flex items-center justify-end pr-2"
                    >
                      <span className="h-2 w-2 rounded-full bg-zinc-800" />
                    </div>
                  )}

                  {/* Optional real HTML5 video if videoUrl provided in siteConfig */}
                  {isCenter && hasRealVideo ? (
                    <video
                      ref={videoRef}
                      src={inView ? active.videoUrl : undefined}
                      poster={active.image}
                      preload="none"
                      muted={isMuted}
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover"
                      onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
                      onEnded={() => setIsPlaying(false)}
                    />
                  ) : (
                    <>
                      {item.image && !imgErrors[item.id] ? (
                        <OptimizedImage
                          src={item.image}
                          alt={`${item.name} testimonial for ${item.company}`}
                          sizes="(max-width: 640px) 258px, 278px"
                          width={960}
                          height={716}
                          onError={() =>
                            setImgErrors((p) => ({ ...p, [item.id]: true }))
                          }
                          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                            isCenter && isPlaying && !prefersReduced
                              ? 'animate-reel-pan scale-105'
                              : 'scale-100'
                          }`}
                        />
                      ) : (
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient}`}
                        />
                      )}
                    </>
                  )}

                  {/* Subtle tinted gradient scrim */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-b ${
                      isCenter && isPlaying
                        ? 'from-black/50 via-black/15 to-black/85'
                        : 'from-black/45 via-black/10 to-black/82'
                    }`}
                  />

                  {/* Top co-brand bar (Bawaal × Client) */}
                  <div
                    className={`absolute left-3 right-3 z-20 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-white/90 ${
                      isCenter ? 'top-10' : 'top-3'
                    }`}
                  >
                    <span style={{ color: 'var(--bawaal-accent)' }}>Bawaal</span>
                    <span className="opacity-60">×</span>
                    <span className="bg-white text-zinc-950 px-1.5 py-0.5 rounded text-[9px] font-bold">
                      {item.coBrand}
                    </span>
                  </div>

                  {/* Speaker monogram medallion for visual clarity when paused */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 text-center">
                    {isCenter ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying((p) => !p);
                        }}
                        aria-label={isPlaying ? 'Pause testimonial video' : 'Play testimonial video'}
                        data-cursor={isPlaying ? 'Pause' : 'Play'}
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-xl backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="h-6 w-6 fill-current" />
                        ) : (
                          <Play className="h-6 w-6 fill-current ml-0.5" />
                        )}
                      </button>
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md border border-white/20">
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </span>
                    )}

                    {/* Live kinetic caption while video is playing */}
                    {isCenter && isPlaying && (
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={captionIdx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="mt-5 rounded-lg px-3 py-1.5 text-xs font-bold leading-snug text-white shadow-lg"
                          style={{ backgroundColor: item.accentColor }}
                        >
                          {item.captions[captionIdx]}
                        </motion.p>
                      </AnimatePresence>
                    )}
                  </div>

                  {/* Bottom CLIENT TESTIMONIAL overlay & scrub controls */}
                  <div className="absolute bottom-3 left-3 right-3 z-20 space-y-2 text-center">
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.22em] text-white/80 uppercase">
                        Client
                      </p>
                      <p className="font-display text-lg font-extrabold tracking-tight leading-none text-white">
                        TESTIMONIAL
                      </p>
                      <p className="mt-1.5 text-[11px] font-semibold text-white/95 truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] text-white/75 truncate">
                        {item.role}, {item.company}
                      </p>
                    </div>

                    {/* Video progress bar + controls on active center phone */}
                    {isCenter && (
                      <div
                        className="flex items-center gap-2 pt-1 px-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? 'Pause' : 'Play'}
                          className="text-white hover:text-[var(--bawaal-accent)] cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                        </button>

                        <div
                          className="h-1 flex-1 overflow-hidden rounded-full bg-white/30 cursor-pointer"
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const pct = Math.max(
                              0,
                              Math.min(1, (e.clientX - rect.left) / rect.width)
                            );
                            const nextSec = pct * active.durationSec;
                            setElapsed(nextSec);
                            if (videoRef.current && hasRealVideo) {
                              videoRef.current.currentTime = nextSec;
                            }
                          }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${progressPct}%`,
                              backgroundColor: 'var(--bawaal-accent)',
                            }}
                          />
                        </div>

                        <span className="font-mono text-[9px] text-white/85 tabular-nums">
                          {formatSec(elapsed)}/{formatSec(active.durationSec)}
                        </span>

                        <button
                          type="button"
                          onClick={() => setIsMuted((m) => !m)}
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                          className="text-white/85 hover:text-white cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="h-3.5 w-3.5" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation controls & active client summary */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous client testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 text-zinc-900 dark:text-white hover:border-[var(--bawaal-accent)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="text-center min-w-[180px]">
            <p className="text-sm font-bold text-zinc-950 dark:text-white">
              {active.name}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {active.role} · {active.company}
            </p>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next client testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 text-zinc-900 dark:text-white hover:border-[var(--bawaal-accent)] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
