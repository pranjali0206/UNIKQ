import { ArrowRight } from 'lucide-react';
import { ui } from '../../data/site';
import { useSectionOnScreen } from '../../hooks/useActiveSection';
import { cn } from '../../lib/cn';
import { homeLink } from '../../lib/route';

/**
 * Fixed "Get free quote" bar below 640px, linking to the form. Hides while the
 * contact section is on screen. (Call and WhatsApp were removed with the
 * contact details.)
 */
export default function MobileActionBar() {
  const contactVisible = useSectionOnScreen('contact');

  return (
    <div
      role="region"
      aria-label={ui.quickActions}
      inert={contactVisible}
      className={cn(
        'border-line bg-paper/95 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 backdrop-blur-md sm:hidden',
        'pb-[max(12px,env(safe-area-inset-bottom))]',
        'transition-transform duration-300 ease-[var(--ease-reveal)]',
        contactVisible ? 'translate-y-full' : 'translate-y-0',
      )}
    >
      <a
        href={homeLink('#contact')}
        className="rounded-pill bg-sky text-navy flex min-h-12 items-center justify-center gap-2 font-bold"
      >
        {ui.quoteCta}
        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
      </a>
    </div>
  );
}
