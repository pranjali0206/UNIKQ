import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { benefitItems } from '../../data/benefits';
import { images } from '../../data/images';
import type { ImageEntry } from '../../data/images';
import { benefits as copy } from '../../data/site';
import { cn } from '../../lib/cn';
import { EASE } from '../../lib/motion';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SplitText from '../ui/SplitText';

/* ------------------------------------------------------------------------ */
/* Wheel geometry, in the SVG's 600 x 600 units (centre 300,300).            */
/* Each blade is a band between an outer arc (r 285) and an inner arc        */
/* (r 112). The inner arc is turned 24° clockwise from the outer one, so the */
/* blades swirl like a camera aperture. Neighbouring blades share their side */
/* lines; each side is moved in by half the gap, and the corners rounded.    */
/* ------------------------------------------------------------------------ */

const C = 300;
const R_OUT = 285;
const R_IN = 112;
const TWIST = 24;
const GAP = 10;
const ROUND = 6;
const HUB = 104;
const DISC_AT = 238; // radius of the number discs
const LIFT = { selected: 10, hover: 5 }; // how far a blade slides out

type Pt = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
const polar = (r: number, deg: number): Pt => ({
  x: C + r * Math.cos(rad(deg)),
  y: C + r * Math.sin(rad(deg)),
});
const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
const mul = (a: Pt, k: number): Pt => ({ x: a.x * k, y: a.y * k });
const unit = (a: Pt) => mul(a, 1 / Math.hypot(a.x, a.y));
const angleOf = (p: Pt) => Math.atan2(p.y - C, p.x - C);
const onCircle = (r: number, a: number): Pt => ({ x: C + r * Math.cos(a), y: C + r * Math.sin(a) });

type Line = { p: Pt; dir: Pt };

/** The line p→q moved sideways by d, toward the point `toward`. */
function inset(p: Pt, q: Pt, toward: Pt, d: number): Line {
  const dir = unit(sub(q, p));
  let n = { x: -dir.y, y: dir.x };
  if ((toward.x - p.x) * n.x + (toward.y - p.y) * n.y < 0) n = mul(n, -1);
  return { p: add(p, mul(n, d)), dir };
}

/** Where a line crosses the circle of radius r, nearest to `near`. */
function meet(line: Line, r: number, near: Pt): Pt {
  const f = sub(line.p, { x: C, y: C });
  const b = 2 * (f.x * line.dir.x + f.y * line.dir.y);
  const c = f.x * f.x + f.y * f.y - r * r;
  const root = Math.sqrt(Math.max(0, b * b - 4 * c));
  const [u, v] = [(-b - root) / 2, (-b + root) / 2].map((t) => add(line.p, mul(line.dir, t)));
  return Math.hypot(u.x - near.x, u.y - near.y) < Math.hypot(v.x - near.x, v.y - near.y) ? u : v;
}

type Blade = {
  path: string;
  box: { x: number; y: number; w: number; h: number };
  disc: Pt;
  out: Pt; // unit vector the blade slides along
};

