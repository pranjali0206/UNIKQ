import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { hero } from '../../data/site';
import { useBannerCarousel } from '../../hooks/useBannerCarousel';
import { clipRise, EASE, fadeUp, staggerParent } from '../../lib/motion';
import { useReady } from '../../lib/preload';
import Button from '../ui/Button';
import CurveDivider from '../ui/CurveDivider';
import Magnetic from '../ui/Magnetic';
import SplitText from '../ui/SplitText';
import { BannerQuote, BannerSlides } from './HeroBanners';

export default function Hero() {
  const ready = useReady();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const onScreen = useInView(sectionRef, { amount: 0.2 });
  const carousel = useBannerCarousel(ready && onScreen);

  // Pointer parallax on the banners (mouse only).
  const px = useSpring(0, { stiffness: 60, damping: 20 });
  const py = useSpring(0, { stiffness: 60, damping: 20 });
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * -16);
    py.set(((e.clientY - r.top) / r.height - 0.5) * -10);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  // Scroll parallax: the banners drift slower than the page.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);

  const state = ready ? 'show' : 'hidden';

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="surface-navy relative overflow-hidden pt-[var(--nav-h)]"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Banner backdrop: scroll and pointer parallax, revealed by an upward wipe. */}
      <motion.div className="absolute inset-0" style={{ y: scrollY }}>
        <motion.div className="absolute -inset-6" style={{ x: px, y: py }}>
          <BannerSlides carousel={carousel} />
        </motion.div>
      </motion.div>
      {/* Light navy scrims: dense only behind the text column (left on desktop,
          top on phones) and around the quote corner, so the photo stays clear. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(11_37_69/0.74)_0%,rgb(11_37_69/0.6)_55%,rgb(11_37_69/0.25)_78%,rgb(11_37_69/0.55)_100%)] lg:bg-[radial-gradient(44%_50%_at_86%_26%,rgb(11_37_69/0.58),transparent_72%),linear-gradient(90deg,rgb(11_37_69/0.8)_0%,rgb(11_37_69/0.58)_34%,rgb(11_37_69/0.12)_62%,rgb(11_37_69/0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="from-navy/45 pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent"
      />
      <motion.div
        aria-hidden="true"
        className="bg-navy absolute inset-0 origin-top"
        initial={{ scaleY: reduce ? 0 : 1 }}
        animate={{ scaleY: ready ? 0 : 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
      />

      <div className="container-site relative grid gap-10 pt-12 pb-28 lg:min-h-[min(780px,calc(100svh-var(--nav-h)))] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-14 lg:pt-24 lg:pb-36">
        <div className="lg:self-center">
          <motion.p
            className="text-eyebrow text-paper/90 text-legible flex items-center gap-3"
            initial={reduce ? false : 'hidden'}
            animate={state}
            variants={fadeUp}
          >
            <span aria-hidden="true" className="bg-sky h-0.5 w-6 rounded-full" />
            {hero.eyebrow}
          </motion.p>

          <SplitText
            as="h1"
            id="hero-title"
            play={ready}
            delayMs={120}
            className="text-h1 text-paper text-legible mt-5 max-w-[15ch]"
            segments={[{ text: hero.titleLead }, { text: hero.titleAccent, className: 'text-sky' }]}
          />

          <motion.div
            initial={reduce ? false : 'hidden'}
            animate={state}
            variants={staggerParent(0.45)}
          >
            <motion.p
              variants={fadeUp}
              className="text-lede text-paper/90 text-legible mt-6 max-w-[52ch]"
            >
              {hero.body}
            </motion.p>

            <motion.div variants={clipRise} className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Button href={hero.primary.href} arrow>
                  {hero.primary.label}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href={hero.secondary.href} variant="ghost-dark">
                  {hero.secondary.label}
                </Button>
              </Magnetic>
            </motion.div>

            <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-pill border-paper/20 bg-navy/50 text-on-navy-muted inline-flex min-h-9 items-center gap-2 border px-3.5 text-sm font-semibold backdrop-blur-sm"
                >
                  <Check aria-hidden="true" className="text-sky size-4" strokeWidth={2.5} />
                  {chip}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        <motion.div
          className="w-full max-w-[400px] justify-self-end lg:mt-2"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
        >
          <BannerQuote carousel={carousel} />
        </motion.div>
      </div>

      <CurveDivider className="text-paper" />
    </section>
  );
}
