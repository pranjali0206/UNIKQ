import { ArrowUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { ui } from '../../data/site';
import { useScrolledPast } from '../../hooks/useScrollProgress';
import { cn } from '../../lib/cn';
import { scrollToHash } from '../../lib/smoothScroll';

/**
 * Bottom-right "Top" button from 640px. Appears after 300px of scroll.
 * (The WhatsApp and Call buttons were removed with the contact details.)
 * The pill shows its icon and opens to reveal its label on hover or
 * keyboard focus; the opening is a clip-path change, so nothing reflows.
 */
const pill =
  'group/pill shadow-lift relative flex h-12 items-center justify-end gap-2.5 rounded-pill pl-5 pr-[14px] text-[15px] font-bold whitespace-nowrap ' +
  '[clip-path:inset(0_0_0_calc(100%-48px)_round_999px)] hover:[clip-path:inset(-6px_round_999px)] focus-visible:[clip-path:inset(-6px_round_999px)] ' +
  'transition-[clip-path,translate] duration-300 ease-[var(--ease-reveal)] hover:-translate-y-0.5';

function Label({ children }: { children: ReactNode }) {
  return (
    <span className="opacity-0 transition-opacity duration-200 group-hover/pill:opacity-100 group-focus-visible/pill:opacity-100">
      {children}
    </span>
  );
}

export default function FloatingActions() {
  const show = useScrolledPast(300);

  return (
    <div
      role="region"
      aria-label={ui.quickActions}
      inert={!show}
      className={cn(
        'fixed right-5 bottom-5 z-40 hidden flex-col items-end gap-2.5 sm:flex lg:right-6 lg:bottom-6',
        'transition-[opacity,translate] duration-300 ease-[var(--ease-reveal)]',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <button
        type="button"
        aria-label={ui.topLabel}
        onClick={() => scrollToHash('#top')}
        className={cn(pill, 'bg-navy text-paper ring-paper/30 ring-1 ring-inset')}
      >
        <Label>{ui.top}</Label>
        <ArrowUp aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.25} />
      </button>
    </div>
  );
}
