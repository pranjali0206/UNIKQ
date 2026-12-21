import { images, textures } from '../../data/images';
import type { ImageEntry } from '../../data/images';
import { footer, site, ui } from '../../data/site';

/** Every free-licence photo on the page, credited once (their licences require it). */
const CREDITS = [
  ...Object.values(images as Record<string, ImageEntry>),
  ...Object.values(textures),
].filter((img) => img.license);
import { homeLink, navLink } from '../../lib/route';
import Logo from '../ui/Logo';
import FooterMesh from './FooterMesh';

export default function Footer() {
  const year = new Date().getFullYear();
  const linkClass =
    'inline-flex min-h-11 items-center gap-2.5 text-on-navy-muted transition-colors hover:text-paper';

  return (
    <footer className="surface-navy relative overflow-hidden pb-24 sm:pb-0">
      <FooterMesh />
      <div className="container-site relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] lg:py-20">
        <div>
          <a href={homeLink('#top')} aria-label={ui.homeLabel} className="inline-block rounded-md">
            <Logo on="dark" />
          </a>
          <p className="text-on-navy-muted mt-5 max-w-[34ch]">{footer.description}</p>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="text-eyebrow text-paper">
            {footer.quickLinksTitle}
          </h2>
          <ul className="mt-3">
            {footer.quickLinks.map((item) => (
              <li key={item.href}>
                <a href={navLink(item.href)} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-eyebrow text-paper">{footer.servicesTitle}</h2>
          <ul className="mt-3">
            {footer.services.map((s) => (
              <li key={s} className="text-on-navy-muted flex min-h-11 items-center">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-paper/10 relative border-t">
        <div className="container-site text-on-navy-muted flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {year} {site.brand} {site.descriptor}. {footer.rights}
          </p>
          {CREDITS.length > 0 && (
            <details className="group sm:max-w-[60%] sm:text-right">
              <summary className="hover:text-paper inline-flex min-h-11 cursor-pointer items-center underline underline-offset-2 sm:min-h-0">
                {footer.photoCredits}
              </summary>
              <p className="mt-2 text-[13px] leading-relaxed">
                {footer.creditVia}{' '}
                {CREDITS.map((img, i) => (
                  <span key={img.file}>
                    <a href={img.source} className="hover:text-paper underline underline-offset-2">
                      {img.photographer}
                    </a>{' '}
                    (
                    <a
                      href={img.licenseUrl}
                      className="hover:text-paper underline underline-offset-2"
                    >
                      {img.license}
                    </a>
                    ){i < CREDITS.length - 1 ? ', ' : '.'}
                  </span>
                ))}
              </p>
            </details>
          )}
        </div>
      </div>
    </footer>
  );
}
