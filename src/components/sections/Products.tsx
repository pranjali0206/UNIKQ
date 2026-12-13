import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { Send } from 'lucide-react';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { products } from '../../data/products';
import { productsSection as copy } from '../../data/site';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import ProductTile from './ProductTile';

type Bp = 'phone' | 'tablet' | 'desktop';

/**
 * The collage is built from independent columns, so every tile sits right
 * under the one above it and no row ever leaves a hole. The asymmetry comes
 * from unequal column widths, staggered column starts, mixed aspect ratios
 * and, on phones, tiles of different widths set alternately left and right.
 *
 * Products are dealt into the columns in data order, so the reading and tab
 * order runs down the first column, then the second, then the third.
 */
const COLUMNS: Record<Bp, number[][]> = {
  phone: [[0, 1, 2, 3, 4, 5, 6, 7]],
  tablet: [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
  ],
  // Column 1 also holds the heading, above its tiles.
  desktop: [
    [0, 1],
    [2, 3, 4],
    [5, 6, 7],
  ],
};

/** Where each column starts (its stagger), per breakpoint. */
const COLUMN_START: Record<Bp, string[]> = {
  phone: [''],
  tablet: ['', 'pt-16'],
  desktop: ['', 'pt-10', 'pt-24'],
};

/** Desktop parallax: columns drift apart a little with scroll (px). */
const COLUMN_DRIFT: [number, number][] = [
  [0, 0],
  [0, -36],
  [0, 28],
];

/** Per product, in data order: aspect ratio per breakpoint, and on phones its width and side. */
const TILES: { phone: string; tablet: string; desktop: string; phoneBox: string }[] = [
  // Car parking sheds
  { phone: 'aspect-[4/3]', tablet: 'aspect-[4/3]', desktop: 'aspect-[4/3]', phoneBox: 'w-full' },
  // Entrance canopies
  {
    phone: 'aspect-[4/5]',
    tablet: 'aspect-[4/5]',
    desktop: 'aspect-square',
    phoneBox: 'ml-auto w-[86%]',
  },
  // Pergolas
  { phone: 'aspect-square', tablet: 'aspect-square', desktop: 'aspect-[4/3]', phoneBox: 'w-[92%]' },
  // Outdoor umbrellas
  {
    phone: 'aspect-[4/5]',
    tablet: 'aspect-[4/5]',
    desktop: 'aspect-[4/5]',
    phoneBox: 'ml-auto w-[82%]',
  },
  // Swimming pool covers
  { phone: 'aspect-[4/3]', tablet: 'aspect-square', desktop: 'aspect-square', phoneBox: 'w-full' },
  // Amphitheater roofs
  {
    phone: 'aspect-square',
    tablet: 'aspect-[4/3]',
    desktop: 'aspect-square',
    phoneBox: 'ml-auto w-[88%]',
  },
  // Retractable canopies
  // 4:3 so the whole awning fits; the photo is wide.
  { phone: 'aspect-[4/3]', tablet: 'aspect-[4/3]', desktop: 'aspect-[4/3]', phoneBox: 'w-[90%]' },
  // Walkway covers
  {
    phone: 'aspect-[4/5]',
    tablet: 'aspect-square',
    desktop: 'aspect-[3/4]',
    phoneBox: 'ml-auto w-[84%]',
  },
];

/** One column of the collage, drifting with scroll on desktop. */
function Column({
  drift,
  progress,
  className,
  children,
}: {
  drift: [number, number];
  progress: MotionValue<number>;
  className?: string;
  children: ReactNode;
}) {
  const y = useTransform(progress, [0, 1], drift);
  return (
    <motion.div style={{ y }} className={cn('flex min-w-0 flex-col gap-5', className)}>
      {children}
    </motion.div>
  );
}

export default function Products() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px)');
  const tablet = useMediaQuery('(min-width: 640px)');
  const bp: Bp = desktop ? 'desktop' : tablet ? 'tablet' : 'phone';
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start end', 'end start'] });

  const heading = (
    <div className={cn(desktop ? 'pt-2 pb-5' : 'mb-5 sm:col-span-2')}>
      <SectionHeading
        id="products-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
      />
      <Reveal delay={0.25} className="mt-8">
        <Button
          href={copy.viewAll.href}
          trailingIcon={<Send className="size-4" strokeWidth={2.25} />}
        >
          {copy.viewAll.label}
        </Button>
      </Reveal>
    </div>
  );

  return (
    <Section id="products" labelledBy="products-title" tone="mist">
      <div
        ref={gridRef}
        className="product-collage grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-[5fr_4fr_3fr]"
      >
        {!desktop && heading}
        {COLUMNS[bp].map((column, c) => (
          <Column
            key={`${bp}-${c}`}
            drift={desktop && !reduce ? COLUMN_DRIFT[c] : [0, 0]}
            progress={scrollYProgress}
            className={COLUMN_START[bp][c]}
          >
            {desktop && c === 0 && heading}
            <ul className="flex flex-col gap-5">
              {column.map((i, row) => {
                const t = TILES[i];
                return (
                  <ProductTile
                    key={products[i].slug}
                    product={products[i]}
                    kind="medium"
                    small={desktop && c === 2}
                    order={row}
                    progress={scrollYProgress}
                    className={bp === 'phone' ? t.phoneBox : ''}
                    aspect={t[bp]}
                  />
                );
              })}
            </ul>
          </Column>
        ))}
      </div>
    </Section>
  );
}
