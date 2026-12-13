import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { CloudRain, Move3d, Waypoints, Wind } from 'lucide-react';
import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { howItWorks as copy } from '../../../data/site';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { cn } from '../../../lib/cn';
import { hasWebGL } from '../../../lib/webgl';
import type { SceneState } from '../../../three/types';
import { Reveal } from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import StaticDiagram from './StaticDiagram';

// three.js and the scene load only when the section nears the viewport.
const TensileScene = lazy(() => import('../../../three/TensileScene'));

type ToggleKey = 'rain' | 'uplift' | 'loadPath';
const toggles: Array<{ key: ToggleKey; label: string; icon: ReactNode }> = [
  { key: 'rain', label: copy.toggles.rain, icon: <CloudRain className="size-4" strokeWidth={2} /> },
  { key: 'uplift', label: copy.toggles.uplift, icon: <Wind className="size-4" strokeWidth={2} /> },
  {
    key: 'loadPath',
    label: copy.toggles.loadPath,
    icon: <Waypoints className="size-4" strokeWidth={2} />,
  },
];

const windText = (v: number) => copy.wind.steps[Math.min(3, Math.floor(v * 4))];

/** Background cross-fade: the light bands either side dissolve into navy as the section arrives. */
function BandFade({ target }: { target: RefObject<HTMLDivElement | null> }) {
  const enter = useScroll({ target, offset: ['start end', 'start 0.55'] }).scrollYProgress;
  const leave = useScroll({ target, offset: ['end 0.45', 'end start'] }).scrollYProgress;
  const mist = useTransform(enter, [0, 1], [1, 0]);
  const white = useTransform(leave, [0, 1], [0, 1]);
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="bg-mist pointer-events-none absolute inset-0"
        style={{ opacity: mist }}
      />
      <motion.div
        aria-hidden="true"
        className="bg-paper pointer-events-none absolute inset-0"
        style={{ opacity: white }}
      />
    </>
  );
}

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const mobile = useMediaQuery('(max-width: 767px)');
  const [state, setState] = useState<SceneState>({
    rain: false,
    uplift: false,
    loadPath: true,
    wind: 0.3,
  });

  const anchorRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const near = useInView(slotRef, { once: true, margin: '600px 0px 600px 0px' });
  const onScreen = useInView(slotRef, { margin: '100px 0px 100px 0px' });

  // Scroll progress through the section turns the model; read by the scene each frame.
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: anchorRef, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v;
  });

  // Probe WebGL only once the model is about to be needed: creating even a
  // throwaway context starts the GPU process, which took several hundred ms
  // on a slow phone when it ran as the section mounted during page load.
  const webgl = useMemo(() => (near ? hasWebGL() : true), [near]);
  const use3D = webgl && !reduce;
  const toggle = (key: ToggleKey) => setState((s) => ({ ...s, [key]: !s[key] }));

  return (
    <Section
      id="how-it-works"
      labelledBy="how-title"
      tone="navy"
      className="overflow-hidden"
      backdrop={
        <>
          <div ref={anchorRef} aria-hidden="true" className="absolute inset-0" />
          {!reduce && <BandFade target={anchorRef} />}
        </>
      }
      containerClassName="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-12"
    >
      <div>
        <SectionHeading
          id="how-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.body}
          tone="dark"
        />

        <Reveal delay={0.2}>
          <div role="group" aria-label={copy.controlsLabel} className="mt-8 flex flex-wrap gap-2.5">
            {toggles.map((t) => {
              const on = state[t.key];
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(t.key)}
                  className={cn(
                    'rounded-pill inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-bold',
                    'transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-0.5',
                    on
                      ? 'border-sky bg-sky text-navy'
                      : 'border-paper/30 text-paper hover:border-paper/70',
                  )}
                >
                  <span aria-hidden="true">{t.icon}</span>
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 max-w-[360px]">
            <div className="flex items-baseline justify-between">
              <label htmlFor="wind-slider" className="text-paper font-bold">
                {copy.wind.label}
              </label>
              <span aria-hidden="true" className="text-sky text-sm font-semibold">
                {windText(state.wind)}
              </span>
            </div>
            <input
              id="wind-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(state.wind * 100)}
              aria-valuetext={windText(state.wind)}
              onChange={(e) => setState((s) => ({ ...s, wind: Number(e.target.value) / 100 }))}
              className="accent-sky mt-2 h-11 w-full cursor-pointer"
            />
            <div
              aria-hidden="true"
              className="text-on-navy-muted flex justify-between text-xs font-semibold"
            >
              <span>{copy.wind.min}</span>
              <span>{copy.wind.max}</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div
          ref={slotRef}
          className="rounded-tile border-paper/10 relative aspect-square w-full overflow-hidden border bg-[radial-gradient(80%_70%_at_70%_20%,rgb(0_204_255/0.22),transparent_70%),linear-gradient(180deg,var(--color-navy-2),var(--color-navy))] sm:aspect-[4/3]"
        >
          {use3D ? (
            <div role="img" aria-label={copy.modelDescription} className="absolute inset-0">
              {near ? (
                <Suspense fallback={<StaticDiagram state={state} />}>
                  <TensileScene
                    state={state}
                    active={onScreen}
                    mobile={mobile}
                    scrollRef={scrollRef}
                  />
                </Suspense>
              ) : (
                <StaticDiagram state={state} />
              )}
            </div>
          ) : (
            <div className="absolute inset-0 p-4 sm:p-8">
              <StaticDiagram state={state} />
            </div>
          )}
        </div>
        {use3D && (
          <p className="text-on-navy-muted mt-3 flex items-center gap-2 text-sm">
            <Move3d aria-hidden="true" className="text-sky size-4" strokeWidth={2} />
            {copy.dragHint}
          </p>
        )}
      </Reveal>
    </Section>
  );
}
