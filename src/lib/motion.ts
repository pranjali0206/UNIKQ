import type { Transition, Variants } from 'framer-motion';

/** Brand easing: cubic-bezier(.2,.7,.2,1). */
export const EASE = [0.2, 0.7, 0.2, 1] as const;
export const DURATION = { reveal: 0.7, hover: 0.2 } as const;
export const STAGGER = 0.07;
export const REVEAL_RISE = 22;

export const revealTransition: Transition = { duration: DURATION.reveal, ease: EASE };

/** Reveal once, when ~20% of the element is on screen. */
export const VIEWPORT = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: REVEAL_RISE },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

/**
 * Rise behind a clip instead of fading. Used for the hero buttons: colour
 * stays at full contrast through the whole animation (an opacity fade blends
 * the sky button into the navy behind it while it runs). The final inset is
 * negative so focus rings and shadows are never cut off.
 */
export const clipRise: Variants = {
  hidden: { clipPath: 'inset(-24px -24px 100% -24px)', y: REVEAL_RISE },
  show: { clipPath: 'inset(-24px -24px -24px -24px)', y: 0, transition: revealTransition },
};

export const staggerParent = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: STAGGER, delayChildren } },
});