function makeBlade(i: number): Blade {
  const mid = -90 + 60 * i; // blade 01 at the top, then clockwise
  const A = polar(R_OUT, mid - 30);
  const B = polar(R_OUT, mid + 30);
  const D = polar(R_IN, mid + 30 + TWIST);
  const Cc = polar(R_IN, mid - 30 + TWIST);
  const inside = polar((R_OUT + R_IN) / 2, mid + TWIST / 2);
  const trail = inset(Cc, A, inside, GAP / 2);
  const lead = inset(D, B, inside, GAP / 2);
  const a = meet(trail, R_OUT, A);
  const b = meet(lead, R_OUT, B);
  const d = meet(lead, R_IN, D);
  const c = meet(trail, R_IN, Cc);

  // Rounded corners: stop short of each corner and curve through it.
  const s = ROUND;
  const a2 = onCircle(R_OUT, angleOf(a) + s / R_OUT);
  const b1 = onCircle(R_OUT, angleOf(b) - s / R_OUT);
  const b2 = add(b, mul(unit(sub(d, b)), s));
  const d1 = add(d, mul(unit(sub(b, d)), s));
  const d2 = onCircle(R_IN, angleOf(d) - s / R_IN);
  const c1 = onCircle(R_IN, angleOf(c) + s / R_IN);
  const c2 = add(c, mul(unit(sub(a, c)), s));
  const a1 = add(a, mul(unit(sub(c, a)), s));
  const f = (p: Pt) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  const path =
    `M${f(a2)}A${R_OUT} ${R_OUT} 0 0 1 ${f(b1)}Q${f(b)} ${f(b2)}L${f(d1)}` +
    `Q${f(d)} ${f(d2)}A${R_IN} ${R_IN} 0 0 0 ${f(c1)}Q${f(c)} ${f(c2)}L${f(a1)}Q${f(a)} ${f(a2)}Z`;

  // Bounding box: the four corners plus the outer arc between them.
  const pts = [a, b, c, d];
  const sweep = (angleOf(b) - angleOf(a) + 2 * Math.PI) % (2 * Math.PI);
  for (let k = 1; k < 24; k++) pts.push(onCircle(R_OUT, angleOf(a) + (sweep * k) / 24));
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const box = {
    x: Math.min(...xs),
    y: Math.min(...ys),
    w: Math.max(...xs) - Math.min(...xs),
    h: Math.max(...ys) - Math.min(...ys),
  };

  // Number disc: on the blade's middle, near its outer edge.
  const t = meet(trail, DISC_AT, polar(DISC_AT, mid - 30));
  const l = meet(lead, DISC_AT, polar(DISC_AT, mid + 30));
  let span = angleOf(l) - angleOf(t);
  if (span < 0) span += 2 * Math.PI;
  const disc = onCircle(DISC_AT, angleOf(t) + span / 2);

  return { path, box, disc, out: unit(sub(polar(1, mid + TWIST / 2), { x: C, y: C })) };
}

const BLADES = benefitItems.map((_, i) => makeBlade(i));
const COUNT = benefitItems.length;
/** The tour moves to the next blade this often (ms). */
const AUTO_MS = 3500;
/** Delay before the first step once the wheel is on screen (ms). */
const FIRST_MS = 1200;

/**
 * Desktop: the six benefits sit around the wheel, each beside its own blade.
 * 01 to 03 down the right (top, upper right, lower right), 06 to 04 down the
 * left. The top and bottom ones lean in toward the wheel, following its curve.
 */
const SIDE: { place: string; left: boolean }[] = [
  { place: 'lg:col-start-3 lg:row-start-1 lg:-translate-x-8', left: false },
  { place: 'lg:col-start-3 lg:row-start-2 lg:translate-x-2', left: false },
  { place: 'lg:col-start-3 lg:row-start-3 lg:-translate-x-8', left: false },
  { place: 'lg:col-start-1 lg:row-start-3 lg:translate-x-8', left: true },
  { place: 'lg:col-start-1 lg:row-start-2 lg:-translate-x-2', left: true },
  { place: 'lg:col-start-1 lg:row-start-1 lg:translate-x-8', left: true },
];

/* ------------------------------------------------------------------------ */

