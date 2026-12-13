import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageCircleQuestion } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { faq as copy } from '../../data/site';
import type { ImageKey } from '../../data/images';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import Photo from '../ui/Photo';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import SketchCanopy from '../ui/SketchCanopy';

/** Four rounded photos in two offset columns that drift at different speeds. */
function Collage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const slow = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const fast = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -50]);

  const column = (keys: [ImageKey, ImageKey], tall: 'first' | 'second') =>
    keys.map((key, i) => (
      <Photo
        key={key}
        image={key}
        sizes="(min-width: 1024px) 260px, 45vw"
        className={cn(
          'rounded-tile shadow-soft',
          (tall === 'first') === (i === 0) ? 'aspect-[4/5]' : 'aspect-[5/4]',
        )}
      />
    ));

  return (
    <div ref={ref} className="relative mx-auto grid max-w-[540px] grid-cols-2 gap-4 sm:gap-5">
      <motion.div style={{ y: slow }} className="flex flex-col gap-4 sm:gap-5">
        {column(['faqOne', 'faqTwo'], 'first')}
      </motion.div>
      <motion.div style={{ y: fast }} className="flex flex-col gap-4 pt-12 sm:gap-5 sm:pt-16">
        {column(['faqThree', 'faqFour'], 'second')}
      </motion.div>
      <span
        aria-hidden="true"
        className="bg-paper shadow-lift text-sky-deep absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full sm:size-24"
      >
        <MessageCircleQuestion className="size-9 sm:size-10" strokeWidth={1.75} />
      </span>
    </div>
  );
}

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const btnId = `faq-btn-${id}`;
  const panelId = `faq-panel-${id}`;
  return (
    <li
      className={cn(
        'rounded-card bg-paper border transition-colors duration-300',
        open ? 'border-sky-deep shadow-soft' : 'border-line',
      )}
    >
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="text-navy flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[17px] font-bold sm:px-6"
        >
          {q}
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-full transition-[rotate,background-color] duration-300 ease-[var(--ease-reveal)]',
              open ? 'bg-sky text-navy rotate-90' : 'bg-sky-soft text-sky-deep',
            )}
          >
            <ArrowRight className="size-4" strokeWidth={2.25} />
          </span>
        </button>
      </h3>
      {/* Height animates via grid rows (0fr to 1fr); closed panels are inert. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-400 ease-[var(--ease-reveal)]',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="text-muted px-5 pb-5 sm:px-6">{a}</p>
        </div>
      </div>
    </li>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <Section
      id="faq"
      labelledBy="faq-title"
      tone="sky-soft"
      className="overflow-hidden"
      backdrop={
        <SketchCanopy
          seed={11}
          className="text-navy absolute right-[-60px] bottom-[-30px] w-[560px] max-w-[90vw] opacity-[0.12] lg:right-[-20px] lg:w-[620px]"
        />
      }
    >
      <SectionHeading id="faq-title" eyebrow={copy.eyebrow} title={copy.title} align="center" />

      <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <Collage />
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-3">
            {copy.items.map((item, i) => (
              <Item
                key={item.q}
                q={item.q}
                a={item.a}
                open={open === i}
                onToggle={() => setOpen((cur) => (cur === i ? -1 : i))}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
