import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { OptimizedImage } from './OptimizedImage';

export function RecentDesignsSection() {
  const posts = SITE_CONFIG.designPosts;
  const [centerIdx, setCenterIdx] = useState(1);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const prev = () => setCenterIdx((i) => (i - 1 + posts.length) % posts.length);
  const next = () => setCenterIdx((i) => (i + 1) % posts.length);

  const leftIdx = (centerIdx - 1 + posts.length) % posts.length;
  const rightIdx = (centerIdx + 1) % posts.length;

  const visibleOrder = [
    { post: posts[leftIdx], slot: 'left' as const },
    { post: posts[centerIdx], slot: 'center' as const },
    { post: posts[rightIdx], slot: 'right' as const },
  ];

  const toggleLike = (id: string) =>
    setLikedIds((p) => ({ ...p, [id]: !p[id] }));
  const toggleSave = (id: string) =>
    setSavedIds((p) => ({ ...p, [id]: !p[id] }));

  return (
    <section
      id="designs"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            Our Designs
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Recent Designs For Our Clients
          </h2>
        </div>

        {/* Reference-matched 3-post social carousel with central phone card */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-6">
          {/* Left arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous design post"
            className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            style={{ backgroundColor: 'var(--bawaal-accent)' }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* 3-card stage */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center w-full max-w-5xl">
            {visibleOrder.map(({ post, slot }) => {
              const isCenter = slot === 'center';
              const isLiked = Boolean(likedIds[post.id]);
              const isSaved = Boolean(savedIds[post.id]);
              const likeCount = post.likes + (isLiked ? 1 : 0);

              return (
                <motion.div
                  key={`${slot}-${post.id}`}
                  layout
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={() => {
                    if (slot === 'left') prev();
                    if (slot === 'right') next();
                  }}
                  className={`${
                    isCenter
                      ? 'md:scale-105 z-10 shadow-2xl border-2 border-zinc-900 dark:border-white/30'
                      : 'hidden md:block opacity-75 hover:opacity-100 scale-95 border border-zinc-200 dark:border-white/10 cursor-pointer'
                  } rounded-3xl overflow-hidden bg-zinc-950 text-white transition-opacity`}
                >
                  {/* Social chrome header */}
                  <div className="flex items-center justify-between px-4 py-3 bg-[#111115] border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-white"
                        style={{ backgroundColor: post.accentHex }}
                      >
                        {post.brand.charAt(0)}
                      </span>
                      <div className="leading-tight">
                        <p className="text-xs font-bold text-white">{post.brand}</p>
                        <p className="text-[10px] text-zinc-400">{post.handle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {SITE_CONFIG.brand.shortName}
                    </span>
                  </div>

                  {/* Bold designed social artwork */}
                  <div
                    className={`relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br ${post.bgClass} p-5 flex flex-col justify-between`}
                  >
                    {post.image && (
                      <OptimizedImage
                        src={post.image}
                        alt={post.title}
                        sizes="(max-width: 768px) 88vw, 320px"
                        width={960}
                        height={716}
                        className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/45" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full text-white"
                        style={{ backgroundColor: post.accentHex }}
                      >
                        {post.title}
                      </span>
                      {post.promoCode && (
                        <span className="font-mono text-[10px] text-white/90">
                          {post.promoCode}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 space-y-3">
                      {post.quote && (
                        <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                          {post.quote}
                        </p>
                      )}
                      {post.bullets && (
                        <ul className="space-y-1 text-sm font-semibold text-white">
                          {post.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: post.accentHex }}
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {!post.quote && !post.bullets && (
                        <p className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                          {post.captionLine}
                        </p>
                      )}
                      <p className="text-xs text-white/80">{post.handle}</p>
                    </div>
                  </div>

                  {/* Interactive social action bar */}
                  <div className="px-4 py-3 bg-[#111115] border-t border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(post.id);
                          }}
                          aria-label={isLiked ? 'Unlike design' : 'Like design'}
                          className="flex items-center gap-1.5 text-xs text-white/90 hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              isLiked ? 'fill-red-500 text-red-500' : ''
                            }`}
                          />
                          <span className="font-mono tabular-nums">
                            {likeCount.toLocaleString()}
                          </span>
                        </button>
                        <MessageCircle className="h-4 w-4 text-white/75" />
                        <Send className="h-4 w-4 text-white/75" />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(post.id);
                        }}
                        aria-label={isSaved ? 'Unsave design' : 'Save design'}
                        className="cursor-pointer text-white/85"
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            isSaved ? 'fill-white text-white' : ''
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-[11px] font-medium text-zinc-400 truncate">
                      {post.captionLine}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right arrow */}
          <button
            type="button"
            onClick={next}
            aria-label="Next design post"
            className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            style={{ backgroundColor: 'var(--bawaal-accent)' }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {posts.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCenterIdx(idx)}
              aria-label={`View design ${idx + 1}: ${p.title}`}
              className="h-2 rounded-full transition-all cursor-pointer"
              style={{
                width: idx === centerIdx ? '24px' : '8px',
                backgroundColor:
                  idx === centerIdx ? 'var(--bawaal-accent)' : 'rgba(128,128,128,0.4)',
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={posts[centerIdx].id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400"
          >
            Showing <strong className="text-zinc-900 dark:text-white">{posts[centerIdx].brand}</strong> — {posts[centerIdx].title}
          </motion.p>
        </AnimatePresence>

        <div className="mt-8 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 dark:border-white/20 bg-white dark:bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white hover:border-[var(--bawaal-accent)] transition-colors whitespace-nowrap"
          >
            View Our Works
          </a>
        </div>
      </div>
    </section>
  );
}
