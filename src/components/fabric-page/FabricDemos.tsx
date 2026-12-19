import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { fabricPage, specValue } from '../../data/fabric';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

const copy = fabricPage.demos;

type DemoId = (typeof copy.items)[number]['id'];

/** Text added after a demo's line, only when the datasheet value is supplied. */
const extra: Partial<Record<DemoId, string | null>> = {
  flame: specValue(copy.fireSpec),
  pull: specValue(copy.tensileSpec),
};

const art: Record<DemoId, ReactNode> = {
  water: <WaterArt />,
  sun: <SunArt />,
  flame: <FlameArt />,
  pull: <PullArt />,
};

/**
 * Four small looping drawings. Each plays while its card is in view or
 * hovered (CSS animations, transforms and stroke only). Under reduced motion
 * they show a still frame.
 */
export default function FabricDemos() {
  return (
    <Section id="demos" labelledBy="demos-title" tone="white">
      <SectionHeading id="demos-title" eyebrow={copy.eyebrow} title={copy.title} />
      <RevealGroup as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {copy.items.map((item) => (
          <RevealItem as="li" key={item.id}>
            <DemoCard title={item.title} text={item.text} extra={extra[item.id] ?? null}>
              {art[item.id]}
            </DemoCard>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

function DemoCard({
  title,
  text,
  extra,
  children,
}: {
  title: string;
  text: string;
  extra: string | null;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [hover, setHover] = useState(false);
  return (
    <div
      ref={ref}
      className="demo rounded-tile bg-mist flex h-full flex-col p-5"
      data-play={inView || hover || undefined}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div aria-hidden="true" className="rounded-card bg-paper aspect-[4/3] overflow-hidden">
        {children}
      </div>
      <h3 className="text-h3 text-navy mt-5">{title}</h3>
      <p className="text-muted mt-1.5 text-[15px] leading-snug">
        {text}
        {extra && <span className="text-navy font-semibold"> {extra}</span>}
      </p>
    </div>
  );
}

const svgProps = { viewBox: '0 0 240 180', className: 'size-full' } as const;

/** Drops land on a sloped fabric edge, bead, run down and drip off. */
function WaterArt() {
  const drops = [
    { x: 50, delay: '0s' },
    { x: 100, delay: '1.1s' },
    { x: 150, delay: '2.2s' },
  ];
  const slope = (x: number) => 64 + ((x - 20) * 50) / 180;
  return (
    <svg {...svgProps}>
      {/* Dry ground under the fabric */}
      <path d="M20 74 L200 124 L200 160 L20 160 Z" fill="#F3F7FB" />
      <path d="M12 160 H228" stroke="#D6E1EC" strokeWidth="2" />
      <path d="M20 160 V74 M200 160 V124" stroke="#55657C" strokeWidth="2.5" />
      <path
        d="M20 64 L200 114 L200 124 L20 74 Z"
        fill="#CCF4FE"
        stroke="#007A99"
        strokeWidth="1.2"
      />
      {drops.map((d) => (
        <g
          key={d.x}
          className="demo-drop"
          style={
            {
              '--x': `${d.x}px`,
              '--y': `${slope(d.x) - 5}px`,
              animationDelay: d.delay,
            } as CSSProperties
          }
        >
          <path d="M0 -7 C 3 -2, 5 1, 5 3 A5 5 0 0 1 -5 3 C -5 1, -3 -2, 0 -7 Z" fill="#00CCFF" />
        </g>
      ))}
    </svg>
  );
}

/** Rays hit the top of the fabric; soft light glows underneath. */
function SunArt() {
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="demo-soft" cx="0.5" cy="0.2" r="0.7">
          <stop offset="0" stopColor="#CCF4FE" stopOpacity="0.9" />
          <stop offset="1" stopColor="#CCF4FE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="44" cy="34" r="16" fill="#FFC94D" />
      {[0, 1, 2, 3].map((k) => (
        <path
          key={k}
          d={`M${62 + k * 34} ${30 + k * 4} L${92 + k * 34} ${78 - k * 2}`}
          stroke="#FFB020"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="demo-ray"
          style={{ animationDelay: `${k * 0.25}s` }}
        />
      ))}
      <path
        d="M24 92 Q120 66 216 92 L216 100 Q120 74 24 100 Z"
        fill="#FFFFFF"
        stroke="#97A9BE"
        strokeWidth="1.2"
      />
      <ellipse cx="120" cy="138" rx="96" ry="40" fill="url(#demo-soft)" className="demo-glow" />
      <path d="M12 166 H228" stroke="#D6E1EC" strokeWidth="2" />
    </svg>
  );
}

/** A flame touches the fabric edge and dies out; a wisp of smoke rises. */
function FlameArt() {
  return (
    <svg {...svgProps}>
      <path d="M30 70 H196 V82 H30 Z" fill="#FFFFFF" stroke="#97A9BE" strokeWidth="1.2" />
      <path d="M196 70 V82" stroke="#007A99" strokeWidth="2" />
      <g transform="translate(196 122)">
        <g className="demo-flame">
          <path
            d="M0 0 C -14 -10, -12 -28, 0 -44 C 2 -32, 14 -26, 12 -12 C 11 -4, 6 0, 0 0 Z"
            fill="#FF8A3D"
          />
          <path
            d="M0 0 C -6 -6, -5 -16, 1 -24 C 3 -16, 7 -12, 6 -6 C 5 -2, 3 0, 0 0 Z"
            fill="#FFD166"
          />
        </g>
      </g>
      <path
        d="M196 64 C 190 54, 202 46, 196 36 C 190 26, 202 18, 196 8"
        fill="none"
        stroke="#97A9BE"
        strokeWidth="2"
        strokeLinecap="round"
        className="demo-smoke"
      />
      <path d="M150 150 H230" stroke="#D6E1EC" strokeWidth="2" />
      <path d="M190 150 V128 L196 120 L202 128 V150" fill="#D6E1EC" />
    </svg>
  );
}

/** Two arrows pull the woven sheet; a gauge rises. */
function PullArt() {
  return (
    <svg {...svgProps}>
      <defs>
        <pattern id="demo-weave" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#E8EEF5" />
          <path d="M0 1.5H6M0 4.5H6" stroke="#B4C3D3" strokeWidth="0.8" />
          <path d="M1.5 0V6M4.5 0V6" stroke="#C6D2DF" strokeWidth="0.8" />
        </pattern>
      </defs>
      <g className="demo-sheet">
        <rect
          x="72"
          y="36"
          width="96"
          height="56"
          rx="3"
          fill="url(#demo-weave)"
          stroke="#97A9BE"
        />
      </g>
      <g className="demo-arrow-l">
        <path
          d="M66 64 H28 M38 54 L26 64 L38 74"
          fill="none"
          stroke="#007A99"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="demo-arrow-r">
        <path
          d="M174 64 H212 M202 54 L214 64 L202 74"
          fill="none"
          stroke="#007A99"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Gauge */}
      <path
        d="M86 150 A34 34 0 0 1 154 150"
        fill="none"
        stroke="#D6E1EC"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M86 150 A34 34 0 0 1 154 150"
        fill="none"
        stroke="#00CCFF"
        strokeWidth="8"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        className="demo-gauge"
      />
      <g transform="translate(120 150)">
        <path
          d="M0 0 L0 -28"
          stroke="#0B2545"
          strokeWidth="3"
          strokeLinecap="round"
          className="demo-needle"
        />
        <circle r="4" fill="#0B2545" />
      </g>
    </svg>
  );
}
