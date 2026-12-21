import { useInView } from 'framer-motion';
import { useLayoutEffect, useRef } from 'react';

export type TextSegment = { text: string; className?: string };

type Props = {
  segments: TextSegment[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  /** Start the reveal. When omitted, it starts once the heading scrolls into view. */
  play?: boolean;
  delayMs?: number;
  className?: string;
  id?: string;
};

/**
 * Heading whose words rise from behind line masks, grouped by rendered line.
 * Lines are measured after fonts load, so wrapping at any width animates line
 * by line. The text stays real, selectable and readable by screen readers.
 * Under reduced motion the CSS shows the words in place.
 */
export default function SplitText({
  segments,
  as = 'h2',
  play,
  delayMs = 0,
  className,
  id,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const go = play ?? inView;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !go) return;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      const words = Array.from(el.querySelectorAll<HTMLElement>('.split-word'));
      let line = -1;
      let lastTop = Number.NEGATIVE_INFINITY;
      for (const w of words) {
        if (w.offsetTop > lastTop + 2) {
          line += 1;
          lastTop = w.offsetTop;
        }
        w.style.setProperty('--line', String(line));
      }
      el.style.setProperty('--split-delay', `${delayMs}ms`);
      el.classList.add('split-ready');
    };

    if (!document.fonts || document.fonts.status === 'loaded') run();
    else void document.fonts.ready.then(run);
    return () => {
      cancelled = true;
    };
  }, [go, delayMs]);

  const Tag = as;
  return (
    <Tag ref={ref} id={id} className={className}>
      {segments.map((seg, si) => (
        <span key={si} className={seg.className}>
          {seg.text
            .split(/(\s+)/)
            .filter((t) => t.length > 0)
            .map((token, ti) =>
              /^\s+$/.test(token) ? (
                ' '
              ) : (
                <span key={ti} className="split-word">
                  <span>{token}</span>
                </span>
              ),
            )}
        </span>
      ))}
    </Tag>
  );
}
