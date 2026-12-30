import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, RotateCcw } from 'lucide-react';
import { IntroLoader } from './components/IntroLoader';
import { CustomCursor } from './components/CustomCursor';
import { BawaalBurst, type StampItem } from './components/BawaalBurst';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';

// Lazy-load below-the-fold sections for smaller initial bundle
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const TestimonialsMarquee = lazy(() =>
  import('./components/TestimonialsMarquee').then((m) => ({
    default: m.TestimonialsMarquee,
  }))
);
const ServicesBento = lazy(() =>
  import('./components/ServicesBento').then((m) => ({ default: m.ServicesBento }))
);
const WebsitesShowcase = lazy(() =>
  import('./components/WebsitesShowcase').then((m) => ({
    default: m.WebsitesShowcase,
  }))
);
const RecentEditsSection = lazy(() =>
  import('./components/RecentEditsSection').then((m) => ({
    default: m.RecentEditsSection,
  }))
);
const ClientVideoTestimonials = lazy(() =>
  import('./components/ClientVideoTestimonials').then((m) => ({
    default: m.ClientVideoTestimonials,
  }))
);
const RecentDesignsSection = lazy(() =>
  import('./components/RecentDesignsSection').then((m) => ({
    default: m.RecentDesignsSection,
  }))
);
const StorySection = lazy(() =>
  import('./components/StorySection').then((m) => ({ default: m.StorySection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const PALETTES = ['vermilion', 'marigold', 'cobalt', 'crimson'] as const;
type PaletteMode = (typeof PALETTES)[number];

const STAMP_PHRASES = [
  { text: 'बवाल!', color: '#FF4D1A' },
  { text: 'LOUD!', color: '#D97706' },
  { text: 'SHIP IT', color: '#2563EB' },
  { text: 'CHAOS', color: '#E11D48' },
  { text: 'VIRAL', color: '#111114' },
  { text: 'NO BORING ADS', color: '#FF4D1A' },
];

export default function App() {
  // Day mode is default, choice is remembered in localStorage
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('bawaal-theme');
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });

  const [paletteIdx, setPaletteIdx] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [burstOrigin, setBurstOrigin] = useState<{ x: number; y: number } | null>(
    null
  );
  const [shaking, setShaking] = useState(false);
  const [bawaalCount, setBawaalCount] = useState(0);
  const [stamps, setStamps] = useState<StampItem[]>([]);

  const currentPalette: PaletteMode = PALETTES[paletteIdx];

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('bawaal-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    if (currentPalette === 'vermilion') {
      root.removeAttribute('data-palette');
    } else {
      root.setAttribute('data-palette', currentPalette);
    }
  }, [currentPalette]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const playBurstSound = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.11, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } catch {
      // ignore if audio unavailable
    }
  }, []);

  const handleCreateBawaal = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setBurstOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
      setBurstKey((k) => k + 1);
      setBawaalCount((c) => c + 1);
      setPaletteIdx((i) => (i + 1) % PALETTES.length);
      playBurstSound();

      setShaking(true);
      window.setTimeout(() => setShaking(false), 480);

      const now = Date.now();
      const newStamps: StampItem[] = [0, 1, 2].map((offset) => {
        const phrase =
          STAMP_PHRASES[(now + offset * 3) % STAMP_PHRASES.length];
        return {
          id: now + offset,
          text: phrase.text,
          color: phrase.color,
          x: 16 + Math.random() * 68,
          y: 22 + Math.random() * 54,
          rotate: (Math.random() - 0.5) * 24,
        };
      });
      setStamps((prev) => [...prev.slice(-6), ...newStamps]);

      const ids = new Set(newStamps.map((s) => s.id));
      window.setTimeout(() => {
        setStamps((prev) => prev.filter((s) => !ids.has(s.id)));
      }, 5500);
    },
    [playBurstSound]
  );

  const handleDismissStamp = useCallback((id: number) => {
    setStamps((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const handleResetCalm = useCallback(() => {
    setPaletteIdx(0);
    setStamps([]);
    setBawaalCount(0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-[var(--canvas-bg)] text-[var(--ink-primary)] transition-colors duration-300 ${
          shaking ? 'is-bawaal-shaking' : ''
        }`}
      >
        {!loaderDone && <IntroLoader onComplete={() => setLoaderDone(true)} />}

        <CustomCursor />

        <BawaalBurst
          burstKey={burstKey}
          origin={burstOrigin}
          stamps={stamps}
          onDismissStamp={handleDismissStamp}
        />

        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onCreateBawaal={handleCreateBawaal}
        />

        <main>
          <HeroSection
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onCreateBawaal={handleCreateBawaal}
            bawaalCount={bawaalCount}
          />
          {/* Keep anchor divs mounted immediately so menu links always scroll accurately */}
          <Suspense fallback={<div id="process" className="min-h-[420px]" />}>
            <ProcessSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[420px]" />}>
            <TestimonialsMarquee />
          </Suspense>
          <Suspense fallback={<div id="services" className="min-h-[420px]" />}>
            <ServicesBento />
          </Suspense>
          <Suspense fallback={<div id="websites" className="min-h-[420px]" />}>
            <WebsitesShowcase />
          </Suspense>
          <Suspense fallback={<div id="edits" className="min-h-[420px]" />}>
            <RecentEditsSection />
          </Suspense>
          <Suspense fallback={<div id="client-stories" className="min-h-[420px]" />}>
            <ClientVideoTestimonials />
          </Suspense>
          <Suspense fallback={<div id="designs" className="min-h-[420px]" />}>
            <RecentDesignsSection />
          </Suspense>
          <Suspense fallback={<div id="story" className="min-h-[320px]" />}>
            <StorySection />
          </Suspense>
          <Suspense fallback={<div id="contact" className="min-h-[420px]" />}>
            <ContactSection />
          </Suspense>
        </main>

        <Suspense fallback={<div className="min-h-[240px] bg-[#0B0B0D]" />}>
          <Footer />
        </Suspense>

        {/* Floating Quick-Chat button matching the reference video */}
        <a
          href="#contact"
          aria-label="Jump to quick project brief"
          data-cursor="Chat"
          className="fixed bottom-5 right-5 z-[72] flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 active:scale-95"
        >
          <MessageCircle className="h-6 w-6 fill-current" />
        </a>

        {/* Accent palette reset pill shown after Create Bawaal burst */}
        <AnimatePresence>
          {(paletteIdx !== 0 || stamps.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.24 }}
              className="fixed bottom-5 left-5 z-[75] flex items-center gap-3 rounded-full border border-zinc-300 dark:border-white/20 bg-white/95 dark:bg-[#141418]/95 backdrop-blur-md px-4 py-2.5 shadow-xl"
            >
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                Accent: <strong className="capitalize">{currentPalette}</strong>
              </span>
              <button
                type="button"
                onClick={handleResetCalm}
                className="inline-flex items-center gap-1 text-xs font-semibold hover:opacity-80 whitespace-nowrap cursor-pointer"
                style={{ color: 'var(--bawaal-accent)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
