import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { heroBanners } from '../../data/images';
import type { BannerCarousel } from '../../hooks/useBannerCarousel';
import { BANNER_INTERVAL_MS } from '../../hooks/useBannerCarousel';
import { hero } from '../../data/site';
import { cn } from '../../lib/cn';
import { EASE } from '../../lib/motion';

type Carousel = BannerCarousel;

/** Full-bleed banner images, crossfading, with a slow push-in on the current one. */
export function BannerSlides({ carousel }: { carousel: Carousel }) {
  const { index, visited, reduce } = carousel;
  return (
    <div className="absolute inset-0">
      {heroBanners.map((b, i) => {
        const current = i === index;
        return (
          <div
            key={b.id}
            aria-hidden={!current}
            className={cn(
              'absolute inset-0 transition-opacity ease-[var(--ease-reveal)]',
              reduce ? 'duration-0' : 'duration-[1400ms]',
              current ? 'opacity-100' : 'opacity-0',
            )}
          >
            {visited[i] && (
              <img
                src={b.files[b.files.length - 1].src}
                srcSet={b.files.map((f) => `${f.src} ${f.width}w`).join(', ')}
                sizes="100vw"
                alt={b.alt}
                width={b.width}
                height={b.height}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding={i === 0 ? 'sync' : 'async'}
                className={cn(
                  'h-full w-full object-cover',
                  !reduce && 'transition-transform duration-[8000ms] ease-out',
                  !reduce && (current ? 'scale-[1.08]' : 'scale-100'),
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * The current banner's quote, set as plain text in the hero's top-right corner
 * (bottom of the hero on phones). It writes itself in word by word each time
 * the banner changes. Controls: a progress line, grey arrows to step through
 * the photos, and a pause button (anything that changes on its own needs a way
 * to stop it).
 */
export function BannerQuote({ carousel, className }: { carousel: Carousel; className?: string }) {
  const { index, show, paused, setPaused, setHeld, autoplay, reduce } = carousel;
  const b = heroBanners[index];
  const copy = hero.banners;
  const words = b.quote.split(' ');
  // Grey arrows on a navy disc, so they stay visible over the white cloth.
  const arrowClass =
    'bg-navy/70 hover:bg-navy grid size-11 place-items-center rounded-full border border-[#b4bac3]/50 text-[#b4bac3] backdrop-blur-sm transition-colors duration-200';

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={copy.label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      // Keyboard focus only: a tapped button keeps focus and would stop autoplay for good.
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) setHeld(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
      }}
      className={cn('flex flex-col items-end text-right', className)}
    >
      <Quote aria-hidden="true" className="text-sky size-7" strokeWidth={2} />
      <div className="mt-2 min-h-[4.5em] lg:min-h-[3.2em]" aria-live="off">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={b.id}
            className="font-heading text-paper text-legible text-xl leading-snug font-semibold text-balance sm:text-2xl lg:text-[30px]"
            exit={reduce ? undefined : { opacity: 0, y: -6, transition: { duration: 0.35 } }}
          >
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={reduce ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: EASE }}
              >
                {i < words.length - 1 ? `${w} ` : w}
              </motion.span>
            ))}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div aria-hidden="true" className="bg-paper/25 h-0.5 w-24 overflow-hidden rounded-full">
          <span
            key={`${index}-${autoplay}`}
            className={cn(
              'bg-sky block h-full origin-left rounded-full',
              autoplay ? 'banner-progress' : 'scale-x-0',
            )}
            style={{ animationDuration: `${BANNER_INTERVAL_MS}ms` }}
          />
        </div>
        <button
          type="button"
          className={arrowClass}
          aria-label={copy.previous}
          onClick={() => show(index - 1, true)}
        >
          <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          className={arrowClass}
          aria-label={copy.next}
          onClick={() => show(index + 1, true)}
        >
          <ChevronRight aria-hidden="true" className="size-5" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          className="border-paper/40 text-paper hover:bg-paper/15 grid size-11 place-items-center rounded-full border backdrop-blur-sm transition-colors duration-200"
          aria-label={paused ? copy.play : copy.pause}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" strokeWidth={2.25} />
          ) : (
            <Pause aria-hidden="true" className="size-4" strokeWidth={2.25} />
          )}
        </button>
      </div>
    </div>
  );
}
