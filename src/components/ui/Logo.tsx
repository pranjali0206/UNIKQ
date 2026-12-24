import { cn } from '../../lib/cn';
import { site } from '../../data/site';
import { logoUrl } from '../../lib/logo';

/**
 * Brand logo. Uses the official SVG from src/assets when present (see lib/logo.ts),
 * otherwise the text wordmark. TODO(logo): add the official SVGs.
 */
type Props = {
  /** Background the logo sits on. */
  on?: 'light' | 'dark';
  showDescriptor?: boolean;
  className?: string;
};

export default function Logo({ on = 'light', showDescriptor = true, className }: Props) {
  const url = logoUrl(on === 'light' ? 'dark' : 'light');

  if (url) {
    return (
      <img
        src={url}
        alt={`${site.brand} ${site.descriptor}`}
        width={150}
        height={48}
        className={cn('h-10 w-auto', className)}
      />
    );
  }

  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-heading text-[22px] font-semibold tracking-[0.28em]',
          on === 'light' ? 'text-navy' : 'text-paper',
        )}
      >
        {site.brand}
      </span>
      {showDescriptor && (
        <span
          className={cn(
            'mt-1.5 flex items-center gap-2 text-[9.5px] font-bold tracking-[0.22em] uppercase',
            on === 'light' ? 'text-muted' : 'text-on-navy-muted',
          )}
        >
          <span
            aria-hidden="true"
            className={cn('h-0.5 w-3 rounded-full', on === 'light' ? 'bg-sky-deep' : 'bg-sky')}
          />
          {site.descriptor}
        </span>
      )}
    </span>
  );
}
