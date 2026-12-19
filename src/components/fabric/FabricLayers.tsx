import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { fabricUi, layers } from '../../data/fabric';
import type { LayerId } from '../../data/fabric';
import { fabricLayersImage as photo } from '../../data/images';
import { cn } from '../../lib/cn';

type Props = {
  /** 0 to 1 as the section scrolls in; a plain 1 shows it settled. */
  openness: MotionValue<number> | number;
  activeId: LayerId;
  onSelect: (id: LayerId) => void;
};

/**
 * The membrane cutaway photo, blended into the navy with `lighten` so only
 * the bright layers show (its own dark backdrop drops away), with one
 * numbered marker per layer. From sm up
 * the markers sit on the photo, at the left end of each layer, and the
 * selected one draws a cyan leader into its layer. On phones the layers are
 * too close together, so the same seven buttons sit in a row under the photo.
 * One tab stop for the group; arrow keys, Home and End move between layers.
 */
export default function FabricLayers({ openness, activeId, onSelect }: Props) {
  const still = useMotionValue(1);
  const o = typeof openness === 'number' ? still : openness;
  const opacity = useTransform(o, [0, 1], [0.35, 1]);
  const scale = useTransform(o, [0, 1], [0.94, 1]);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    layers.findIndex((l) => l.id === activeId),
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = layers.length - 1;
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? Math.min(last, i + 1)
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? Math.max(0, i - 1)
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    onSelect(layers[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="relative">
      <motion.div
        style={{ opacity, scale }}
        className="relative aspect-[16/9] w-full origin-left mix-blend-lighten"
      >
        <img
          src={photo.files[photo.files.length - 1].src}
          srcSet={photo.files.map((f) => `${f.src} ${f.width}w`).join(', ')}
          sizes="(min-width: 1024px) 700px, 100vw"
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="layers-photo size-full object-cover"
        />
      </motion.div>

      <ul
        role="group"
        aria-label={fabricUi.fanLabel}
        className="mt-4 flex justify-between gap-1 sm:pointer-events-none sm:absolute sm:inset-0 sm:mt-0 sm:block"
      >
        {layers.map((l, i) => {
          const active = l.id === activeId;
          return (
            <li
              key={l.id}
              className="sm:absolute sm:left-[0.5%] sm:-translate-y-1/2"
              style={{ top: `${photo.layerY[i]}%` }}
            >
              <button
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                tabIndex={i === activeIndex ? 0 : -1}
                aria-pressed={active}
                aria-label={fabricUi.layerLabel(l)}
                onClick={() => onSelect(l.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'font-heading relative grid size-10 cursor-pointer place-items-center rounded-full border text-[13px] font-semibold tabular-nums transition-[background-color,color,border-color,box-shadow] duration-300 sm:pointer-events-auto sm:size-8 sm:text-[12px]',
                  'focus-visible:outline-paper focus-visible:outline-2 focus-visible:outline-offset-2',
                  active
                    ? 'border-sky bg-sky text-navy shadow-[0_0_0_6px_rgb(0_204_255/0.22),0_0_24px_rgb(0_204_255/0.55)]'
                    : 'border-paper/45 bg-navy/75 text-paper hover:border-sky backdrop-blur-sm',
                )}
              >
                {l.id}
                {/* Leader into the selected layer (on the photo only). */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'bg-sky absolute top-1/2 left-full ml-1 hidden h-0.5 w-[clamp(18px,3vw,36px)] origin-left -translate-y-1/2 rounded-full transition-transform duration-300 sm:block',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
