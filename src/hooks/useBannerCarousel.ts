import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { heroBanners } from '../data/images';

export const BANNER_INTERVAL_MS = 6500;

/**
 * Shared state for the hero banner carousel. Auto-advances every 6.5s unless
 * paused, hovered/focused, off screen, or under reduced motion. `total` is
 * the number of banners (the homepage set by default).
 */
export function useBannerCarousel(active: boolean, total: number = heroBanners.length) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // hover or keyboard focus on the controls
  const [visited, setVisited] = useState<boolean[]>(() =>
    Array.from({ length: total }, (_, i) => i < 2),
  );
  const [manual, setManual] = useState(false);

  const show = useCallback(
    (next: number, byUser: boolean) => {
      const i = (next + total) % total;
      setIndex(i);
      if (byUser) setManual(true);
      // Mount this banner and the one after it, so the next crossfade has its image ready.
      setVisited((v) => v.map((seen, k) => seen || k === i || k === (i + 1) % total));
    },
    [total],
  );

  const autoplay = active && !paused && !held && !reduce;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => show(index + 1, false), BANNER_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index, show]);

  return { index, show, paused, setPaused, setHeld, visited, manual, autoplay, reduce };
}

export type BannerCarousel = ReturnType<typeof useBannerCarousel>;
