import { useInView, useReducedMotion, useScroll } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { defaultLayer, fabricPreview as copy, fabricUi, layers } from '../../data/fabric';
import type { LayerId } from '../../data/fabric';
import { cn } from '../../lib/cn';
import FabricCredits from '../fabric/FabricCredits';
import FabricFacts from '../fabric/FabricFacts';
import FabricLayers from '../fabric/FabricLayers';
import Button from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

/** The tour moves to the next layer this often (ms). */
const AUTO_MS = 2000;

const nextLayer = (id: LayerId): LayerId => {
  const i = layers.findIndex((l) => l.id === id);
  return layers[(i + 1) % layers.length].id;
};

type Props = {
  /** Section id. The homepage keeps "fabric" for the nav link. */
  id?: string;
  /** /fabric: a bigger photo and card, and no "Explore the fabric" button. */
  large?: boolean;
  /** Background fabric: cyan canvas (homepage) or silver basket weave (/fabric). */
  weave?: 'canvas' | 'basket';
};

/**
 * "What your roof is made of": the membrane cutaway photo settles in as the
 * section scrolls into view, with a numbered marker on each of its seven
 * layers; a detail card names the layer, stepping through them on its own (see
 * the tour below). On the homepage a button leads to
 * /fabric; on /fabric the same section is shown larger, without it.
 */
export default function FabricPreview({ id = 'fabric', large = false, weave = 'canvas' }: Props) {
  const reduce = useReducedMotion() ?? false;
  const photoRef = useRef<HTMLDivElement>(null);

  // The photo opens as it scrolls in, and is fully open once all of it is on screen.
  const { scrollYProgress: openness } = useScroll({
    target: photoRef,
    offset: ['start end', 'end end'],
  });

  // The tour: while the photo is on screen, the card steps 01 to 07 every 2s on
  // its own, then starts over; no scrolling is needed, and scrolling simply moves
  // on to the next section. It starts again from 01 each time the section comes
  // back into view. Picking a layer pauses it there; Play carries on from it.
  // Under reduced motion it starts paused.
  const [shown, setShown] = useState<LayerId>(defaultLayer);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const onScreen = useInView(photoRef, { amount: 0.5 });
  const running = playing && onScreen;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setShown(nextLayer), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [running, shown]);
  // Leaving the screen while playing rewinds the tour to 01 (set during render,
  // the React pattern for state that follows a changed value).
  const [wasOnScreen, setWasOnScreen] = useState(onScreen);
  if (wasOnScreen !== onScreen) {
    setWasOnScreen(onScreen);
    if (!onScreen && playing) setShown(defaultLayer);
  }

  const layer = layers.find((l) => l.id === shown) ?? layers[0];
  const select = (id: LayerId) => {
    setPlaying(false);
    setShown(id);
  };
  const togglePlay = () => setPlaying((p) => !p);

  return (
    <div>
      <Section
        id={id}
        labelledBy={`${id}-title`}
        tone="navy"
        className="isolate overflow-hidden"
        backdrop={
          // Real woven fabric, blended into the navy (textures in data/images.ts).
          <div
            aria-hidden="true"
            className={cn(
              'fabric-weave pointer-events-none absolute inset-0',
              weave === 'basket' && 'fabric-weave--basket',
            )}
          />
        }
      >
        <SectionHeading
          id={`${id}-title`}
          tone="dark"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />

        <div
          className={cn(
            'mt-10 grid items-center gap-10 lg:mt-14 lg:gap-14',
            large ? 'lg:grid-cols-[1.45fr_1fr]' : 'lg:grid-cols-[1.15fr_1fr]',
          )}
        >
          <div ref={photoRef}>
            <FabricLayers openness={reduce ? 1 : openness} activeId={shown} onSelect={select} />
          </div>

          <div className="flex flex-col gap-5">
            <Reveal>
              <div
                className={cn(
                  'border-sky bg-navy-2 rounded-[18px] border p-5',
                  large ? 'sm:p-8' : 'sm:p-6',
                )}
              >
                {/* All seven share one grid cell, so cross-fading never changes height. */}
                <div aria-hidden="true" className="grid">
                  {layers.map((l) => (
                    <div
                      key={l.id}
                      className={cn(
                        'col-start-1 row-start-1 transition-opacity duration-500',
                        l.id === shown ? 'opacity-100' : 'opacity-0',
                      )}
                    >
                      <p className="text-sky text-[13px] font-bold tracking-[0.12em] uppercase">
                        {fabricUi.layerOf(l.id)}
                      </p>
                      <p
                        className={cn(
                          'font-heading text-paper mt-2 leading-tight font-semibold',
                          large ? 'text-[clamp(22px,2.4vw,30px)]' : 'text-[22px]',
                        )}
                      >
                        {l.name}
                      </p>
                      <p
                        className={cn(
                          'text-on-navy-muted mt-2 leading-relaxed',
                          large ? 'text-[17px]' : 'text-[16px]',
                        )}
                      >
                        {l.job}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="sr-only" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
                  {`${fabricUi.layerOf(layer.id)}. ${layer.name}. ${layer.job}`}
                </p>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? fabricUi.pauseLabel : fabricUi.playLabel}
                  className="text-on-navy-muted hover:text-paper mt-3 -ml-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-2 text-sm font-semibold transition-colors"
                >
                  {playing ? (
                    <Pause aria-hidden="true" className="text-sky size-4" strokeWidth={2.5} />
                  ) : (
                    <Play aria-hidden="true" className="text-sky size-4" strokeWidth={2.5} />
                  )}
                  {playing ? fabricUi.pause : fabricUi.play}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <FabricFacts onNavy />
            </Reveal>
            <Reveal delay={0.16}>
              <FabricCredits onNavy />
            </Reveal>
            {!large && (
              <Reveal delay={0.24}>
                <Button href={copy.cta.href} arrow>
                  {copy.cta.label}
                </Button>
              </Reveal>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
