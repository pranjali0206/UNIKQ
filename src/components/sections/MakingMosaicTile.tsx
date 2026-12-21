import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Spool } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, PointerEvent } from 'react';
import { making, makingImage, makingSrcSet } from '../../data/making';
import type { MakingStage } from '../../data/making';

type Props = {
  stage: MakingStage;
  index: number;
  active: boolean;
  onHover: (index: number | null) => void;
  onFocusChange: (index: number | null) => void;
  onTap: (index: number) => void;
};

/**
 * A photo covers its tile in the 760px mosaic, so it is drawn wider than the
 * tile itself.
 */
const SIZES = ['max(50vw, 1420px)', 'max(50vw, 660px)', 'max(25vw, 800px)', 'max(25vw, 800px)'];

/**
 * One stage of the desktop mosaic: a link to its section on /fabric. At rest it shows
 * the number and title; active, its wash colour sweeps up over the photo and the
 * title rises to make room for the text and tag. All states are in index.css
 * (.making-*), switched by data-active.
 */
export default function MakingMosaicTile({
  stage,
  index,
  active,
  onHover,
  onFocusChange,
  onTap,
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const pointer = useRef('');
  // The small sizes may be missing for a new photo: try the main file, then go navy.
  const [source, setSource] = useState<'set' | 'single' | 'missing'>('set');
  const large = index === 0;

  // How far the title sits below its open position: exactly the height of the
  // hidden text, so it rests at the bottom edge whatever the wrapping.
  useEffect(() => {
    const tile = ref.current;
    const box = details.current;
    if (!tile || !box) return;
    const ro = new ResizeObserver(() => tile.style.setProperty('--rise', `${box.offsetHeight}px`));
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') onHover(index);
  };
  // Touch has no hover: the first tap opens the tile, the next one follows the link.
  const onClick = (e: MouseEvent) => {
    if (pointer.current !== 'touch' || active || reduce) return;
    e.preventDefault();
    onTap(index);
  };

  return (
    <a
      ref={ref}
      href={stage.href}
      className={`making-tile making-${stage.id}`}
      data-active={active || undefined}
      data-wash={stage.wash}
      aria-labelledby={`making-${stage.id}`}
      aria-describedby={`making-${stage.id}-text`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={() => onHover(null)}
      onPointerDown={(e) => {
        pointer.current = e.pointerType;
      }}
      onKeyDown={() => {
        pointer.current = '';
      }}
      onFocus={(e) => {
        if (e.currentTarget.matches(':focus-visible')) onFocusChange(index);
      }}
      onBlur={() => onFocusChange(null)}
      onClick={onClick}
    >
      <div className="making-media">
        {source !== 'missing' && (
          <img
            src={stage.image}
            srcSet={source === 'set' ? makingSrcSet(stage.image) : undefined}
            sizes={source === 'set' ? SIZES[index] : undefined}
            alt={stage.alt}
            width={makingImage.width}
            height={makingImage.height}
            loading={large ? 'eager' : 'lazy'}
            decoding="async"
            className="making-photo"
            style={{ objectPosition: stage.focus }}
            onError={() => setSource((s) => (s === 'set' ? 'single' : 'missing'))}
          />
        )}
      </div>
      <div aria-hidden="true" className="making-shade" />
      <div aria-hidden="true" className="making-wash" />
      <div aria-hidden="true" className="making-top" />

      <span aria-hidden="true" className="making-number">
        {stage.number}
      </span>

      <div className="making-content">
        <div aria-hidden="true" className="making-scrim" />
        <div className="making-head">
          {large && <Spool aria-hidden="true" className="mb-4 size-9" strokeWidth={1.5} />}
          <span aria-hidden="true" className="making-line" />
          <h3 id={`making-${stage.id}`} className={large ? 'making-h3-large' : 'making-h3'}>
            {stage.title}
          </h3>
        </div>
        <div ref={details} className="making-details">
          <p id={`making-${stage.id}-text`} className="making-text">
            {stage.text}
          </p>
          <span className="making-tag">{stage.tag}</span>
        </div>
        {large && (
          <span aria-hidden="true" className="making-more">
            {making.readMore}
            <span className="making-arrow">
              <ArrowRight className="size-5" strokeWidth={2.25} />
            </span>
          </span>
        )}
      </div>

      {!large && (
        <span aria-hidden="true" className="making-arrow making-arrow-corner">
          <ArrowRight className="size-5" strokeWidth={2.25} />
        </span>
      )}
      <div aria-hidden="true" className="making-dim" />
    </a>
  );
}
