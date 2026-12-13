import { motion, useReducedMotion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import type { Product } from '../../data/products';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useTilt } from '../../hooks/useTilt';
import { cn } from '../../lib/cn';
import { EASE } from '../../lib/motion';
import Photo from '../ui/Photo';

/** Tall tiles drift up and wide tiles drift down with scroll; medium tiles stay put. */
export type TileKind = 'tall' | 'medium' | 'wide';

const DRIFT: Record<TileKind, [number, number]> = {
  tall: [0, -30],
  medium: [0, 0],
  wide: [0, 20],
};

type Props = {
  product: Product;
  kind: TileKind;
  /** 3-column tiles on desktop: smaller name. */
  small?: boolean;
  /** Position within its desktop row; staggers the entrance by 90ms per step. */
  order: number;
  /** Grid placement, offsets and aspect ratios (from the layout table in Products). */
  className: string;
  aspect: string;
  /** Scroll progress through the section (0 to 1), shared by every tile. */
  progress: MotionValue<number>;
};

/** Round "U" monogram badge (stand-in until the official logo mark is supplied). */
function Badge() {
  return (
    <span
      aria-hidden="true"
      className="bg-paper text-navy font-heading shadow-soft absolute top-4 left-4 z-10 grid size-10 place-items-center rounded-full text-sm font-bold"
    >
      U
    </span>
  );
}

// The wipe ends slightly outside the tile so the focus ring is never clipped,
// and the clip is dropped entirely once the wipe has finished.
const wipe = {
  hidden: { clipPath: 'inset(100% -4% -4% -4%)' },
  show: (order: number) => ({
    clipPath: 'inset(-4% -4% -4% -4%)',
    transition: { duration: 0.9, ease: EASE, delay: order * 0.09 },
    transitionEnd: { clipPath: 'none' },
  }),
};

const settle = {
  hidden: { scale: 1.08 },
  show: (order: number) => ({
    scale: 1,
    transition: { duration: 1.3, ease: EASE, delay: order * 0.09 },
  }),
};

/**
 * One product in the collage: a full-bleed photo (or the drawn fallback) that
 * links to its product page. On hover or keyboard focus the photo zooms, the
 * gradient rises over the whole tile and the short article slides up under
 * the name. On touch screens and phones the article is always shown.
 */
export default function ProductTile({
  product,
  kind,
  small,
  order,
  className,
  aspect,
  progress,
}: Props) {
  const reduce = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px)');
  const tilt = useTilt<HTMLAnchorElement>(5);
  const drift = useTransform(progress, [0, 1], DRIFT[kind]);

  // The text block sits lowered by the article's height at rest, so the name
  // rests on the bottom edge; hover lifts it back (transform only).
  const blockRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const block = blockRef.current;
    const desc = descRef.current;
    if (!block || !desc) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(desc).marginTop) || 0;
      block.style.setProperty('--desc-h', `${desc.offsetHeight + gap}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(desc);
    return () => ro.disconnect();
  }, []);

  const nameId = `product-${product.slug}-name`;
  const descId = `product-${product.slug}-desc`;

  return (
    <li className={cn('product-tile', className)}>
      {/* The in-view trigger sits on this unclipped wrapper: a fully clipped
          element never registers as in view. Children inherit the variant. */}
      <motion.div
        style={desktop && !reduce ? { y: drift } : undefined}
        initial={reduce ? false : 'hidden'}
        whileInView={reduce ? undefined : 'show'}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div custom={order} variants={wipe}>
          <motion.a
            href={`/products/${product.slug}`}
            aria-labelledby={nameId}
            aria-describedby={descId}
            style={desktop ? tilt.style : undefined}
            {...tilt.handlers}
            className={cn(
              'group bg-navy focus-visible:outline-sky-deep relative block overflow-hidden rounded-[20px] focus-visible:outline-3 focus-visible:outline-offset-4',
              aspect,
            )}
          >
            {/* Photo (or drawing): settles from 1.08 on entry, zooms on hover. */}
            <motion.div custom={order} variants={settle} className="absolute inset-0">
              <Photo
                image={product.image}
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full"
                mediaClassName="transition-transform duration-[600ms] ease-[var(--ease-reveal)] group-hover:scale-[1.08] group-focus-visible:scale-[1.08]"
              />
            </motion.div>

            {/* Navy gradient: lower 55% at rest, the whole tile on hover. Where the
                article is always shown (phones, touch, reduced motion) it covers
                the whole tile so the text stays readable. */}
            <span
              aria-hidden="true"
              className="from-navy/95 via-navy/60 hover-reveal:scale-y-[0.55] hover-reveal:group-hover:scale-y-100 hover-reveal:group-focus-visible:scale-y-100 absolute inset-0 origin-bottom scale-y-100 bg-gradient-to-t to-transparent transition-transform duration-500 ease-[var(--ease-reveal)]"
            />

            <Badge />

            <div
              ref={blockRef}
              className="hover-reveal:translate-y-[var(--desc-h,0px)] hover-reveal:group-hover:translate-y-0 hover-reveal:group-focus-visible:translate-y-0 absolute inset-x-0 bottom-0 p-5 pr-[76px] transition-transform duration-500 ease-[var(--ease-reveal)]"
            >
              <h3
                id={nameId}
                className={cn(
                  'font-heading text-paper text-legible leading-tight font-semibold',
                  small ? 'text-[22px] lg:text-lg' : 'text-[22px]',
                )}
              >
                {product.name}
              </h3>
              <p
                ref={descRef}
                id={descId}
                className="text-paper/90 hover-reveal:translate-y-4 hover-reveal:opacity-0 hover-reveal:group-hover:translate-y-0 hover-reveal:group-hover:opacity-100 hover-reveal:group-focus-visible:translate-y-0 hover-reveal:group-focus-visible:opacity-100 mt-2 text-[15px] leading-snug transition-[opacity,translate] duration-500 ease-[var(--ease-reveal)]"
              >
                {product.summary}
              </p>
            </div>

            {/* Arrow circle: outline at rest, fills sky on hover. */}
            <span
              aria-hidden="true"
              className="border-paper/85 absolute right-5 bottom-5 grid size-11 place-items-center rounded-full border-2"
            >
              <span className="bg-sky absolute inset-[-2px] scale-75 rounded-full opacity-0 transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" />
              <ArrowRight
                className="text-paper absolute size-5 transition-[opacity,translate] duration-300 group-hover:translate-x-1 group-hover:opacity-0 group-focus-visible:translate-x-1 group-focus-visible:opacity-0"
                strokeWidth={2}
              />
              <ArrowRight
                className="text-navy absolute size-5 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100"
                strokeWidth={2.25}
              />
            </span>

            {/* Sky bar grows across the bottom edge. */}
            <span
              aria-hidden="true"
              className="bg-sky absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-reveal)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </motion.a>
        </motion.div>
      </motion.div>
    </li>
  );
}
