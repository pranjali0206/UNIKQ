import { useSyncExternalStore } from 'react';

/**
 * Below-the-fold sections mount one at a time, each in its own idle task,
 * instead of all in the first render. Rendering the whole page at once was a
 * single 700 ms main-thread task on a throttled phone, which blocked input
 * and cost most of the Lighthouse performance score. Content is identical
 * once mounted; it just arrives over the first second or so.
 */
let released = 0;
let queued = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getReleased = () => released;
const getServerReleased = () => Number.POSITIVE_INFINITY;

const whenIdle = (cb: () => void) => {
  if (typeof window.requestIdleCallback === 'function')
    window.requestIdleCallback(cb, { timeout: 300 });
  else window.setTimeout(cb, 1);
};

/** Let the next deferred slot mount in its own task. */
export function releaseNext() {
  if (queued || released === Number.POSITIVE_INFINITY) return;
  queued = true;
  whenIdle(() => {
    queued = false;
    released += 1;
    emit();
  });
}

/** Mount every deferred slot now (deep links, in-page navigation). */
export function releaseAll() {
  if (released === Number.POSITIVE_INFINITY) return;
  released = Number.POSITIVE_INFINITY;
  emit();
}

export const isAllReleased = () => released === Number.POSITIVE_INFINITY;

/** How many slots have mounted so far. Changes as sections arrive. */
export function useReleased() {
  return useSyncExternalStore(subscribe, getReleased, getServerReleased);
}
