import { fabricPage, fabricUi, specs } from '../../data/fabric';
import Button from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

const copy = fabricPage.specs;

/** Specifications from data/fabric.ts. A missing value reads "From datasheet". */
function Cell({ value }: { value: string | null }) {
  return value ? <>{value}</> : <span className="text-muted italic">{fabricUi.fromDatasheet}</span>;
}

export default function FabricSpecs() {
  return (
    <Section id="specs" labelledBy="specs-title" tone="white">
      <SectionHeading id="specs-title" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <Reveal className="mt-10">
        <div
          role="region"
          aria-label={copy.caption}
          // Scrollable region must be keyboard-focusable (WCAG 2.1.1).
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="rounded-card border-line overflow-x-auto border"
        >
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <caption className="sr-only">{copy.caption}</caption>
            <thead>
              <tr className="bg-mist text-navy">
                <th scope="col" className="w-[40%] px-5 py-3.5 font-semibold">
                  {copy.property}
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  {copy.value}
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  {copy.standard}
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((s) => (
                <tr key={s.property} className="border-line text-navy border-t">
                  <th scope="row" className="px-5 py-3.5 font-semibold">
                    {s.property}
                  </th>
                  <td className="px-5 py-3.5">
                    <Cell value={s.value} />
                  </td>
                  <td className="px-5 py-3.5">
                    <Cell value={s.standard} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal className="mt-8">
        <Button href={copy.cta.href} arrow>
          {copy.cta.label}
        </Button>
      </Reveal>
    </Section>
  );
}
