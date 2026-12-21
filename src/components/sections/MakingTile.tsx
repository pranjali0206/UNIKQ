import { useInView } from 'framer-motion';
import { ArrowRight, Spool } from 'lucide-react';
import { useRef, useState } from 'react';
import { makingImage, makingSrcSet } from '../../data/making';
import type { MakingStage } from '../../data/making';

type Props = {
  stage: MakingStage;
  /** The opening stage: bigger title and an icon. */
  large: boolean;
};

/**
 * One stage on phones and tablets (below 1024px): a link to its section on /fabric. The whole photo, with nothing over
 * it, then the words on a coloured panel. The panel plays its entrance once, when
 * it scrolls into view, and stays open (.making-* in index.css, data-shown).
 */
export default function MakingTile({ stage, large }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const shown = useInView(panel, { once: true, amount: 0.15 });
  // The small sizes may be missing for a new photo: try the main file, then go navy.
  const [source, setSource] = useState<'set' | 'single' | 'missing'>('set');

  return (
    <a
      href={stage.href}
      className="making-tile"
      data-shown={shown || undefined}
      data-wash={stage.wash}
      aria-labelledby={`making-${stage.id}`}
      aria-describedby={`making-${stage.id}-text`}
    >
      <div className="making-media">
        {source !== 'missing' && (
          <img
            src={stage.image}
            srcSet={source === 'set' ? makingSrcSet(stage.image) : undefined}
            sizes={source === 'set' ? '(min-width: 768px) 50vw, 100vw' : undefined}
            alt={stage.alt}
            width={makingImage.width}
            height={makingImage.height}
            loading={large ? 'eager' : 'lazy'}
            decoding="async"
            className="making-photo"
            onError={() => setSource((s) => (s === 'set' ? 'single' : 'missing'))}
          />
        )}
      </div>

      <div ref={panel} className="making-panel">
        <div aria-hidden="true" className="making-colour" />
        <div aria-hidden="true" className="making-top">
          <span className="making-number">{stage.number}</span>
          {large && <Spool className="size-7" strokeWidth={1.5} />}
        </div>
        <span aria-hidden="true" className="making-line" />
        <h3 id={`making-${stage.id}`} className={large ? 'making-h3-large' : 'making-h3'}>
          {stage.title}
        </h3>
        <p id={`making-${stage.id}-text`} className="making-text">
          {stage.text}
        </p>
        <div className="making-foot">
          <span className="making-tag">{stage.tag}</span>
          <span aria-hidden="true" className="making-more">
            <span className="making-arrow">
              <ArrowRight className="size-5" strokeWidth={2.25} />
            </span>
          </span>
        </div>
      </div>
    </a>
  );
}
