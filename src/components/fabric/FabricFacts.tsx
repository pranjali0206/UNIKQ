import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { factTiles } from '../../data/fabric';
import { useCountUp } from '../../hooks/useCountUp';
import { cn } from '../../lib/cn';

/** 7 bonded layers, 750 g/m² sample weight, 2 lacquered faces. Count up once. */
export default function FabricFacts({ onNavy = false }: { onNavy?: boolean }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const p = useCountUp(inView, 1400);

  return (
    <ul ref={ref} className="grid grid-cols-3 gap-3">
      {factTiles.map((tile) => (
        <li
          key={tile.label}
          className={cn(
            'rounded-card flex flex-col gap-1 border p-3 sm:p-4',
            onNavy ? 'border-paper/15 bg-paper/5' : 'border-line bg-mist',
          )}
        >
          <span
            className={cn(
              'font-heading text-[clamp(22px,3vw,30px)] leading-none font-bold tabular-nums',
              onNavy ? 'text-paper' : 'text-navy',
            )}
          >
            {/* The final value is always what screen readers get. */}
            <span aria-hidden="true">{Math.round(tile.value * p)}</span>
            <span className="sr-only">{tile.value}</span>
            <span className="text-[0.55em] font-semibold">{tile.unit}</span>
          </span>
          <span
            className={cn('text-[13px] leading-snug', onNavy ? 'text-on-navy-muted' : 'text-muted')}
          >
            {tile.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
