import { type ReactNode, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface TiltSpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
  maxTilt?: number;
}

export function TiltSpotlightCard({
  children,
  className = '',
  onClick,
  cursorLabel,
  maxTilt = 6,
}: TiltSpotlightCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={ref}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        data-cursor={cursorLabel}
        className={`relative h-full overflow-hidden transition-shadow duration-200 ${className}`}
      >
        {/* Dynamic radial spotlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: spot.active && !prefersReduced ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, var(--bawaal-accent-glow), transparent 62%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}
