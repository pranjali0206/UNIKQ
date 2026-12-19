import { useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { sliderUi } from '../../data/fabric';
import { portfolio } from '../../data/partner';
import type { PartnerProduct } from '../../data/partner';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';
import Photo from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

const products: PartnerProduct[] = portfolio.products;

/**
 * SRF's product lines (three are shown). Desktop: a vertical tab list on the left and, on the
 * right, a 4:3 image and the description of the selected line, cross-fading
 * (with a slight zoom) on change. Phones: an accordion, one line open at a time.
 * The first line (the membrane UNIKQ uses) is selected by default.
 */
export default function PartnerProducts() {
  const desktop = useMediaQuery('(min-width: 1024px)');
  return (
    <section aria-labelledby="range-title" className="bg-paper section-pad">
      <div className="container-site">
        <Reveal>
          <h3 id="range-title" className="text-h3-lg text-navy">
            {portfolio.title}
          </h3>
        </Reveal>
        <Reveal delay={0.08} className="mt-8 lg:mt-10">
          {desktop ? <Tabs /> : <Accordion />}
        </Reveal>
      </div>
    </section>
  );
}

function Name({ p }: { p: PartnerProduct }) {
  return (
    <span className="flex min-w-0 flex-col">
      <span className="font-heading text-[16px] leading-snug font-semibold">{p.name}</span>
      {p.brand && (
        <span className="text-muted text-[12px] font-semibold tracking-[0.1em]">{p.brand}</span>
      )}
    </span>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <span className="bg-sky text-navy shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide whitespace-nowrap">
      {text}
    </span>
  );
}

function Detail({ p }: { p: PartnerProduct }) {
  return (
    <>
      <p className="text-navy text-[16px] leading-relaxed">{p.description}</p>
      {p.features && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.features.map((f) => (
            <li
              key={f}
              className="border-line bg-mist text-navy rounded-full border px-3 py-1 text-[13px] font-semibold"
            >
              {f}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Tabs() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  // Images are mounted once their line has been selected.
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = products.length;

  const select = (i: number, focus = false) => {
    setActive(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
    if (focus) tabs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowDown') next = (i + 1) % count;
    else if (e.key === 'ArrowUp') next = (i - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };
  const p = products[active];

  return (
    <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-12">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={portfolio.listLabel}
        className="border-line flex flex-col border-l"
      >
        {products.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`range-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="range-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'relative -ml-px flex cursor-pointer items-center gap-4 border-l-[3px] py-2.5 pr-3 pl-5 text-left transition-colors',
                on
                  ? 'border-sky bg-mist text-navy'
                  : 'text-muted hover:text-navy border-transparent',
              )}
            >
              <span
                className={cn(
                  'font-heading w-6 shrink-0 text-[13px] font-bold tabular-nums',
                  on ? 'text-sky-deep' : '',
                )}
              >
                {item.id}
              </span>
              <span className="flex flex-1 items-center justify-between gap-3">
                <Name p={item} />
                {item.tag && <Tag text={item.tag} />}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="range-panel"
        role="tabpanel"
        aria-labelledby={`range-tab-${p.id}`}
        className="sticky top-[calc(var(--nav-h)+24px)]"
      >
        <div className="bg-navy relative aspect-[4/3] overflow-hidden rounded-[20px]">
          {products.map((item, i) =>
            seen.has(i) ? (
              <div
                key={item.id}
                aria-hidden={i !== active}
                className={cn(
                  'absolute inset-0 transition-opacity duration-500',
                  i === active ? 'opacity-100' : 'opacity-0',
                )}
              >
                <Photo
                  image={item.image}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  placeholderChip={sliderUi.illustrative}
                  className="size-full"
                  mediaClassName={cn(
                    !reduce && 'transition-transform duration-700 ease-out',
                    i === active || reduce ? 'scale-100' : 'scale-105',
                  )}
                />
              </div>
            ) : null,
          )}
        </div>
        {/* All descriptions share one grid cell, so the height never jumps. */}
        <div className="mt-6 grid">
          {products.map((item, i) => (
            <div
              key={item.id}
              aria-hidden={i !== active}
              className={cn(
                'col-start-1 row-start-1 transition-opacity duration-500',
                i === active ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
            >
              <p className="font-heading text-navy text-[22px] leading-tight font-semibold">
                {item.name}
                {item.brand && (
                  <span className="text-sky-deep ml-2 text-[14px] tracking-[0.1em]">
                    {item.brand}
                  </span>
                )}
              </p>
              <div className="mt-2">
                <Detail p={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-line border-t">
      {products.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.id} className="border-line border-b">
            <h4>
              <button
                type="button"
                id={`range-acc-${item.id}`}
                aria-expanded={on}
                aria-controls={`range-acc-panel-${item.id}`}
                onClick={() => setOpen(on ? null : i)}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-3 border-l-[3px] py-3.5 pr-1 pl-3 text-left transition-colors',
                  on ? 'border-sky text-navy bg-mist' : 'text-muted border-transparent',
                )}
              >
                <span
                  className={cn(
                    'font-heading w-6 shrink-0 text-[13px] font-bold tabular-nums',
                    on && 'text-sky-deep',
                  )}
                >
                  {item.id}
                </span>
                <span className="flex flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <Name p={item} />
                  {item.tag && <Tag text={item.tag} />}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn('size-5 shrink-0 transition-transform', on && 'rotate-180')}
                  strokeWidth={2}
                />
              </button>
            </h4>
            {on && (
              <div
                id={`range-acc-panel-${item.id}`}
                role="region"
                aria-labelledby={`range-acc-${item.id}`}
                className="pt-2 pb-6"
              >
                <Photo
                  image={item.image}
                  sizes="100vw"
                  placeholderChip={sliderUi.illustrative}
                  className="bg-navy aspect-[4/3] rounded-[20px]"
                />
                <div className="mt-4">
                  <Detail p={item} />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
