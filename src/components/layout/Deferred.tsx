import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { releaseNext, useReleased } from '../../lib/deferredMount';

type Props = {
  /** Mount order, starting at 1. */
  order: number;
  children: ReactNode;
};

/**
 * Holds a below-the-fold section back until its turn (see lib/deferredMount).
 * The empty placeholder is a screen tall so the footer never jumps into view
 * while sections are still arriving.
 */
export default function Deferred({ order, children }: Props) {
  const released = useReleased();
  const show = released >= order;

  // Once this slot has committed, let the next one mount in a later task.
  useEffect(() => {
    if (show) releaseNext();
  }, [show]);

  return show ? children : <div aria-hidden="true" className="min-h-svh" />;
}
