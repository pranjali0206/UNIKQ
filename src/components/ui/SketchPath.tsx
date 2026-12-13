import { useInView, useReducedMotion } from 'framer-motion';
import { useMemo, useRef } from 'react';
import rough from 'roughjs';
import { cn } from '../../lib/cn';

type Props = {
  /** SVG path data, in viewBox units. Pass a module-level constant. */
  paths: readonly string[];
  viewBox: string;
  className?: string;
  seed?: number;
  strokeWidth?: number;
  /** Delay before the first stroke draws on, in ms. */
  delay?: number;
};

/**
 * Pencil strokes (underlines, arrows, scribbles) drawn with roughjs. They draw
 * on once when scrolled into view, using the shared .sketch-stroke keyframe.
 * Decorative: hidden from assistive technology.
 */
export default function SketchPath({
  paths,
  viewBox,
  className,
  seed = 2,
  strokeWidth = 2,
  delay = 0,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const strokes = useMemo(() => {
    const gen = rough.generator();
    return paths.flatMap((d, i) =>
      gen
        .toPaths(gen.path(d, { seed: seed + i, roughness: 1.3, bowing: 1.1, strokeWidth }))
        .map((p) => p.d),
    );
  }, [paths, seed, strokeWidth]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      className={cn('pointer-events-none overflow-visible', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((d, i) =>
        reduce ? (
          <path key={i} d={d} />
        ) : (
          <path
            key={i}
            d={d}
            pathLength={1}
            className="sketch-stroke"
            style={{
              animationDelay: `${delay + i * 140}ms`,
              animationPlayState: inView ? 'running' : 'paused',
            }}
          />
        ),
      )}
    </svg>
  );
}
