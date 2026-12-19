import type { Stat } from '../../data/fabric';
import type { ImageKey } from '../../data/images';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import PhotoSlider from './PhotoSlider';
import StatTiles from './StatTiles';

type Props = {
  id: string;
  copy: {
    eyebrow: string;
    title: string;
    body: string;
    sliderLabel: string;
    slides: ImageKey[];
    stats: Stat[];
    note?: string;
  };
  /** navy: white text on deep blue. sky: navy text on cyan, layout mirrored. */
  tone: 'navy' | 'sky';
};

/**
 * Full-width photo slider over a coloured text band: eyebrow and H2 on one side,
 * the paragraph on the other (swapped when mirrored), fact tiles below.
 */
export default function SliderBand({ id, copy, tone }: Props) {
  const navy = tone === 'navy';
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <PhotoSlider slides={copy.slides} label={copy.sliderLabel} />
      <div className={cn(navy ? 'surface-navy bg-navy text-paper' : 'bg-sky text-navy')}>
        <div className="container-site py-14 sm:py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <SectionHeading
              id={`${id}-title`}
              tone={navy ? 'dark' : 'sky'}
              eyebrow={copy.eyebrow}
              title={copy.title}
              className={cn(!navy && 'lg:order-2')}
            />
            <Reveal delay={0.1} className={cn(!navy && 'lg:order-1')}>
              <p
                className={cn('text-lede max-w-[60ch]', navy ? 'text-on-navy-muted' : 'text-navy')}
              >
                {copy.body}
              </p>
            </Reveal>
          </div>
          {copy.stats.some((s) => s.value !== null) && (
            <Reveal delay={0.15} className="mt-10 lg:mt-12">
              <StatTiles stats={copy.stats} tone={tone} />
            </Reveal>
          )}
          {copy.note && (
            <Reveal delay={0.2}>
              <p
                className={cn(
                  'mt-6 text-[13px] leading-relaxed',
                  navy ? 'text-on-navy-muted' : 'text-navy',
                )}
              >
                {copy.note}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
