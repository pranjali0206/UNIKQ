import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '../../data/site';
import { logoMarkSvg } from '../../lib/logo';
import { EASE } from '../../lib/motion';
import { markPreloaded } from '../../lib/preload';
import { lockScroll } from '../../lib/smoothScroll';

const DRAW_MS = 1000;
const EXIT_DELAY_S = 1.3;
const FAILSAFE_MS = 3500;

/**
 * Full-screen navy panel. The canopy mark draws itself stroke by stroke, the
 * wordmark fades in, then the panel slides up. Once per session; never under
 * reduced motion (HomePage does not mount it then).
 *
 * Without src/assets/logo-mark.svg there is nothing to draw, soa sky rule
 * draws under the wordmark instead. TODO(logo): add logo-mark.svg.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const markRef = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    markPreloaded();
    onDone();
  };

  // Failsafe: never let the panel block the page, even if an animation stalls.
  useEffect(() => {
    const timer = window.setTimeout(finish, FAILSAFE_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  useEffect(() => {
    const host = markRef.current;
    if (!host || !logoMarkSvg) return;
    const shapes = host.querySelectorAll<SVGGeometryElement>(
      'path, line, polyline, polygon, circle, ellipse',
    );
    shapes.forEach((shape, i) => {
      shape.setAttribute('pathLength', '1');
      shape.style.strokeDasharray = '1';
      shape.style.strokeDashoffset = '1';
      shape.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: DRAW_MS,
        delay: i * 90,
        easing: 'cubic-bezier(.2,.7,.2,1)',
        fill: 'forwards',
      });
    });
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="bg-hero fixed inset-0 z-[90] grid place-items-center"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ delay: EXIT_DELAY_S, duration: 0.8, ease: EASE }}
      onAnimationComplete={finish}
    >
      <div className="flex flex-col items-center">
        {logoMarkSvg && (
          <div
            ref={markRef}
            className="text-paper mb-6 w-28 [&_svg]:h-auto [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: logoMarkSvg }}
          />
        )}
        <motion.p
          className="font-heading text-paper pl-[0.28em] text-[34px] font-semibold tracking-[0.28em]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: logoMarkSvg ? 0.9 : 0.2, duration: 0.7, ease: EASE }}
        >
          {site.brand}
        </motion.p>
        <svg viewBox="0 0 120 4" className="mt-3 h-1 w-[120px]" aria-hidden="true">
          <motion.path
            d="M2 2 H118"
            stroke="var(--color-sky)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.35, duration: DRAW_MS / 1000, ease: EASE }}
          />
        </svg>
        <motion.p
          className="text-on-navy-muted mt-3 pl-[0.32em] text-[11px] font-bold tracking-[0.32em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6, ease: EASE }}
        >
          {site.descriptor}
        </motion.p>
      </div>
    </motion.div>
  );
}
