import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, revealTransition, staggerParent, VIEWPORT } from '../../lib/motion';

type Props = { children: ReactNode; className?: string; delay?: number };

/** Fades in and rises 22px once, when scrolled into view. */
export function Reveal({ children, className, delay = 0 }: Props) {
  // Under reduced motion everything is visible from the start.
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? 'show' : 'hidden'}
      whileInView="show"
      viewport={VIEWPORT}
      variants={fadeUp}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its RevealItem children by 70ms. */
export function RevealGroup({
  children,
  className,
  delay = 0,
  as = 'div',
}: Props & { as?: 'div' | 'ul' | 'ol' }) {
  const reduce = useReducedMotion();
  const Tag = as === 'ul' ? motion.ul : as === 'ol' ? motion.ol : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? 'show' : 'hidden'}
      whileInView="show"
      viewport={VIEWPORT}
      variants={staggerParent(delay)}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  );
}

export default Reveal;
