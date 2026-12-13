import { createContext, useContext } from 'react';
import { prefersReducedMotion } from './smoothScroll';

const SESSION_KEY = 'unikq:preloaded';

/** True once the preloader has finished (or was skipped). Hero animations wait for it. */
export const ReadyContext = createContext(true);
export const useReady = () => useContext(ReadyContext);

export function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function markPreloaded() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Storage blocked: the preloader may run again next visit. Harmless.
  }
}
