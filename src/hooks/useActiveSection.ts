import { useEffect, useState } from 'react';
import { useReleased } from '../lib/deferredMount';

/**
 * Returns the id of the section crossing the middle band of the viewport,
 * or null when none of `ids` is there (for example inside the hero).
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');
  // Sections mount progressively; observe again as each one arrives.
  const released = useReleased();

  useEffect(() => {
    const sectionIds = key.split('|');
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        setActive(sectionIds.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key, released]);

  return active;
}

/** True while the element with `id` is at least partly on screen. */
export function useSectionOnScreen(id: string) {
  const [onScreen, setOnScreen] = useState(false);
  const released = useReleased();
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, released]);
  return onScreen;
}
