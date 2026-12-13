import { contact } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import SketchCanopy from '../ui/SketchCanopy';
import SketchPath from '../ui/SketchPath';
import QuoteForm from './QuoteForm';

// Pencil marks for this section (module constants: SketchPath memoises on them).
const UNDERLINE = ['M4 14 C 70 6, 150 4, 236 9', 'M18 20 C 90 13, 160 12, 226 16'] as const;
const ARROW = ['M8 20 C 60 4, 120 10, 150 52', 'M134 44 L 151 54 L 156 34'] as const;

/** Two strips of translucent "masking tape" holding the form sheet down. */
function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bg-sky/25 border-sky/30 pointer-events-none absolute z-10 h-7 w-24 border-x border-dashed backdrop-blur-[1px] ${className}`}
    />
  );
}

/**
 * Contact, drawn like a page from a sketchbook: graph-paper ground, a pencil
 * drawing of a canopy with dimensions, a hand-drawn underline and arrow, and
 * pencil outlines on the form and its fields.
 */
export default function Contact() {
  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      tone="white"
      className="overflow-hidden"
      backdrop={
        <>
          <div aria-hidden="true" className="bg-blueprint absolute inset-0" />
          <SketchCanopy
            details
            seed={5}
            className="text-navy absolute right-[-80px] bottom-[-10px] w-[760px] max-w-[120vw] opacity-[0.2] lg:right-[-40px] lg:w-[900px]"
          />
          <SketchCanopy
            seed={11}
            className="text-sky-deep absolute top-6 left-[-60px] hidden w-[300px] opacity-[0.16] lg:block"
          />
        </>
      }
      containerClassName="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
    >
      <div className="relative">
        <SectionHeading
          id="contact-title"
          eyebrow={contact.eyebrow}
          title={contact.title}
          lede={contact.lede}
          titleMark={
            <SketchPath
              paths={UNDERLINE}
              viewBox="0 0 240 24"
              strokeWidth={2.2}
              delay={500}
              className="text-sky-deep mt-1 h-6 w-[220px]"
            />
          }
        />
        {/* Desktop: a pencil note and arrow pointing over to the form. */}
        <div aria-hidden="true" className="mt-10 ml-auto hidden w-fit translate-x-[72px] lg:block">
          <p className="text-sky-deep -rotate-6 text-[15px] font-semibold italic">
            {contact.sketchNote}
          </p>
          <SketchPath
            paths={ARROW}
            viewBox="0 0 160 60"
            strokeWidth={1.8}
            delay={300}
            className="text-navy/70 mt-1 ml-6 h-14 w-36"
          />
        </div>
      </div>
      <Reveal className="relative">
        <Tape className="-top-3 left-8 -rotate-6" />
        <Tape className="-top-3 right-10 rotate-[5deg]" />
        <QuoteForm />
      </Reveal>
    </Section>
  );
}
