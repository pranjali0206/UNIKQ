import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';
import SplitText from './SplitText';

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: 'left' | 'center';
  /** 'dark' on a navy band; 'sky' on a cyan band (all navy text). */
  tone?: 'light' | 'dark' | 'sky';
  className?: string;
  /** Decoration rendered right under the title (e.g. a pencil underline). */
  titleMark?: ReactNode;
};

/** Eyebrow, H2 revealed line by line from masks, and an optional lede. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  align = 'left',
  tone = 'light',
  className,
  titleMark,
}: Props) {
  const dark = tone === 'dark';
  const sky = tone === 'sky';
  return (
    <div className={cn('max-w-[640px]', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <Reveal>
          <p
            className={cn(
              'text-eyebrow flex items-center gap-3',
              align === 'center' && 'justify-center',
              dark ? 'text-sky' : sky ? 'text-navy' : 'text-sky-deep',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-0.5 w-6 rounded-full',
                dark ? 'bg-sky' : sky ? 'bg-navy' : 'bg-sky-deep',
              )}
            />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <SplitText
        as="h2"
        id={id}
        segments={[{ text: title }]}
        className={cn('text-h2', eyebrow && 'mt-3', dark ? 'text-paper' : 'text-navy')}
      />
      {titleMark}
      {lede && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'text-lede mt-4',
              dark ? 'text-on-navy-muted' : sky ? 'text-navy' : 'text-muted',
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
