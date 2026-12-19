import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { sliderUi } from '../../data/fabric';
import { images } from '../../data/images';
import type { ImageKey } from '../../data/images';
import { cn } from '../../lib/cn';
import Photo from '../ui/Photo';

/** Time each slide stays up while the slider plays (ms). */
const AUTO_MS = 5000;
/** Horizontal drag (px) that counts as a swipe. */
const SWIPE_PX = 40;

type Props = {
  slides: ImageKey[];
  /** Names the carousel for assistive tech. */
  label: string;
};

/**
 * Full-width photo slider: 4:5 on phones, 16:10 from 640px. Slides cross-fade
 * with a slow 1.05 → 1 zoom and advance every 5s while in view; hovering or
 * touching holds the current slide, and the pause button stops it. Swipe, the
 * dots and the arrow keys (on any control) change slides. Images after the
 * first load only when their slide is next. Under reduced motion it starts on
 * the first slide, paused, with no zoom.
 */
export default function PhotoSlider({ slides, label }: Props) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const count = slides.length;

  const [index, setIndex] = useState(0);
  // Highest slide reached; that one and the next are mounted.
  const [reach, setReach] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hold, setHold] = useState(false);
  const startX = useRef<number | null>(null);

  const go = (i: number) => {
    const next = (i + count) % count;
    setIndex(next);
    setReach((r) => Math.max(r, next));
  };

  const running = playing && !hold && inView;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const next = (index + 1) % count;
      setIndex(next);
      setReach((r) => Math.max(r, next));
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [running, index, count]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(index + 1);
    else if (e.key === 'ArrowLeft') go(index - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(count - 1);
    else return;
    e.preventDefault();
  };

  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX;
    if (e.pointerType !== 'mouse') setHold(true);
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current !== null) {
      const dx = e.clientX - startX.current;
      if (Math.abs(dx) > SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
    }
    startX.current = null;
    if (e.pointerType !== 'mouse') setHold(false);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
    >
      <div
        className="bg-navy relative aspect-[4/5] max-h-[88svh] w-full touch-pan-y overflow-hidden select-none sm:aspect-[16/10]"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setHold(false);
          startX.current = null;
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null;
          setHold(false);
        }}
      >
        <div aria-live={running ? 'off' : 'polite'}>
          {slides.map((key, i) => {
            const active = i === index;
            const mounted = i <= reach + 1 && (i === 0 || inView || i <= reach);
            return (
              <div
                key={key}
                role="group"
                aria-roledescription="slide"
                aria-label={sliderUi.slide(i + 1, count, images[key].alt)}
                aria-hidden={!active}
                className={cn(
                  'absolute inset-0 transition-opacity duration-[1200ms] ease-out',
                  active ? 'z-[1] opacity-100' : 'opacity-0',
                )}
              >
                {mounted && (
                  <Photo
                    image={key}
                    sizes="100vw"
                    placeholderChip={sliderUi.illustrative}
                    className="size-full"
                    mediaClassName={cn(
                      !reduce && 'transition-transform duration-[6000ms] ease-out',
                      active || reduce ? 'scale-100' : 'scale-105',
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Dots and pause in one pill; higher on phones so they clear the image chip. */}
        <div className="absolute inset-x-0 bottom-14 z-[2] flex justify-center sm:bottom-4">
          <div className="bg-navy/55 flex items-center rounded-full px-1 backdrop-blur-sm">
            {slides.map((key, i) => (
              <button
                key={key}
                type="button"
                onClick={() => go(i)}
                onKeyDown={onKeyDown}
                aria-label={sliderUi.goTo(i + 1)}
                aria-current={i === index ? 'true' : undefined}
                className="group grid h-9 w-8 cursor-pointer place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'block h-2 w-5 rounded-full transition-transform duration-300',
                    i === index
                      ? 'bg-sky scale-x-100'
                      : 'bg-paper/70 group-hover:bg-paper scale-x-[0.4]',
                  )}
                />
              </button>
            ))}
            <span aria-hidden="true" className="bg-paper/30 mx-0.5 h-4 w-px" />
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              onKeyDown={onKeyDown}
              aria-label={playing ? sliderUi.pause : sliderUi.play}
              className="text-paper hover:text-sky grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors"
            >
              {playing ? (
                <Pause aria-hidden="true" className="size-4" strokeWidth={2.5} />
              ) : (
                <Play aria-hidden="true" className="size-4" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
