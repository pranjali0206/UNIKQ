import { useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { useState } from 'react';

/** Page scroll progress 0..1, smoothed. Drive transforms with it, not layout. */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
}

/** True once the page has scrolled past `px`. */
export function useScrolledPast(px: number) {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(() => typeof window !== 'undefined' && window.scrollY > px);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > px;
    setPast((prev) => (prev === next ? prev : next));
  });
  return past;
}
