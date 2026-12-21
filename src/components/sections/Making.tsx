import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { making, makingStages } from '../../data/making';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import SplitText from '../ui/SplitText';
import MakingMosaicTile from './MakingMosaicTile';
import MakingTile from './MakingTile';

/**
 * Desktop: one full-bleed mosaic, one tile open at a time (hovered, keyboard-focused
 * or, on a touch screen this wide, tapped).
 */
function Mosaic() {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.15 });
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [tapped, setTapped] = useState<number | null>(null);
  const active = hovered ?? focused ?? tapped;

  return (
    <div
      ref={ref}
      className="making-mosaic"
      data-entered={entered || undefined}
      data-busy={active !== null || undefined}
    >
      {makingStages.map((stage, i) => (
        <MakingMosaicTile
          key={stage.id}
          stage={stage}
          index={i}
          active={active === i}
          onHover={setHovered}
          onFocusChange={setFocused}
          onTap={setTapped}
        />
      ))}
    </div>
  );
}

/**
 * "Engineered at every stage": four photos, from yarn to workshop. A hover mosaic
 * from 1024px; below that, whole photos with their words always open underneath.
 */
export default function Making() {
  const desktop = useMediaQuery('(min-width: 1024px)');

  return (
    <section id="making" aria-labelledby="making-title" className="making bg-paper">
      <div className="container-site grid gap-5 pt-[var(--section-pad)] pb-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-x-16 lg:pb-14">
        <div>
          <SplitText
            as="p"
            className="text-eyebrow text-blue"
            segments={[{ text: making.eyebrow }]}
          />
          <SplitText
            id="making-title"
            delayMs={90}
            className="making-title mt-4"
            segments={[
              { text: making.titleLead },
              { text: making.titleAccent, className: 'making-accent' },
            ]}
          />
        </div>
        <SplitText
          as="p"
          delayMs={220}
          className="text-lede text-navy max-w-[52ch] lg:pb-2"
          segments={[{ text: making.intro }]}
        />
      </div>

      {desktop ? (
        <Mosaic />
      ) : (
        <div className="making-grid">
          {makingStages.map((stage, i) => (
            <MakingTile key={stage.id} stage={stage} large={i === 0} />
          ))}
        </div>
      )}
    </section>
  );
}
