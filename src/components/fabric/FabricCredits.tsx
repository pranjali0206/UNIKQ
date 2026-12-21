import { credit, fabricUi } from '../../data/fabric';
import { cn } from '../../lib/cn';

/** Two chips: what the membrane is, and who shapes it into structures. */
export default function FabricCredits({ onNavy = false }: { onNavy?: boolean }) {
  const chips = [
    { label: fabricUi.membraneLabel, value: credit.membrane },
    { label: fabricUi.shapedByLabel, value: credit.shapedBy },
  ];
  return (
    <dl className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
      {chips.map((chip) => (
        <div
          key={chip.label}
          className={cn(
            'rounded-card flex flex-col border px-4 py-3',
            onNavy ? 'border-paper/15' : 'border-line bg-paper',
          )}
        >
          <dt
            className={cn(
              'text-[12px] font-semibold',
              onNavy ? 'text-on-navy-muted' : 'text-muted',
            )}
          >
            {chip.label}
          </dt>
          <dd
            className={cn(
              'font-heading text-[15px] font-semibold',
              onNavy ? 'text-paper' : 'text-navy',
            )}
          >
            {chip.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
