import { useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';

/**
 * 3D tilt toward the cursor, up to `max` degrees. Mouse only; off under reduced motion.
 * Spread `handlers` on the element and `style` on a motion element.
 */
export function useTilt<T extends HTMLElement>(max = 7) {
  const reduce = useReducedMotion();
  const spring = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const onPointerMove = (e: PointerEvent<T>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * 2 * max);
    rotateX.set(-py * 2 * max);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return {
    style: { rotateX, rotateY, transformPerspective: 900 },
    handlers: { onPointerMove, onPointerLeave },
  };
}
