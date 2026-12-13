import { useInView, useReducedMotion } from 'framer-motion';
import { useMemo, useRef } from 'react';
import rough from 'roughjs';
import type { Options } from 'roughjs/bin/core';
import { cn } from '../../lib/cn';

type Stroke = { d: string; width: number };

const LINE: Options = { roughness: 1.4, bowing: 1.2, strokeWidth: 1.4 };
const LIGHT: Options = { roughness: 1.1, bowing: 0.8, strokeWidth: 0.9 };
const HATCH: Options = {
  roughness: 1.2,
  strokeWidth: 0.7,
  fill: 'currentColor',
  fillStyle: 'hachure',
  hachureGap: 11,
  hachureAngle: -38,
};

/** Builds the pencil drawing once. Seeded, so it looks the same on every render. */
function buildStrokes(details: boolean, seed: number): Stroke[] {
  const gen = rough.generator();
  const drawables = [] as ReturnType<typeof gen.path>[];
  const o = (base: Options, n: number): Options => ({ ...base, seed: seed + n });
  let n = 0;
  const add = (d: ReturnType<typeof gen.path>) => drawables.push(d);

  // Ground and mast.
  add(gen.line(40, 430, 560, 432, o(LINE, n++)));
  add(gen.line(300, 432, 300, 62, o({ ...LINE, strokeWidth: 2 }, n++)));
  add(gen.rectangle(282, 428, 36, 8, o(LIGHT, n++)));

  // High point ring and the cables holding it from the mast top.
  add(gen.ellipse(300, 102, 54, 15, o(LINE, n++)));
  for (const x of [276, 290, 310, 324]) add(gen.line(300, 64, x, 102, o(LIGHT, n++)));

  // Membrane: front faces hatched, then the meridian and edge lines.
  add(
    gen.path(
      'M276 104 C240 170 170 250 90 300 Q150 305 200 350 C230 250 262 170 290 108 Z',
      o(HATCH, n++),
    ),
  );
  add(
    gen.path(
      'M324 104 C360 170 430 250 510 300 Q450 305 400 350 C370 250 338 170 310 108 Z',
      o(HATCH, n++),
    ),
  );
  const membrane = [
    'M276 104 C240 170 170 250 90 300',
    'M324 104 C360 170 430 250 510 300',
    'M290 108 C262 170 230 250 200 350',
    'M310 108 C338 170 370 250 400 350',
    'M90 300 Q150 305 200 350',
    'M200 350 Q300 322 400 350',
    'M400 350 Q450 305 510 300',
    'M90 300 Q120 262 170 262 Q300 232 430 262 Q480 262 510 300',
    'M282 106 C255 160 215 215 170 262',
    'M318 106 C345 160 385 215 430 262',
  ];
  for (const d of membrane) add(gen.path(d, o(LINE, n++)));

  // Perimeter posts and tension cables down to ground anchors.
  const posts: Array<[number, number, number]> = [
    [90, 300, 50],
    [200, 350, 168],
    [400, 350, 432],
    [510, 300, 550],
  ];
  for (const [x, y, gx] of posts) {
    add(gen.line(x, y, x, 430, o({ ...LINE, strokeWidth: 1.6 }, n++)));
    add(gen.line(x, y, gx, 430, o(LIGHT, n++)));
  }
  add(gen.line(170, 262, 170, 300, o(LIGHT, n++)));
  add(gen.line(430, 262, 430, 300, o(LIGHT, n++)));

  if (details) {
    // Dimension line with ticks and arrows (no figures: none were supplied).
    add(gen.line(90, 458, 510, 458, o(LIGHT, n++)));
    add(gen.line(90, 448, 90, 468, o(LIGHT, n++)));
    add(gen.line(510, 448, 510, 468, o(LIGHT, n++)));
    add(
      gen.linearPath(
        [
          [102, 452],
          [90, 458],
          [102, 464],
        ],
        o(LIGHT, n++),
      ),
    );
    add(
      gen.linearPath(
        [
          [498, 452],
          [510, 458],
          [498, 464],
        ],
        o(LIGHT, n++),
      ),
    );
    // Height dimension beside the mast.
    add(gen.line(560, 62, 560, 430, o(LIGHT, n++)));
    add(gen.line(550, 62, 570, 62, o(LIGHT, n++)));
    add(gen.line(550, 430, 570, 430, o(LIGHT, n++)));
    // North arrow.
    add(gen.circle(70, 70, 54, o(LIGHT, n++)));
    add(
      gen.linearPath(
        [
          [70, 44],
          [80, 84],
          [70, 76],
          [60, 84],
          [70, 44],
        ],
        o(LINE, n++),
      ),
    );
    add(gen.path('M63 34 V20 L77 34 V20', o(LIGHT, n++)));
    // Anchor symbols at the ground anchors.
    for (const gx of [50, 168, 432, 550]) {
      add(
        gen.polygon(
          [
            [gx - 9, 440],
            [gx + 9, 440],
            [gx, 428],
          ],
          o(LIGHT, n++),
        ),
      );
      add(gen.line(gx - 12, 444, gx + 12, 444, o(LIGHT, n++)));
    }
  }

  return drawables.flatMap((dr) =>
    gen.toPaths(dr).map((p) => ({ d: p.d, width: Number(p.strokeWidth) || 1 })),
  );
}

type Props = {
  className?: string;
  /** Adds dimension lines, a north arrow and anchor symbols. */
  details?: boolean;
  seed?: number;
};

/**
 * Pencil-style sketch of a conical tensile canopy (mast, ring, radiating cables,
 * hatched membrane), drawn with roughjs. Decorative: hidden from assistive
 * technology.
 *
 * The strokes are generated only when the sketch comes near the viewport, and
 * they draw on with one CSS keyframe (.sketch-stroke) rather than one motion
 * component per stroke: generating and animating ~50 strokes up front was a
 * long main-thread task while the page loaded.
 */
export default function SketchCanopy({ className, details = false, seed = 7 }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const near = useInView(ref, { once: true, margin: '400px 0px' });
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const strokes = useMemo(() => (near ? buildStrokes(details, seed) : []), [near, details, seed]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 480"
      className={cn('pointer-events-none', className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((s, i) =>
        reduce ? (
          <path key={i} d={s.d} strokeWidth={s.width} />
        ) : (
          <path
            key={i}
            d={s.d}
            strokeWidth={s.width}
            pathLength={1}
            className="sketch-stroke"
            style={{
              animationDelay: `${Math.min(i * 25, 2200)}ms`,
              animationPlayState: inView ? 'running' : 'paused',
            }}
          />
        ),
      )}
    </svg>
  );
}
