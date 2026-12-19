import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import type { ProcessStep } from '../../data/process';
import { cn } from '../../lib/cn';

/**
 * Four steps. A sky line draws along the track as the section scrolls and each
 * numbered circle lights up as the line reaches it. Horizontal from 1024px,
 * vertical below. Under reduced motion the line is full and every step is lit.
 * Coloured for the navy Why us band, its only user.
 */
export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [litCount, setLitCount] = useState(0);
  const last = steps.length - 1;

  useMotionValueEvent(progress, 'change', (v) => {
    const next = v <= 0.001 ? 0 : Math.min(steps.length, Math.floor(v * last + 0.02) + 1);
    setLitCount((prev) => (prev === next ? prev : next));
  });

  const lit = reduce ? steps.length : litCount;
  const line = reduce ? 1 : progress;

  return (
    <div ref={ref} className="relative">
      {/* Horizontal track: from first to last circle centre (10% to 90%). */}
      <div
        aria-hidden="true"
        className="bg-paper/15 absolute top-[21px] right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full lg:block"
      >
        <motion.div className="bg-sky h-full origin-left rounded-full" style={{ scaleX: line }} />
      </div>
      {/* Vertical track: each step is 88px tall, circle centre 22px from its top. */}
      <div
        aria-hidden="true"
        className="bg-paper/15 absolute top-[22px] bottom-[66px] left-[21px] w-0.5 rounded-full lg:hidden"
      >
        <motion.div className="bg-sky h-full origin-top rounded-full" style={{ scaleY: line }} />
      </div>

      <ol className="relative grid lg:grid-cols-4 lg:gap-6">
        {steps.map((step, i) => {
          const on = i < lit;
          return (
            <li
              key={step.title}
              className="flex h-[88px] gap-4 lg:h-auto lg:flex-col lg:items-center lg:gap-4 lg:text-center"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'font-heading relative grid size-11 shrink-0 place-items-center rounded-full border-2 font-bold',
                  'transition-[background-color,border-color,color,scale] duration-300 ease-[var(--ease-reveal)]',
                  on
                    ? 'border-sky bg-sky text-navy scale-110 shadow-[0_0_0_6px_rgb(0_204_255/0.2),0_0_18px_rgb(0_204_255/0.55)]'
                    : 'border-paper/25 bg-navy text-on-navy-muted',
                )}
              >
                {i + 1}
              </span>
              <div className="pt-1.5 lg:pt-0">
                <p className="font-heading text-paper text-[17px] font-semibold">{step.title}</p>
                <p className="text-on-navy-muted text-sm">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
