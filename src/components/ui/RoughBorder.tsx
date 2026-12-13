import { useEffect, useRef, useState } from 'react';
import rough from 'roughjs';
import { cn } from '../../lib/cn';

/**
 * A slightly irregular, pencil-drawn rectangle that fits its parent
 * (which must be `relative`). Redrawn when the parent resizes. Decorative.
 */
export default function RoughBorder({
  className,
  seed = 3,
}: {
  className?: string;
  seed?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<{ w: number; h: number; paths: string[] }>({
    w: 0,
    h: 0,
    paths: [],
  });

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    const gen = rough.generator();
    const draw = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      const shape = gen.rectangle(3, 3, w - 6, h - 6, {
        seed,
        roughness: 1.1,
        bowing: 1.4,
        strokeWidth: 1.3,
        maxRandomnessOffset: 3,
      });
      setBox({ w, h, paths: gen.toPaths(shape).map((p) => p.d) });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(host);
    return () => ro.disconnect();
  }, [seed]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      width={box.w}
      height={box.h}
      viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
      className={cn('pointer-events-none absolute inset-0 overflow-visible', className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {box.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
