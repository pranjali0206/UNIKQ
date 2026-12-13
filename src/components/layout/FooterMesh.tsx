import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/smoothScroll';

const COLS = 30;
const ROWS = 14;

/**
 * Wireframe of a draped fabric that undulates slowly, drawn on a 2D canvas in
 * white at 12%. Runs only while on screen; a single still frame under reduced motion.
 */
export default function FooterMesh() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    const still = prefersReducedMotion();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const point = (c: number, r: number, time: number): [number, number] => {
      const u = c / (COLS - 1);
      const t = r / (ROWS - 1);
      const spread = 0.75 + 0.55 * t;
      const x = width / 2 + (u - 0.5) * width * spread * 1.15;
      const sag = Math.sin(u * Math.PI) * 26 * (1 - t * 0.5);
      const wave =
        Math.sin(u * 6.2 + time * 0.45 + t * 3.1) * 14 +
        Math.sin(u * 12.5 - time * 0.3 + t * 5.3) * 6;
      const y = height * 0.18 + t * height * 0.78 + sag + wave * (0.5 + t * 0.6);
      return [x, y];
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const [x, y] = point(c, r, time);
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          const [x, y] = point(c, r, time);
          if (r === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    };

    const loop = (now: number) => {
      draw(now / 1000);
      if (running) frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || still) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
