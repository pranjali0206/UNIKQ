import type { Fabric, FabricId } from '../../data/fabrics';
import { fabricSection as copy } from '../../data/fabrics';
import { useEffect, useRef } from 'react';
import { cn } from '../../lib/cn';
import { prefersReducedMotion } from '../../lib/smoothScroll';

type Props = { fabrics: Fabric[]; selected: FabricId };

const rows: Array<{ key: 'lifespan' | 'clean' | 'fire' | 'cost'; label: string }> = [
  { key: 'lifespan', label: copy.rows.lifespan },
  { key: 'clean', label: copy.rows.clean },
  { key: 'fire', label: copy.rows.fire },
  { key: 'cost', label: copy.rows.cost },
];

function CostDots({ value }: { value: number }) {
  return (
    <>
      <span className="sr-only">{copy.costOf(value)}</span>
      <span aria-hidden="true" className="flex gap-1.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              'size-3 rounded-full',
              i <= value ? 'bg-navy' : 'border-muted/60 border-2 bg-transparent',
            )}
          />
        ))}
      </span>
    </>
  );
}

/**
 * Real table; scrolls sideways on phones. The selected column is highlighted
 * in sky, and choosing a fabric slides the table so its column sits right
 * beside the property names, which stay pinned on the left.
 */
export default function FabricTable({ fabrics, selected }: Props) {
  const cell = 'px-5 py-4 align-top transition-colors duration-300';
  // Pinned first column: needs its own background so cells slide under it.
  const pinned = 'sticky left-0 z-[1] bg-paper';
  const scrollerRef = useRef<HTMLDivElement>(null);
  const headRefs = useRef<Partial<Record<FabricId, HTMLTableCellElement | null>>>({});
  const firstRun = useRef(true);

  useEffect(() => {
    // Only when the visitor picks a fabric, not on first render.
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const scroller = scrollerRef.current;
    const head = headRefs.current[selected];
    if (!scroller || !head || scroller.scrollWidth <= scroller.clientWidth) return;
    const labelWidth = scroller.querySelector('th')?.offsetWidth ?? 0;
    scroller.scrollTo({
      left: head.offsetLeft - labelWidth,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [selected]);

  return (
    <div
      role="region"
      aria-label={copy.tableCaption}
      // Scrollable region must be keyboard-focusable (WCAG 2.1.1, axe scrollable-region-focusable).
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      ref={scrollerRef}
      className="rounded-card border-line bg-paper shadow-soft relative overflow-x-auto border"
    >
      <table className="w-full min-w-[620px] border-collapse text-left">
        <caption className="sr-only">{copy.tableCaption}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className={cn(
                cell,
                pinned,
                'text-muted w-[28%] text-xs font-bold tracking-[0.1em] uppercase',
              )}
            >
              {copy.propertyHeader}
            </th>
            {fabrics.map((f) => (
              <th
                key={f.id}
                ref={(el) => {
                  headRefs.current[f.id] = el;
                }}
                scope="col"
                className={cn(
                  cell,
                  'font-heading text-lg font-semibold',
                  f.id === selected ? 'bg-sky text-navy' : 'bg-mist text-navy',
                )}
              >
                {f.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-line border-t">
              <th scope="row" className={cn(cell, pinned, 'text-navy font-semibold')}>
                {row.label}
              </th>
              {fabrics.map((f) => (
                <td
                  key={f.id}
                  className={cn(cell, f.id === selected ? 'bg-sky-soft text-navy' : 'text-muted')}
                >
                  {row.key === 'cost' ? <CostDots value={f.cost} /> : f[row.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
