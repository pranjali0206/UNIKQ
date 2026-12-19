import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { articleUi, articles, readMinutes } from '../../data/blog';
import { fabrics } from '../../data/fabrics';
import { blog as copy } from '../../data/site';
import { EASE } from '../../lib/motion';
import { lockScroll, scrollToHash } from '../../lib/smoothScroll';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

type Post = (typeof copy.posts)[number];

/** The card's frame, photo and title grow into the open article (shared layout). */
const GROW = { duration: 0.55, ease: EASE };

/**
 * Articles and guides. Each card opens its article in place: the card grows
 * to fill the screen and the text fades in below its photo. There are no
 * separate article pages. Escape or the close button shrinks it back.
 */
export default function Blog() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const cardButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const open = copy.posts.find((p) => p.slug === openSlug) ?? null;

  const close = (then?: () => void) => {
    const slug = openSlug;
    setOpenSlug(null);
    // Focus goes back to the card that opened the article.
    if (slug) cardButtons.current[slug]?.focus({ preventScroll: true });
    if (then) window.setTimeout(then, 600);
  };

  return (
    <Section id="blog" labelledBy="blog-title" tone="white">
      <SectionHeading id="blog-title" eyebrow={copy.eyebrow} title={copy.title} align="center" />

      {/* Swipeable snap row on phones, three columns from 768px. */}
      <RevealGroup
        as="ul"
        className="-mx-5 mt-10 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:mt-12"
      >
        {copy.posts.map((post) => (
          <RevealItem as="li" key={post.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
            <motion.article
              layoutId={`post-${post.slug}`}
              transition={GROW}
              style={{ borderRadius: 24 }}
              className="group border-line bg-paper hover:shadow-lift relative flex h-full flex-col overflow-hidden border transition-shadow duration-300"
            >
              <motion.div layoutId={`post-photo-${post.slug}`} transition={GROW}>
                <Photo
                  image={post.image}
                  decorative
                  sizes="(min-width: 768px) 380px, 82vw"
                  className="aspect-[16/10]"
                  mediaClassName="transition-transform duration-700 ease-[var(--ease-reveal)] group-hover:scale-[1.06]"
                />
              </motion.div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <motion.h3
                  layoutId={`post-title-${post.slug}`}
                  transition={GROW}
                  className="text-h3 text-navy group-hover:text-sky-deep transition-colors duration-200"
                >
                  {/* The whole card is this one button (its ::after covers the card). */}
                  <button
                    type="button"
                    ref={(el) => {
                      cardButtons.current[post.slug] = el;
                    }}
                    aria-haspopup="dialog"
                    onClick={() => setOpenSlug(post.slug)}
                    className="focus-visible:outline-sky-deep cursor-pointer text-left outline-offset-4 after:absolute after:inset-0 after:content-[''] focus-visible:outline-2"
                  >
                    {post.title}
                  </button>
                </motion.h3>
                <span
                  aria-hidden="true"
                  className="text-navy mt-auto flex items-center gap-3 pt-5 text-[15px] font-semibold"
                >
                  {copy.readMore}
                  <span className="border-sky-deep text-sky-deep group-hover:bg-sky group-hover:text-navy grid size-9 place-items-center rounded-full border transition-colors duration-300">
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      strokeWidth={2.25}
                    />
                  </span>
                </span>
              </div>
            </motion.article>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* In a portal so no transformed ancestor traps the fixed overlay. */}
      {createPortal(
        <AnimatePresence>{open && <OpenArticle post={open} onClose={close} />}</AnimatePresence>,
        document.body,
      )}
    </Section>
  );
}

function OpenArticle({ post, onClose }: { post: Post; onClose: (then?: () => void) => void }) {
  const article = articles[post.slug];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `post-${post.slug}-title`;

  // Lock the page behind, focus the close button, close on Escape.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  useEffect(() => {
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
      // Keep Tab inside the article while it is open.
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex="0"]',
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.45, ease: EASE } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[70]"
    >
      <motion.div
        aria-hidden="true"
        className="bg-navy/50 absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={() => onClose()}
      />
      <motion.article
        layoutId={`post-${post.slug}`}
        layoutScroll
        transition={GROW}
        style={{ borderRadius: 0 }}
        data-lenis-prevent
        className="bg-paper absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        <motion.button
          ref={closeRef}
          type="button"
          onClick={() => onClose()}
          aria-label={articleUi.close}
          {...fadeIn}
          className="bg-paper/90 text-navy hover:bg-sky focus-visible:outline-sky-deep fixed top-4 right-4 z-10 grid size-12 cursor-pointer place-items-center rounded-full shadow-[0_6px_20px_color-mix(in_srgb,var(--color-navy)_22%,transparent)] backdrop-blur transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:top-6 sm:right-6"
        >
          <X aria-hidden="true" className="size-5" strokeWidth={2.25} />
        </motion.button>

        <motion.div layoutId={`post-photo-${post.slug}`} transition={GROW}>
          <Photo
            image={post.image}
            sizes="100vw"
            priority
            className="h-[42vh] min-h-[260px] sm:h-[52vh]"
          />
        </motion.div>

        <div className="mx-auto max-w-[720px] px-5 pt-8 pb-20 sm:px-8 sm:pt-12">
          <motion.p
            {...fadeIn}
            className="text-sky-deep font-heading flex items-center gap-3 text-[13px] font-semibold tracking-[0.14em] uppercase"
          >
            <span aria-hidden="true" className="bg-sky-deep h-0.5 w-6 rounded-full" />
            {article.kind}
            <span aria-hidden="true">·</span>
            <span className="tracking-normal normal-case">
              {articleUi.minRead(readMinutes(article))}
            </span>
          </motion.p>

          <motion.h2
            id={titleId}
            layoutId={`post-title-${post.slug}`}
            transition={GROW}
            className="text-h2 text-navy mt-4"
          >
            {post.title}
          </motion.h2>

          <motion.div {...fadeIn}>
            <p className="text-navy mt-6 text-[19px] leading-relaxed sm:text-[21px]">
              {article.lede}
            </p>

            {article.sections.map((section, i) => (
              <section key={section.heading} className="mt-10">
                <h3 className="text-h3 text-navy">{section.heading}</h3>
                {section.paragraphs.map((text) => (
                  <p
                    key={text.slice(0, 24)}
                    className="text-muted mt-3 text-[17px] leading-relaxed"
                  >
                    {text}
                  </p>
                ))}
                {section.points && (
                  <ul className="mt-4 space-y-3">
                    {section.points.map((point) => (
                      <li
                        key={point.slice(0, 24)}
                        className="text-muted flex gap-3 text-[17px] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-sky mt-[0.6em] size-2 shrink-0 rounded-full"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {article.fabricTableAfter === i && <FabricTable />}
              </section>
            ))}

            {article.related && (
              <p className="mt-10">
                <button
                  type="button"
                  onClick={() => {
                    const href = article.related!.href;
                    // Another page: just go there. Same page: close, then scroll.
                    if (href.startsWith('/')) window.location.assign(href);
                    else onClose(() => scrollToHash(href));
                  }}
                  className="text-sky-deep hover:text-navy focus-visible:outline-sky-deep inline-flex min-h-11 cursor-pointer items-center gap-2 text-[16px] font-semibold underline underline-offset-4 focus-visible:outline-2"
                >
                  {article.related.label}
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
                </button>
              </p>
            )}

            <div className="bg-mist rounded-tile mt-12 p-6 sm:p-8">
              <p className="font-heading text-navy text-[20px] font-semibold">
                {articleUi.ctaTitle}
              </p>
              <p className="text-muted mt-2 text-[16px]">{articleUi.ctaBody}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={() => onClose(() => scrollToHash('#contact'))} arrow>
                  {articleUi.quote}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

/** PVC, PVDF and PTFE compared, from data/fabrics.ts (same as the Fabric guide). */
function FabricTable() {
  const t = articleUi.fabricTable;
  return (
    <div className="border-line mt-6 overflow-x-auto rounded-[16px] border">
      <table className="w-full min-w-[520px] text-left text-[15px]">
        <caption className="text-muted px-4 pt-3 text-left text-[13px]">{t.caption}</caption>
        <thead>
          <tr className="text-navy border-line border-b">
            <th scope="col" className="px-4 py-3 font-semibold">
              {t.fabric}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              {t.lifespan}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              {t.clean}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              {t.fire}
            </th>
          </tr>
        </thead>
        <tbody>
          {fabrics.map((f) => (
            <tr key={f.id} className="border-line text-muted border-b last:border-0">
              <th scope="row" className="text-navy px-4 py-3 font-semibold">
                {f.name}
              </th>
              <td className="px-4 py-3">{f.lifespan}</td>
              <td className="px-4 py-3">{f.clean}</td>
              <td className="px-4 py-3">{f.fire}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
