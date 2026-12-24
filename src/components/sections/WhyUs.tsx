import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Layers, ReceiptText, Ruler, ShieldCheck } from 'lucide-react';
import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode, RefObject } from 'react';
import { whyUs as copy } from '../../data/site';
import { cn } from '../../lib/cn';
import { clipRise, EASE } from '../../lib/motion';
import Button from '../ui/Button';
import Section from '../ui/Section';
import SketchPath from '../ui/SketchPath';

type Tile = (typeof copy.tiles)[number];

const icons: Record<string, ReactNode> = {
  layers: <Layers className="size-6" strokeWidth={1.75} />,
  receipt: <ReceiptText className="size-6" strokeWidth={1.75} />,
  shield: <ShieldCheck className="size-6" strokeWidth={1.75} />,
  ruler: <Ruler className="size-6" strokeWidth={1.75} />,
};

/* ------------------------------------------------------------------------ */
/* Header: words rise from behind line masks (the shared .split-word CSS).   */
/* ------------------------------------------------------------------------ */

/**
 * Numbers each .split-word by the line it sits on, then starts the rise.
 * Uses client rects, so words inside positioned wrappers measure correctly.
 */
function useLineMasks(ref: RefObject<HTMLElement | null>, go: boolean, delayMs: number) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !go) return;
    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      let line = -1;
      let lastTop = Number.NEGATIVE_INFINITY;
      for (const w of el.querySelectorAll<HTMLElement>('.split-word')) {
        const top = w.getBoundingClientRect().top;
        if (top > lastTop + 2) {
          line += 1;
          lastTop = top;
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
  }, [ref, go, delayMs]);
}

const Word = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className="split-word">
    <span className={className}>{children}</span>
  </span>
);

const UNDERLINE = ['M3 9 C 38 4, 92 3, 137 6'] as const;

function Title({ go }: { go: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLineMasks(ref, go, 0);
  const brand = copy.titleHighlight;
  const words = copy.title.split(/\s+/);
  return (
    <h2 ref={ref} id="why-title" className="text-h2 text-paper">
      {words.map((w, i) => {
        const at = w.indexOf(brand);
        const space = i > 0 ? ' ' : null;
        if (at < 0)
          return (
            <Fragment key={i}>
              {space}
              <Word>{w}</Word>
            </Fragment>
          );
        // The brand word: gradient fill, plus an underline that sits outside
        // the mask so the rise never clips it.
        return (
          <Fragment key={i}>
            {space}
            <span className="relative inline-block">
              <Word>
                {w.slice(0, at)}
                <span className="why-gradient-text">{brand}</span>
                {w.slice(at + brand.length)}
              </Word>
              {/* Under the brand only, not the trailing "?". */}
              <span
                className={cn(
                  'text-sky absolute -bottom-[0.22em] left-0',
                  at + brand.length < w.length ? 'right-[0.55em]' : 'right-0',
                )}
              >
                <SketchPath
                  paths={UNDERLINE}
                  viewBox="0 0 140 12"
                  strokeWidth={2.4}
                  seed={7}
                  delay={650}
                  className="block h-auto w-full"
                />
              </span>
            </span>
          </Fragment>
        );
      })}
    </h2>
  );
}

type Token = { text: string; highlight: boolean; space: boolean };

/** Splits the body into words, keeping each highlighted phrase whole. */
function tokenize(body: string, phrases: readonly string[]): Token[] {
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = body.split(new RegExp(`(${escaped.join('|')})`));
  const tokens: Token[] = [];
  let space = false;
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      tokens.push({ text: part, highlight: true, space: tokens.length > 0 && space });
      space = false;
      return;
    }
    for (const piece of part.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) space = true;
      else {
        tokens.push({ text: piece, highlight: false, space: tokens.length > 0 && space });
        space = false;
      }
    }
  });
  return tokens;
}

const bodyTokens = tokenize(copy.body, copy.bodyHighlights);

function Lede({ go }: { go: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLineMasks(ref, go, 160);
  return (
    <p ref={ref} className="text-lede text-on-navy-muted">
      {bodyTokens.map((t, i) => (
        <Fragment key={i}>
          {t.space && ' '}
          <Word className={t.highlight ? 'why-phrase' : undefined}>{t.text}</Word>
        </Fragment>
      ))}
    </p>
  );
}

/* ------------------------------------------------------------------------ */
/* Tiles                                                                     */
/* ------------------------------------------------------------------------ */

function TileCard({ tile, index, live }: { tile: Tile; index: number; live: boolean }) {
  const spot = useRef<HTMLSpanElement>(null);
  // Cursor spotlight: mouse and trackpad only, moved with a transform.
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !spot.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    spot.current.style.transform = `translate3d(${e.clientX - r.left - 160}px, ${e.clientY - r.top - 160}px, 0)`;
  };

  return (
    <div
      className={cn('why-tile flex h-full flex-col p-4 sm:p-6', live && 'is-live')}
      // Each ring starts at a different point of its lap.
      style={{ '--ring-delay': `${-index * 1.37}s` } as CSSProperties}
      onPointerMove={onPointerMove}
    >
      <span aria-hidden="true" className="why-ring" />
      <span aria-hidden="true" className="why-clip">
        <span ref={spot} className="why-spot" />
      </span>

      <div className="relative">
        <span aria-hidden="true" className="why-icon">
          {icons[tile.icon]}
        </span>
        <h3 className="text-h3 text-paper mt-4 max-sm:text-[clamp(15px,5vw,20px)]">
          <span className="why-hl">{tile.title}</span>
        </h3>
        <p className="text-on-navy-muted mt-1.5 text-[15px]">{tile.body}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

export default function WhyUs() {
  const reduce = useReducedMotion() ?? false;
  const headerRef = useRef<HTMLDivElement>(null);
  const headerIn = useInView(headerRef, { once: true, amount: 0.3 });
  const gridRef = useRef<HTMLUListElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.3 });
  const [entered, setEntered] = useState<boolean[]>(() => copy.tiles.map(() => false));

  // Blueprint grid drifts slowly as the section scrolls past.
  const anchorRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: anchorRef, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [-56, 56]);

  return (
    <Section
      id="why-us"
      labelledBy="why-title"
      tone="navy"
      className="overflow-hidden"
      backdrop={
        <div
          ref={anchorRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(transparent,black_10%,black_90%,transparent)]"
        >
          <motion.div
            className="why-grid absolute inset-x-0 -inset-y-24"
            style={reduce ? undefined : { y: drift }}
          />
        </div>
      }
    >
      <div ref={headerRef} className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
        <div className="max-w-[640px]">
          <Title go={headerIn} />
        </div>
        <div>
          <Lede go={headerIn} />
          <motion.div
            className="mt-6"
            variants={clipRise}
            initial={reduce ? 'show' : 'hidden'}
            animate={headerIn || reduce ? 'show' : 'hidden'}
            transition={{ delay: 0.45 }}
          >
            <Button href={copy.cta.href} arrow className="why-cta">
              {copy.cta.label}
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="relative mt-12">
        {/* Soft sky glow behind the tiles, top right. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-48 size-[680px] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.12),transparent)]"
        />
        <ul ref={gridRef} className="relative grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {copy.tiles.map((tile, i) => (
            <motion.li
              key={tile.title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.09 }}
              onAnimationComplete={() =>
                setEntered((list) => (list[i] ? list : list.map((v, k) => v || k === i)))
              }
            >
              <TileCard tile={tile} index={i} live={reduce || entered[i]} />
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
