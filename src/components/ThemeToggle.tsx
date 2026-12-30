import { motion } from 'framer-motion';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function ThemeToggle({ isDark, onToggle, compact = false }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
      title={isDark ? 'Switch to day mode' : 'Switch to night mode'}
      className={`group relative inline-flex items-center gap-2.5 rounded-full border border-zinc-300 dark:border-white/15 bg-white/90 dark:bg-[#141418]/90 backdrop-blur-md transition-colors hover:border-[var(--bawaal-accent)] whitespace-nowrap shrink-0 cursor-pointer ${
        compact ? 'p-1.5 pr-3' : 'p-1.5 pr-4'
      }`}
    >
      {/* Animated Sun / Moon Eclipse Orb */}
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full overflow-hidden bg-amber-100 dark:bg-zinc-900">
        {/* Solar rays ring */}
        <motion.svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          animate={{ rotate: isDark ? -40 : 90, scale: isDark ? 0.92 : 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Main celestial disc */}
          <motion.circle
            cx="12"
            cy="12"
            animate={{
              r: isDark ? 7.5 : 5,
              fill: isDark ? '#F7F6F2' : '#E03E10',
            }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Eclipse shadow mask creating crescent moon in night mode */}
          <motion.circle
            animate={{
              cx: isDark ? 16 : 26,
              cy: isDark ? 8 : 2,
              r: isDark ? 6.5 : 0,
            }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            fill={isDark ? '#18181B' : 'transparent'}
          />
          {/* Sun rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 12 + Math.cos(rad) * 7.8;
            const y1 = 12 + Math.sin(rad) * 7.8;
            const x2 = 12 + Math.cos(rad) * 10.2;
            const y2 = 12 + Math.sin(rad) * 10.2;
            return (
              <motion.line
                key={angle}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#E03E10"
                strokeWidth="1.8"
                strokeLinecap="round"
                animate={{
                  opacity: isDark ? 0 : 1,
                  scale: isDark ? 0.3 : 1,
                }}
                transition={{ duration: 0.28 }}
              />
            );
          })}
        </motion.svg>
      </span>

      <span className="text-xs font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        {isDark ? 'Night' : 'Day'}
      </span>
    </button>
  );
}
