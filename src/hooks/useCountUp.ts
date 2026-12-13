import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Eased progress 0..1 that runs once when `active` turns true.
 * Under reduced motion it is always 1.
 */
export function useCountUp(active: boolean, duration = 1400) {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active || reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduce, duration]);

  return reduce ? 1 : progress;
}
