import { BugOff, DropletOff, Flame, Sparkles, Sun, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { membraneFeatures as copy } from '../../data/fabric';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

const icons: Record<(typeof copy.items)[number]['icon'], LucideIcon> = {
  lowWick: DropletOff,
  flame: Flame,
  microbe: BugOff,
  uv: Sun,
  clean: Sparkles,
  weld: Zap,
};

/** Six features of the membrane, each with an icon and one plain line. */
export default function MembraneFeatures() {
  return (
    <Section id="features" labelledBy="features-title" tone="white">
      <SectionHeading id="features-title" eyebrow={copy.eyebrow} title={copy.title} />
      <RevealGroup as="ul" className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {copy.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <RevealItem as="li" key={item.title}>
              <div className="rounded-tile border-line bg-mist flex h-full flex-col border p-4 sm:p-6">
                <span className="bg-sky-soft text-sky-deep grid size-11 place-items-center rounded-full">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                </span>
                <h3 className="text-navy font-heading mt-4 text-[17px] leading-tight font-semibold sm:text-[19px]">
                  {item.title}
                </h3>
                <p className="text-muted mt-1.5 text-[14px] leading-snug sm:text-[15px]">
                  {item.text}
                </p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
      <Reveal>
        <p className="text-muted mt-6 text-[13px]">{copy.credit}</p>
      </Reveal>
    </Section>
  );
}