export default function Benefits() {
  const reduce = useReducedMotion() ?? false;
  const uid = useId().replace(/:/g, '');
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const bladeRefs = useRef<(SVGGElement | null)[]>([]);
  const wheelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wheelRef, { once: true, amount: 0.3 });
  const onScreen = useInView(wheelRef, { amount: 0.4 });

  // The tour moves on its own, from blade to blade, while the wheel is on
  // screen: the bright blade travels round and the other five go pale. It
  // does not wait for the mouse (the section is wide, so the pointer is
  // nearly always over it), only for keyboard focus. It stops for good once
  // a benefit is picked, and the button pauses or restarts it. Under reduced
  // motion it starts paused.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hold, setHold] = useState(false);
  const running = playing && !hold && onScreen;
  useEffect(() => {
    if (!running) return;
    // The first step comes soon after the wheel appears; then every AUTO_MS.
    const id = window.setTimeout(
      () => setSelected((cur) => (cur === null ? 0 : (cur + 1) % COUNT)),
      selected === null ? FIRST_MS : AUTO_MS,
    );
    return () => window.clearTimeout(id);
  }, [running, selected]);

  const toggle = (i: number) => {
    setPlaying(false);
    setSelected((cur) => (cur === i ? null : i));
  };

  // Roving focus: one blade is in the tab order, arrow keys move round.
  const focusable = selected ?? 0;
  const onBladeKey = (e: KeyboardEvent<SVGGElement>, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % COUNT;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + COUNT) % COUNT;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = COUNT - 1;
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(i);
      return;
    } else if (e.key === 'Escape') {
      setPlaying(false);
      setSelected(null);
      return;
    }
    if (next === null) return;
    e.preventDefault();
    setPlaying(false);
    setSelected(next);
    bladeRefs.current[next]?.focus();
  };

  const lift = (i: number) =>
    selected === i ? LIFT.selected : hovered === i && !reduce ? LIFT.hover : 0;
  const slide = reduce ? 'none' : `transform 0.35s cubic-bezier(${EASE.join(',')})`;
  const current = selected === null ? null : benefitItems[selected];

  return (
    <Section id="benefits" labelledBy="benefits-title" tone="mist" className="overflow-x-clip">
      <div className="mx-auto max-w-[640px] text-center">
        <Reveal>
          <p className="text-eyebrow text-navy flex items-center justify-center gap-3">
            <span aria-hidden="true" className="bg-sky-deep h-0.5 w-6 rounded-full" />
            {copy.eyebrow}
          </p>
        </Reveal>
        <SplitText
          as="h2"
          id="benefits-title"
          segments={[{ text: copy.title }]}
          className="text-h2 text-navy mt-3"
        />
      </div>

      {/* The wheel: one SVG for the blades and the centre circle, with the
          number discs and the centre text laid over it in HTML so they keep
          their pixel sizes at every wheel size. */}
      <div
        className="mt-10 sm:mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-3 lg:items-center lg:gap-x-10"
        onFocus={(e) => {
          if (e.target.matches(':focus-visible')) setHold(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
        }}
      >
        <div ref={wheelRef} className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <motion.div
            className="@container relative mx-auto aspect-square w-[min(560px,88vw)] lg:w-[min(560px,44vw)]"
            initial={reduce ? false : { opacity: 0, rotate: -24, scale: 0.92 }}
            animate={inView || reduce ? { opacity: 1, rotate: 0, scale: 1 } : undefined}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <svg
              viewBox="0 0 600 600"
              className="absolute inset-0 size-full overflow-visible"
              role="group"
              aria-label={copy.wheelLabel}
              data-active={selected !== null || undefined}
            >
              <defs>
                {BLADES.map((b, i) => (
                  <clipPath key={i} id={`${uid}-blade-${i}`}>
                    <path d={b.path} />
                  </clipPath>
                ))}
              </defs>

              {benefitItems.map((item, i) => {
                const b = BLADES[i];
                const photo: ImageEntry = images[item.photo];
                const k = lift(i);
                return (
                  <g
                    key={item.number}
                    ref={(el) => {
                      bladeRefs.current[i] = el;
                    }}
                    role="button"
                    tabIndex={i === focusable ? 0 : -1}
                    aria-pressed={selected === i}
                    aria-label={`${item.number} ${item.title}`}
                    className="wheel-blade cursor-pointer"
                    style={{
                      transform: `translate(${b.out.x * k}px, ${b.out.y * k}px)`,
                      transition: slide,
                    }}
                    onClick={() => toggle(i)}
                    onKeyDown={(e) => onBladeKey(e, i)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHovered(i);
                    }}
                    onPointerLeave={() => setHovered(null)}
                  >
                    <image
                      href={photo.file}
                      x={b.box.x}
                      y={b.box.y}
                      width={b.box.w}
                      height={b.box.h}
                      preserveAspectRatio={item.fit ?? 'xMidYMid slice'}
                      clipPath={`url(#${uid}-blade-${i})`}
                    />
                    {/* Pales the blade while another one is active. */}
                    <path d={b.path} className="wheel-veil" />
                    <path d={b.path} className="wheel-ring" />
                    <path d={b.path} className="wheel-focus" />
                  </g>
                );
              })}

              <circle cx={C} cy={C} r={HUB} className="wheel-hub" />
            </svg>

            {/* Number discs, 34px at every size, sliding with their blade. */}
            {benefitItems.map((item, i) => {
              const b = BLADES[i];
              const k = lift(i);
              const on = selected === i;
              return (
                <span
                  key={item.number}
                  aria-hidden="true"
                  className={cn(
                    'wheel-disc font-heading text-navy pointer-events-none absolute grid size-[34px] place-items-center rounded-full text-[13px] font-bold',
                    on ? 'bg-sky' : 'bg-paper',
                  )}
                  style={{
                    left: `${(b.disc.x / 6).toFixed(3)}%`,
                    top: `${(b.disc.y / 6).toFixed(3)}%`,
                    transform: `translate(calc(-50% + ${((b.out.x * k) / 6).toFixed(3)}cqi), calc(-50% + ${((b.out.y * k) / 6).toFixed(3)}cqi)) scale(${on ? 1.22 : 1})`,
                    transition: reduce ? 'none' : `${slide}, background-color 0.35s`,
                  }}
                >
                  {item.number}
                </span>
              );
            })}

            {/* Centre text. Read out through the caption below instead. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 grid w-[29%] -translate-x-1/2 -translate-y-1/2 place-items-center text-center"
            >
              <motion.div
                key={selected ?? 'idle'}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {current ? (
                  <>
                    <p className="font-heading text-sky-deep text-[clamp(13px,3.6cqi,20px)] leading-[1.1] font-bold">
                      {current.number}
                    </p>
                    <p className="font-heading text-navy mt-[0.4em] line-clamp-3 text-[clamp(11px,3.22cqi,18px)] leading-[1.18] font-semibold">
                      {current.title}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-heading text-navy text-[clamp(17px,5.4cqi,30px)] leading-[1.1] font-bold">
                      {copy.idleTitle}
                    </p>
                    <p className="text-muted mt-[0.45em] text-[clamp(11px,2.75cqi,15px)] leading-tight">
                      {copy.idleSub}
                    </p>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Anything that moves on its own must be stoppable. */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? copy.pauseLabel : copy.playLabel}
              className="text-navy hover:bg-paper inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors"
            >
              {playing ? (
                <Pause aria-hidden="true" className="text-sky-deep size-4" strokeWidth={2.5} />
              ) : (
                <Play aria-hidden="true" className="text-sky-deep size-4" strokeWidth={2.5} />
              )}
              {playing ? copy.pause : copy.play}
            </button>
          </div>
        </div>

        {/* Caption (phones and tablets): all seven lines share one grid cell,
          so its height never changes. On desktop the benefits around the
          wheel do this job. The live region is what screen readers hear. */}
        <div aria-hidden="true" className="mx-auto mt-6 grid max-w-[520px] text-center lg:hidden">
          {[null, ...benefitItems.map((_, i) => i)].map((i) => (
            <p
              key={i ?? 'idle'}
              className={cn(
                'text-navy col-start-1 row-start-1 text-[18px] leading-snug transition-opacity',
                reduce ? 'duration-0' : 'duration-300',
                selected === i ? 'opacity-100' : 'opacity-0',
              )}
            >
              {i === null ? copy.idleCaption : benefitItems[i].body}
            </p>
          ))}
        </div>
        <p className="sr-only" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          {current ? `${current.number} ${current.title}. ${current.body}` : ''}
        </p>

        {/* All six benefits, always visible. Each one also selects its blade.
          Below the wheel on phones and tablets; around it on desktop, where
          the list's own box gives way (display: contents) so its items sit
          on the grid. Some browsers drop list semantics for display: contents,
          so the role is restated on purpose. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ol
          role="list"
          className="mx-auto mt-10 grid max-w-[1040px] gap-3 sm:grid-cols-2 lg:contents"
        >
          {benefitItems.map((item, i) => (
            <li
              key={item.number}
              className={cn(
                'lg:max-w-[320px] lg:self-center',
                SIDE[i].place,
                SIDE[i].left ? 'lg:justify-self-end' : 'lg:justify-self-start',
              )}
            >
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => toggle(i)}
                className={cn(
                  'focus-visible:outline-sky-deep relative flex h-full w-full cursor-pointer items-start gap-3 overflow-hidden rounded-[16px] p-4 text-left transition-[background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
                  SIDE[i].left && 'lg:flex-row-reverse lg:text-right',
                  selected === i
                    ? 'bg-paper ring-sky-deep shadow-[0_8px_24px_color-mix(in_srgb,var(--color-navy)_10%,transparent)] ring-2'
                    : 'hover:bg-paper/70',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'font-heading text-navy grid size-[34px] shrink-0 place-items-center rounded-full text-[13px] font-bold transition-[background-color,transform] duration-300',
                    selected === i ? 'bg-sky scale-110' : 'bg-sky-soft',
                  )}
                >
                  {item.number}
                </span>
                <span>
                  <span className="font-heading text-navy block text-[16px] leading-snug font-semibold">
                    {item.title}
                  </span>
                  <span className="text-muted mt-1 block text-[15px] leading-snug">
                    {item.body}
                  </span>
                </span>
                {selected === i && running && (
                  <span
                    aria-hidden="true"
                    className="wheel-timer bg-sky absolute inset-x-0 bottom-0 h-[3px] origin-left"
                    style={{ animationDuration: `${AUTO_MS}ms` }}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
