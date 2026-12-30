import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      setEnabled(media.matches);
      document.body.classList.toggle('has-custom-cursor', media.matches);
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const labeled = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"]'
      );

      setCursorLabel(labeled?.dataset.cursor ?? '');
      setIsHoveringInteractive(Boolean(interactive || labeled));
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, isVisible, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <>
      {/* Outer spring ring / contextual label pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.86 : 1,
          width: hasLabel ? 76 : isHoveringInteractive ? 46 : 30,
          height: hasLabel ? 76 : isHoveringInteractive ? 46 : 30,
          backgroundColor: hasLabel
            ? 'var(--bawaal-accent)'
            : isHoveringInteractive
              ? 'var(--bawaal-accent-soft)'
              : 'transparent',
          borderColor: hasLabel
            ? 'var(--bawaal-accent)'
            : isHoveringInteractive
              ? 'var(--bawaal-accent)'
              : 'currentColor',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full border text-neutral-900/60 dark:text-white/60 mix-blend-normal"
      >
        {hasLabel && (
          <span className="text-[11px] font-semibold tracking-wide text-white whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Center precision dot */}
      {!hasLabel && (
        <motion.div
          aria-hidden="true"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
            backgroundColor: 'var(--bawaal-accent)',
          }}
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: isPressed ? 1.6 : isHoveringInteractive ? 0.4 : 1,
          }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none fixed left-0 top-0 z-[96] h-2 w-2 rounded-full"
        />
      )}
    </>
  );
}
