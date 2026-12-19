import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { navItems } from '../../data/nav';
import { ui } from '../../data/site';
import { cn } from '../../lib/cn';
import { EASE } from '../../lib/motion';
import { homeLink, isHomePage, navLink } from '../../lib/route';
import { lockScroll } from '../../lib/smoothScroll';
import Button from '../ui/Button';

type Props = {
  open: boolean;
  active: string | null;
  /** returnFocus: true when closed by Escape (focus goes back to the toggle). */
  onClose: (returnFocus: boolean) => void;
};

/** Slide-down menu below 1024px. Escape closes, focus returns, body scroll locked. */
export default function MobileMenu({ open, active, onClose }: Props) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose(true);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="border-line bg-paper/97 absolute inset-x-0 top-[60px] h-[calc(100dvh-60px)] overflow-y-auto border-t backdrop-blur-md lg:hidden"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <nav aria-label={ui.mobileNav} className="container-site py-6">
            <ul className="divide-line divide-y">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: EASE }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={navLink(item.href)}
                    aria-current={
                      active === item.id ? (isHomePage() ? 'location' : 'page') : undefined
                    }
                    onClick={() => onClose(false)}
                    className={cn(
                      'group font-heading flex min-h-14 items-center justify-between text-xl font-semibold',
                      active === item.id ? 'text-sky-deep' : 'text-navy',
                    )}
                  >
                    {item.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6">
              <Button
                href={homeLink('#contact')}
                arrow
                className="w-full"
                onClick={() => onClose(false)}
              >
                {ui.quoteCta}
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
