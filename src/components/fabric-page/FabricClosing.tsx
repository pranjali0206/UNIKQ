import { fabricPage } from '../../data/fabric';
import Button from '../ui/Button';
import { Reveal } from '../ui/Reveal';

const copy = fabricPage.closing;

/** Cyan band, navy text, one navy button to the quote form. */
export default function FabricClosing() {
  return (
    <section aria-labelledby="closing-title" className="bg-sky text-navy">
      <div className="container-site flex flex-col items-start gap-6 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <h2 id="closing-title" className="text-h2 max-w-[22ch]">
            {copy.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Button href={copy.cta.href} variant="navy" arrow>
            {copy.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
