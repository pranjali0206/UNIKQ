import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { fabricPage } from '../../data/fabric';
import { EASE } from '../../lib/motion';
import Photo from '../ui/Photo';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

const copy = fabricPage.shape;
type StepId = (typeof copy.steps)[number]['id'];

const LINE = '#FFFFFF';
const FAINT = 'rgb(255 255 255 / 0.35)';
const SKY = '#00CCFF';

/** Navy section: three steps, each with a line drawing that plays once in view. */
export default function FabricShaping() {
  return (
    <Section id="shaping" labelledBy="shaping-title" tone="navy">
      <SectionHeading id="shaping-title" tone="dark" eyebrow={copy.eyebrow} title={copy.title} />
      <RevealGroup as="ol" className="mt-10 grid gap-6 lg:grid-cols-3">
        {copy.steps.map((step, i) => (
          <RevealItem as="li" key={step.id}>
            <Step id={step.id} index={i}>
              <h3 className="text-h3 text-paper mt-5">
                <span className="text-sky mr-2 tabular-nums">0{i + 1}</span>
                {step.title}
              </h3>
              <p className="text-on-navy-muted mt-1.5 text-[15px] leading-snug">{step.text}</p>
              {/* Optional workshop photo, set in data/fabric.ts. */}
              {step.image && (
                <Photo
                  image={step.image}
                  className="rounded-card mt-4 aspect-[4/3]"
                  sizes="(min-width: 1024px) 360px, 90vw"
                />
              )}
            </Step>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

function Step({ id, index, children }: { id: StepId; index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion() ?? false;
  // Under reduced motion every drawing shows its final frame.
  const play = inView || reduce;
  const delay = reduce ? 0 : 0.15 + index * 0.15;
  return (
    <div ref={ref} className="rounded-tile border-paper/15 h-full border p-5">
      <div aria-hidden="true" className="rounded-card bg-paper/5 aspect-[3/2]">
        <svg viewBox="0 0 240 160" className="size-full">
          {id === 'pattern' && <PatternArt play={play} reduce={reduce} delay={delay} />}
          {id === 'weld' && <WeldArt play={play} reduce={reduce} delay={delay} />}
          {id === 'tension' && <TensionArt play={play} reduce={reduce} delay={delay} />}
        </svg>
      </div>
      {children}
    </div>
  );
}

type ArtProps = { play: boolean; reduce: boolean; delay: number };
const t = (reduce: boolean, duration: number, delay: number) =>
  reduce ? { duration: 0 } : { duration, delay, ease: EASE };

/** Curved pattern lines draw onto a flat sheet. */
function PatternArt({ play, reduce, delay }: ArtProps) {
  const lines = [
    'M52 30 C 82 70, 82 100, 52 130',
    'M120 30 C 140 70, 140 100, 120 130',
    'M188 30 C 160 70, 160 100, 188 130',
  ];
  return (
    <>
      <rect
        x="30"
        y="30"
        width="180"
        height="100"
        rx="3"
        fill="none"
        stroke={FAINT}
        strokeWidth="1.5"
      />
      {lines.map((d, k) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke={k === 1 ? SKY : LINE}
          strokeWidth="2"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={t(reduce, 1.1, delay + k * 0.35)}
        />
      ))}
    </>
  );
}

/** Two panels part, come back together, and the seam fuses with a travelling glow. */
function WeldArt({ play, reduce, delay }: ArtProps) {
  const seam = 'M120 30 C 108 62, 132 98, 120 130';
  const apart = reduce ? undefined : { x: [0, -14, -14, 0] };
  const apartR = reduce ? undefined : { x: [0, 14, 14, 0] };
  const sep = { duration: 1.6, delay, times: [0, 0.3, 0.6, 1], ease: EASE };
  return (
    <>
      <motion.path
        d={`M30 30 H120 ${seam.replace('M120 30 ', '')} H30 Z`}
        fill="rgb(255 255 255 / 0.06)"
        stroke={LINE}
        strokeWidth="1.5"
        animate={play ? apart : undefined}
        transition={sep}
      />
      <motion.path
        d={`M210 30 H120 ${seam.replace('M120 30 ', '')} H210 Z`}
        fill="rgb(255 255 255 / 0.06)"
        stroke={LINE}
        strokeWidth="1.5"
        animate={play ? apartR : undefined}
        transition={sep}
      />
      <motion.path
        d={seam}
        fill="none"
        stroke={SKY}
        strokeWidth="4"
        strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 6px rgb(0 204 255 / 0.9))' }}
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={play ? { pathLength: 1 } : undefined}
        transition={t(reduce, 1, delay + 1.6)}
      />
    </>
  );
}

/** The flat sheet lifts on a mast and pulls tight into a canopy. */
function TensionArt({ play, reduce, delay }: ArtProps) {
  const taut =
    'M30 112 C 80 104, 104 40, 120 36 C 136 40, 160 104, 210 112 L210 116 C 160 110, 136 52, 120 48 C 104 52, 80 110, 30 116 Z';
  // The flat sheet uses the same command list as `taut`, so the shape can morph.
  const flatMatched =
    'M30 128 C 80 128, 110 128, 120 128 C 130 128, 160 128, 210 128 L210 132 C 160 132, 130 132, 120 132 C 110 132, 80 132, 30 132 Z';
  return (
    <>
      <path d="M14 140 H226" stroke={FAINT} strokeWidth="1.5" />
      <motion.path
        d="M120 140 V36"
        stroke={LINE}
        strokeWidth="2.5"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={play ? { pathLength: 1 } : undefined}
        transition={t(reduce, 0.8, delay)}
      />
      {['M30 114 L18 140', 'M210 114 L222 140'].map((d) => (
        <motion.path
          key={d}
          d={d}
          stroke={FAINT}
          strokeWidth="1.5"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={t(reduce, 0.4, delay + 1.6)}
        />
      ))}
      <motion.path
        fill="rgb(0 204 255 / 0.18)"
        stroke={SKY}
        strokeWidth="2"
        initial={{ d: reduce ? taut : flatMatched }}
        animate={play ? { d: taut } : undefined}
        transition={t(reduce, 1.2, delay + 0.7)}
      />
    </>
  );
}
