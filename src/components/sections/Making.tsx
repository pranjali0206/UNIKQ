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
 * "Built to span | BUILT TO LAST": four photos, from yarn to workshop. A hover mosaic
 * from 1024px; below that, whole photos with their words always open underneath.
 */
export default function Making() {
  const desktop = useMediaQuery('(min-width: 1024px)');

  return (
    <section id="making" aria-labelledby="making-title" className="making bg-paper">
      <div className="container-site pt-[var(--section-pad)] pb-10 text-center lg:pb-14">
        <SplitText
          id="making-title"
          className="making-title"
          segments={[
            { text: `${making.titleLead} `, className: 'making-lead' },
            { text: making.titleAccent, className: 'making-accent' },
          ]}
        />
        <SplitText
          as="p"
          delayMs={180}
          className="making-intro"
          segments={making.intro.map((line) => ({ text: `${line} `, className: 'sm:block' }))}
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
