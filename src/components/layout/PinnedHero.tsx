import { useEffect, useRef } from 'react';
import type { FocusEvent, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Props = {
  hero: ReactNode;
  /** The section that slides up over the hero. */
  children: ReactNode;
  /** Decoration on the top edge of the sliding section. */
  edge?: ReactNode;
  className?: string;
};

/**
 * The hero holds still while the next section slides up over it. A hero taller
 * than the screen (phones) first scrolls to its end, then holds, so none of it
 * is skipped. Under reduced motion both scroll normally.
 */
export default function PinnedHero({ hero, children, edge, className }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      el.style.setProperty('--hero-h', `${el.offsetHeight}px`);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Tabbing back into the hero while it is covered: bring it back into view.
  // The browser does not, because a held element already counts as on screen.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const next = nextRef.current;
    if (!next || !e.target.matches('a:focus-visible, button:focus-visible')) return;
    if (e.target.getBoundingClientRect().bottom > next.getBoundingClientRect().top) {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <div className="relative">
      <div
        ref={heroRef}
        onFocus={onFocus}
        className="relative motion-safe:sticky motion-safe:top-[min(0px,calc(100svh-var(--hero-h,0px)))]"
      >
        {hero}
      </div>
      <div ref={nextRef} className={cn('relative z-10', className)}>
        {edge}
        {children}
      </div>
    </div>
  );
}
