import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export interface StampItem {
  id: number;
  text: string;
  x: number;
  y: number;
  rotate: number;
  color: string;
}

interface BawaalBurstProps {
  burstKey: number;
  origin: { x: number; y: number } | null;
  stamps: StampItem[];
  onDismissStamp: (id: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  life: number;
  maxLife: number;
  shape: 'rect' | 'triangle' | 'circle' | 'bar';
}

const COLORS = ['#FF4D1A', '#FFB800', '#FFFFFF', '#FF3864', '#4F7CFF', '#111114'];

export function BawaalBurst({
  burstKey,
  origin,
  stamps,
  onDismissStamp,
}: BawaalBurstProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!burstKey || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const cx = origin?.x ?? window.innerWidth / 2;
    const cy = origin?.y ?? window.innerHeight / 2;

    const shapes: Particle['shape'][] = ['rect', 'triangle', 'circle', 'bar'];

    for (let i = 0; i < 95; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 5 + Math.random() * 14;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4 - Math.random() * 4,
        size: 6 + Math.random() * 10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: 65 + Math.random() * 45,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);

      for (const p of particlesRef.current) {
        p.life += 1;
        p.vy += 0.36; // gravity
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else if (p.shape === 'bar') {
          ctx.fillRect(-p.size, -p.size * 0.2, p.size * 2, p.size * 0.4);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.6);
          ctx.lineTo(p.size * 0.6, p.size * 0.5);
          ctx.lineTo(-p.size * 0.6, p.size * 0.5);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, [burstKey, origin, prefersReduced]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80]"
      />

      {/* Interactive draggable hype stamps */}
      <div className="pointer-events-none fixed inset-0 z-[79] overflow-hidden">
        <AnimatePresence>
          {stamps.map((stamp) => (
            <motion.button
              key={stamp.id}
              type="button"
              drag={!prefersReduced}
              dragMomentum={false}
              onClick={() => onDismissStamp(stamp.id)}
              initial={{ scale: 0, opacity: 0, rotate: stamp.rotate - 24 }}
              animate={{ scale: 1, opacity: 1, rotate: stamp.rotate }}
              exit={{ scale: 0.4, opacity: 0, y: -24 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              style={{
                left: `${stamp.x}%`,
                top: `${stamp.y}%`,
                backgroundColor: stamp.color,
              }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-lg font-extrabold text-white text-sm sm:text-lg shadow-xl border border-black/15 cursor-grab active:cursor-grabbing whitespace-nowrap select-none"
              title="Drag or click to pop"
            >
              {stamp.text}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
