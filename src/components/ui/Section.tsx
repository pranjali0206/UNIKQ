import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import Container from './Container';

export type SectionTone = 'white' | 'mist' | 'sky-soft' | 'navy';

const toneClass: Record<SectionTone, string> = {
  white: 'bg-paper',
  mist: 'bg-mist',
  // Full-strength sky-soft is too strong for a whole section: 50% over white.
  'sky-soft': 'bg-sky-soft/50',
  navy: 'surface-navy',
};

type Props = {
  id: string;
  labelledBy: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  /** Decorative layers placed behind the container. */
  backdrop?: ReactNode;
  children: ReactNode;
};

export default function Section({
  id,
  labelledBy,
  tone = 'white',
  className,
  containerClassName,
  backdrop,
  children,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('section-pad relative', toneClass[tone], className)}
    >
      {backdrop}
      <Container className={cn('relative', containerClassName)}>{children}</Container>
    </section>
  );
}
