import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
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

  return {
    name: 'unikq-structured-data',
    transformIndexHtml: () => [
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: json(business),
        injectTo: 'head',
      },
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: json(faqPage),
        injectTo: 'head',
      },
    ],
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData()],
  build: {
    // The 3D scene chunk (three.js + R3F, ~254 kB gzip) is loaded lazily, only when
    // the "How it works" section nears the viewport; the entry is ~170 kB gzip.
    // The default 500 kB (minified) warning is raised so these known sizes build clean.
    chunkSizeWarningLimit: 1000,
  },
});
