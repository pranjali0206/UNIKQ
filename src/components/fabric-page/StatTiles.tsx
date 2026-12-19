import { useInView } from 'framer-motion';
import { useRef } from 'react';
import type { Stat } from '../../data/fabric';
import { useCountUp } from '../../hooks/useCountUp';
import { cn } from '../../lib/cn';

const cols: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'sm:grid-cols-3 lg:grid-cols-5',
};

/**
 * A row of fact tiles (two columns on phones). Numbers count up once when the
 * row comes into view; text values show as they are. Tiles whose value is null
 * are left out, and nothing renders when every value is null.
 */
export default function StatTiles({ stats, tone }: { stats: Stat[]; tone: 'navy' | 'sky' }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const p = useCountUp(inView, 1400);
  const shown = stats.filter((s) => s.value !== null);
  if (shown.length === 0) return null;
  const onNavy = tone === 'navy';

  return (
    <ul ref={ref} className={cn('grid grid-cols-2 gap-3 sm:gap-4', cols[shown.length])}>
      {shown.map((s) => (
        <li
          key={s.label}
          className={cn(
            'rounded-card flex flex-col justify-between gap-2 border p-4 sm:p-5',
            onNavy ? 'border-paper/15 bg-paper/5' : 'border-navy/20 bg-paper/30',
          )}
        >
          {typeof s.value === 'number' ? (
            <span className="font-heading text-[clamp(26px,3.4vw,38px)] leading-none font-bold tabular-nums">
              {/* The final figure is what screen readers get. */}
              <span aria-hidden="true">
                {Math.round(s.value * p)}
                {s.after}
              </span>
              <span className="sr-only">
                {s.value}
                {s.after}
              </span>
              {s.unit && (
                <span className="ml-1.5 inline-block text-[0.5em] font-semibold whitespace-nowrap">
                  {s.unit}
                </span>
              )}
            </span>
          ) : (
            <span className="font-heading text-[clamp(17px,1.9vw,21px)] leading-tight font-bold">
              {s.value}
              {s.unit && <span className="ml-1 text-[0.75em] font-semibold">{s.unit}</span>}
            </span>
          )}
          <span
            className={cn('text-[14px] leading-snug', onNavy ? 'text-on-navy-muted' : 'text-navy')}
          >
            {s.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
