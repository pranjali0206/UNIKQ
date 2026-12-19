import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import { resolve } from 'node:path';
import { faq, site } from './src/data/site.ts';
import { products } from './src/data/products.ts';

/**
 * Writes the Organization and FAQPage JSON-LD into index.html at build (and dev)
 * time from src/data, so structured data always matches the page copy.
 */
function structuredData(): Plugin {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${site.brand} ${site.descriptor}`,
    description: `Design, fabrication and installation of tensile fabric structures: ${products
      .map((p) => p.name.toLowerCase())
      .join(', ')}.`,
    image: '/og-image.png',
  };
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  const json = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

  const script = (data: object) => ({
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    children: json(data),
    injectTo: 'head' as const,
  });

  return {
    name: 'unikq-structured-data',
    // The FAQ is on the homepage only; the organisation is on every page.
    transformIndexHtml: (_html, ctx) =>
      ctx.path.endsWith('fabric.html') ? [script(business)] : [script(business), script(faqPage)],
  };
}

/** The site's pages: served path and HTML entry. */
const pages = [
  { path: '/', html: 'index.html' },
  { path: '/fabric', html: 'fabric.html' },
];

/**
 * Adds each page's canonical link, and, with SITE_URL set (for example
 * SITE_URL=https://www.example.com npm run build), makes it absolute and writes
 * sitemap.xml listing every page. Without SITE_URL the canonical stays
 * root-relative and no sitemap is written, because a sitemap needs absolute URLs.
 */
function siteUrls(): Plugin {
  const base = (process.env.SITE_URL ?? '').replace(/\/$/, '');
  return {
    name: 'unikq-site-urls',
    transformIndexHtml: (_html, ctx) => {
      const page = pages.find((p) => ctx.path.endsWith(p.html)) ?? pages[0];
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: base + page.path }, injectTo: 'head' },
      ];
    },
    generateBundle() {
      if (!base) return;
      const urls = pages.map((p) => `  <url><loc>${base}${p.path}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData(), siteUrls()],
  build: {
    // Two pages: the homepage and /fabric (its own entry, so the homepage never loads it).
    rolldownOptions: {
      input: Object.fromEntries(
        pages.map((p) => [p.html.replace('.html', ''), resolve(import.meta.dirname, p.html)]),
      ),
    },
    // The 3D scene chunk (three.js + R3F, ~254 kB gzip) is loaded lazily, only when
    // the "How it works" section nears the viewport; the entry is ~170 kB gzip.
    // The default 500 kB (minified) warning is raised so these known sizes build clean.
    chunkSizeWarningLimit: 1000,
  },
});
