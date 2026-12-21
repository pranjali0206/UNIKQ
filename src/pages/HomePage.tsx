import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import FloatingActions from '../components/layout/FloatingActions';
import Footer from '../components/layout/Footer';
import MobileActionBar from '../components/layout/MobileActionBar';
import Navbar from '../components/layout/Navbar';
import PinnedHero from '../components/layout/PinnedHero';
import Deferred from '../components/layout/Deferred';
import Preloader from '../components/layout/Preloader';
import ScrollProgress from '../components/layout/ScrollProgress';
import Benefits from '../components/sections/Benefits';
import Blog from '../components/sections/Blog';
import Contact from '../components/sections/Contact';
import FabricPreview from '../components/sections/FabricPreview';
import Faq from '../components/sections/Faq';
import Hero from '../components/sections/Hero';
import Making from '../components/sections/Making';
import Products from '../components/sections/Products';
import WhyUs from '../components/sections/WhyUs';
import CurveDivider from '../components/ui/CurveDivider';
import { ui } from '../data/site';
import { ReadyContext, shouldShowPreloader } from '../lib/preload';
import { releaseNext } from '../lib/deferredMount';
import { interceptAnchorClicks, scrollToHash, startSmoothScroll } from '../lib/smoothScroll';

/** SVG filter that gives outline icons a slightly wobbly, hand-drawn line. */
function HandDrawnFilter() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <filter id="hand-drawn">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="2.2" />
      </filter>
    </svg>
  );
}

/**
 * Owns the preloader state. Kept apart from HomePage so that when the
 * preloader finishes only `ready` consumers re-render, not every section on
 * the page (that full re-render was a 2 s task on a throttled phone).
 */
function ReadyGate({ children }: { children: ReactNode }) {
  const [preloading, setPreloading] = useState(shouldShowPreloader);
  const ready = !preloading;

  // Smooth scrolling starts once the preloader is gone (never under reduced motion).
  useEffect(() => (ready ? startSmoothScroll() : undefined), [ready]);

  return (
    <ReadyContext value={ready}>
      {preloading && <Preloader onDone={() => setPreloading(false)} />}
      {children}
    </ReadyContext>
  );
}

export default function HomePage() {
  useEffect(() => interceptAnchorClicks(), []);

  // Below-the-fold sections mount one per idle task. A deep link (/#faq)
  // mounts them all at once and then scrolls to its target.
  useEffect(() => {
    if (location.hash.length > 1) scrollToHash(location.hash);
    else releaseNext();
  }, []);

  return (
    <ReadyGate>
      <MotionConfig reducedMotion="user">
        <HandDrawnFilter />
        <a href="#main" className="skip-link">
          {ui.skipLink}
        </a>
        <ScrollProgress />
        <Navbar />

        <main id="main">
          <PinnedHero
            hero={<Hero />}
            edge={<CurveDivider className="text-paper" />}
            className="bg-paper"
          >
            <Deferred order={1}>
              <Making />
            </Deferred>
          </PinnedHero>
          <Deferred order={2}>
            <Products />
          </Deferred>
          <Deferred order={3}>
            <Benefits />
          </Deferred>
          <Deferred order={4}>
            <FabricPreview />
          </Deferred>
          <Deferred order={5}>
            <WhyUs />
          </Deferred>
          <Deferred order={6}>
            <Faq />
          </Deferred>
          <Deferred order={7}>
            <Blog />
          </Deferred>
          <Deferred order={8}>
            <Contact />
          </Deferred>
        </main>

        <Deferred order={9}>
          <Footer />
        </Deferred>
        <FloatingActions />
        <MobileActionBar />
      </MotionConfig>
    </ReadyGate>
  );
}
