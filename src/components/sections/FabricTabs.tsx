import { motion } from 'framer-motion';
import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import type { Fabric, FabricId } from '../../data/fabrics';
import { cn } from '../../lib/cn';

type Props = {
  fabrics: Fabric[];
  selected: FabricId;
  onSelect: (id: FabricId) => void;
  label: string;
};

/**
 * Three toggle pills (aria-pressed). Arrow keys, Home and End move the
 * selection; the active background slides between pills (layoutId).
 */
export default function FabricTabs({ fabrics, selected, onSelect, label }: Props) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = fabrics.length - 1;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? index === last
          ? 0
          : index + 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? index === 0
            ? last
            : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    onSelect(fabrics[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="group"
      aria-label={label}
      className="rounded-pill border-line bg-paper inline-flex gap-1 border p-1.5"
    >
      {fabrics.map((f, i) => {
        const active = f.id === selected;
        return (
          <button
            key={f.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            aria-pressed={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(f.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className="rounded-pill font-heading relative min-h-11 min-w-[88px] px-5 font-semibold"
          >
            {active && (
              <motion.span
                layoutId="fabric-pill"
                aria-hidden="true"
                className="rounded-pill bg-sky shadow-soft absolute inset-0"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className={cn('relative', active ? 'text-navy' : 'text-muted')}>{f.name}</span>
          </button>
        );
      })}
    </div>
  );
}
