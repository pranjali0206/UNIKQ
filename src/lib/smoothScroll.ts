import Lenis from 'lenis';
import { isAllReleased, releaseAll } from './deferredMount';

let lenis: Lenis | null = null;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Offset so section tops land below the compact navbar. */
const NAV_OFFSET = -60;

export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: false });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Scroll to an in-page target and move focus there for keyboard and screen reader users. */
export function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  // A link can be followed before every section has mounted: mount the rest,
  // then scroll once they are laid out, so the target position is final.
  if (id && id !== 'top' && !isAllReleased()) {
    releaseAll();
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(hash)));
    return;
  }
  const target = id ? document.getElementById(id) : null;
  const top = id === 'top' || !target;

  if (lenis) {
    lenis.scrollTo(top ? 0 : target, { offset: top ? 0 : NAV_OFFSET });
  } else if (top) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  if (target) {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
  if (history.replaceState) history.replaceState(null, '', top ? location.pathname : `#${id}`);
}

/** Route every same-page anchor click through Lenis. */
export function interceptAnchorClicks(): () => void {
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    scrollToHash(href);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
