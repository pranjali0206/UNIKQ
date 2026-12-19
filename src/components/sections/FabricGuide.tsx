import { Info } from 'lucide-react';
import { useState } from 'react';
import { defaultFabric, fabricSection, fabrics } from '../../data/fabrics';
import type { FabricId } from '../../data/fabrics';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import FabricTable from './FabricTable';
import FabricTabs from './FabricTabs';

export default function FabricGuide() {
  const [selected, setSelected] = useState<FabricId>(defaultFabric);
  const active = fabrics.find((f) => f.id === selected) ?? fabrics[0];

  return (
    // On the /fabric page ("Which fabric to choose"). The homepage's #fabric is now the preview.
    <Section id="compare" labelledBy="compare-title" tone="mist">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="compare-title"
          eyebrow={fabricSection.eyebrow}
          title={fabricSection.title}
          lede={fabricSection.lede}
        />
        <Reveal>
          <FabricTabs
            fabrics={fabrics}
            selected={selected}
            onSelect={setSelected}
            label={fabricSection.tabsLabel}
          />
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <FabricTable fabrics={fabrics} selected={selected} />
      </Reveal>

      <Reveal className="mt-6">
        <div className="rounded-card border-sky-deep bg-paper flex gap-4 border p-5">
          <Info
            aria-hidden="true"
            className="text-sky-deep mt-0.5 size-5 shrink-0"
            strokeWidth={2}
          />
          {/* All three callouts share one grid cell, so cross-fading never changes height. */}
          <div className="grid" aria-hidden="true">
            {fabrics.map((f) => (
              <p
                key={f.id}
                className={cn(
                  'text-navy col-start-1 row-start-1 font-semibold transition-opacity duration-500',
                  f.id === selected ? 'opacity-100' : 'opacity-0',
                )}
              >
                {f.callout}
              </p>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {active.callout}
          </p>
        </div>
        <p className="text-muted mt-4 text-sm">{fabricSection.note}</p>
      </Reveal>
    </Section>
  );
}
