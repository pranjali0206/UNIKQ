import { Menu, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { navItems } from '../../data/nav';
import { ui } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolledPast } from '../../hooks/useScrollProgress';
import { cn } from '../../lib/cn';
import { homeLink, isHomePage, navLink } from '../../lib/route';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import MobileMenu from './MobileMenu';

// Only in-page links take part in the scroll spy; the Fabric link opens /fabric.
const sectionIds = navItems.filter((n) => n.href.startsWith('#')).map((n) => n.id);

/**
 * Fixed bar, white at 92% with blur. After 12px of scroll it compacts from 72px
 * to 60px and gains a border and shadow. The compaction is a transform on the
 * background layer and content row, so nothing below ever shifts.
 */
export default function Navbar() {
  const compact = useScrolledPast(12);
  const onHome = isHomePage();
  const sectionActive = useActiveSection(sectionIds);
  // Away from the homepage, the fabric link marks the current page.
  const active = onHome ? sectionActive : 'fabric';
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={cn(
          'bg-paper/92 absolute inset-x-0 top-0 h-[72px] origin-top backdrop-blur-md',
          'border-b transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-reveal)]',
          compact || open
            ? 'border-line shadow-soft scale-y-[0.8333]'
            : 'border-transparent shadow-none',
        )}
      />

      <div
        className={cn(
          'container-site relative flex h-[72px] items-center justify-between gap-4',
          'transition-transform duration-300 ease-[var(--ease-reveal)]',
          (compact || open) && '-translate-y-[6px]',
        )}
      >
        <a href={homeLink('#top')} aria-label={ui.homeLabel} className="-m-1 rounded-md p-1">
          <Logo />
        </a>

        <nav aria-label={ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-7">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={navLink(item.href)}
                    aria-current={isActive ? (onHome ? 'location' : 'page') : undefined}
                    className="group text-navy relative inline-flex min-h-11 items-center text-[15px] font-semibold"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'bg-sky-deep absolute inset-x-0 bottom-2 h-0.5 origin-left rounded-full',
                        'transition-transform duration-300 ease-[var(--ease-reveal)]',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href={homeLink('#contact')} size="sm">
              {ui.quoteCta}
            </Button>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="text-navy hover:bg-sky-soft grid size-11 place-items-center rounded-full transition-colors lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.menuClose : ui.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden="true" className="size-6" strokeWidth={2} />
            ) : (
              <Menu aria-hidden="true" className="size-6" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      <MobileMenu open={open} active={active} onClose={closeMenu} />
    </header>
  );
}
