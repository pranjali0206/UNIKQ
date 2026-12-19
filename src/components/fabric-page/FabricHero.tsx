import { ChevronRight } from 'lucide-react';
import { fabricPage } from '../../data/fabric';
import { rollFabric } from '../../data/images';
import { Reveal } from '../ui/Reveal';

const copy = fabricPage.hero;
const crumbs = fabricPage.breadcrumb;

/**
 * Navy page hero. Behind the text, a large roll travels across the screen and
 * leaves a white sheet behind it (CSS transforms only, once on load; the final
 * frame under reduced motion).
 */
export default function FabricHero() {
  return (
    <section
      id="top"
      aria-labelledby="fabric-page-title"
      className="bg-hero relative flex min-h-[clamp(520px,78svh,760px)] items-center overflow-hidden"
    >
      <RollArt />
      <div className="container-site relative pt-[calc(var(--nav-h)+48px)] pb-28 sm:pb-36">
        <nav aria-label={crumbs.label}>
          <ol className="text-on-navy-muted flex items-center gap-1.5 text-sm">
            <li>
              <a
                href="/"
                className="hover:text-paper inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {crumbs.home}
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" strokeWidth={2} />
            </li>
            <li aria-current="page" className="text-paper font-semibold">
              {crumbs.current}
            </li>
          </ol>
        </nav>
        <Reveal>
          <p className="text-eyebrow text-sky mt-6 flex items-center gap-3">
            <span aria-hidden="true" className="bg-sky h-0.5 w-6 rounded-full" />
            {copy.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 id="fabric-page-title" className="text-h1 text-paper mt-4 max-w-[14ch]">
            {copy.title}
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="text-lede text-on-navy-muted mt-5 max-w-[560px]">{copy.lede}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Sheet geometry, in viewBox units: it leaves the roll at the roll's base. */
const ROLL = { x: 1380, y: 452, r: 96 };
const SHEET = { top: 470, height: ROLL.y + ROLL.r - 470 };
/** One knit tile: the photo at half its width, aspect kept. */
const KNIT = { w: 600, h: Math.round((600 * rollFabric.height) / rollFabric.width) };

/**
 * The roll and the fabric it lays down. The sheet is the client's cream knit
 * photo (rollFabric in data/images.ts), shaded so it reads as cloth lying flat;
 * the roll end shows the same cream wound around a card core. Decorative.
 */
function RollArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <filter id="roll-shadow" x="-10%" y="-40%" width="120%" height="200%">
          <feDropShadow dx="0" dy="10" stdDeviation="16" floodColor="#000" floodOpacity="0.28" />
        </filter>
        {/* Light on the top edge, falling off toward the front edge. */}
        <linearGradient id="roll-sheet-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="0.18" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.75" stopColor="#0B2545" stopOpacity="0.08" />
          <stop offset="1" stopColor="#0B2545" stopOpacity="0.32" />
        </linearGradient>
        {/* The far end melts into the navy. */}
        <linearGradient id="roll-sheet-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B2545" stopOpacity="0.85" />
          <stop offset="0.22" stopColor="#0B2545" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="roll-end" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#F1EEE6" />
          <stop offset="0.7" stopColor="#DDD8CB" />
          <stop offset="1" stopColor="#B9B2A2" />
        </radialGradient>
        {/* The knit at half size, so the stitches stay fine and crisp. Each
            tile is the photo and its mirror image, so neighbouring tiles meet
            without a seam. */}
        <pattern id="roll-knit" patternUnits="userSpaceOnUse" width={KNIT.w * 2} height={KNIT.h}>
          <image href={rollFabric.file} width={KNIT.w} height={KNIT.h} />
          <image
            href={rollFabric.file}
            width={KNIT.w}
            height={KNIT.h}
            transform={`translate(${KNIT.w * 2} 0) scale(-1 1)`}
          />
        </pattern>
        <clipPath id="roll-sheet-clip">
          <rect x="0" y={SHEET.top} width={ROLL.x} height={SHEET.height} />
        </clipPath>
      </defs>

      {/* The sheet, uncovered from the left as the roll moves right. */}
      <g className="roll-sheet" filter="url(#roll-shadow)">
        <g clipPath="url(#roll-sheet-clip)">
          <rect x="0" y={SHEET.top} width={ROLL.x} height={SHEET.height} fill="url(#roll-knit)" />
          <rect
            x="0"
            y={SHEET.top}
            width={ROLL.x}
            height={SHEET.height}
            fill="url(#roll-sheet-shade)"
          />
          <rect
            x="0"
            y={SHEET.top}
            width={ROLL.x}
            height={SHEET.height}
            fill="url(#roll-sheet-fade)"
          />
        </g>
      </g>

      <g className="roll-travel">
        <g transform={`translate(${ROLL.x} ${ROLL.y})`} filter="url(#roll-shadow)">
          <circle r={ROLL.r} fill="url(#roll-end)" />
          <g className="roll-spin">
            {/* Wound layers of cloth, then the card core. */}
            {[86, 76, 66, 56, 46, 37].map((r, i) => (
              <circle
                key={r}
                r={r}
                fill="none"
                stroke="#8C8472"
                strokeOpacity={0.22 + i * 0.03}
                strokeWidth="1.5"
              />
            ))}
            <path
              d={`M0 -${ROLL.r} A${ROLL.r} ${ROLL.r} 0 0 1 68 -68`}
              fill="none"
              stroke="#8C8472"
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle r="28" fill="#A88C68" />
            <circle r="20" fill="#0B2545" fillOpacity="0.85" />
          </g>
        </g>
      </g>
    </svg>
  );
}
