import type { ImageKey } from './images';

/**
 * "Our fabric" block on /fabric: what the membrane is and how such cloth is made.
 * UNIKQ buys the fabric from a specialist mill, which is never named. Do not add the
 * mill's own figures, certificates or machinery: without a name they would read as
 * UNIKQ's claims.
 */

export type PartnerProduct = {
  id: string;
  name: string;
  description: string;
  image: ImageKey;
  /** Shown as a cyan tag on the row. */
  tag?: string;
  /** Feature chips shown with the description. */
  features?: string[];
};

export const partnerHeader = {
  eyebrow: 'Our fabric',
  title: 'The cloth behind every UNIKQ roof',
  body: 'Every membrane we shape starts as a PVC coated fabric, woven, coated and lacquered by a specialist mill. See what goes into the cloth before it becomes your roof.',
};

/** The membrane UNIKQ builds with, and two close relatives. */
export const portfolio = {
  title: 'Coated fabrics and their uses',
  listLabel: 'Fabric types',
  products: [
    {
      id: '01',
      name: 'Tensile Architectural Membranes',
      description:
        'A PVC membrane sealed with a PVDF lacquer, made for the roofs of stadiums, airports, railway stations and canopies.',
      image: 'product-01',
      tag: 'Used by UNIKQ',
      features: [
        'Low wick',
        'Flame retardant',
        'Anti-microbial',
        'UV stabilised',
        'Easy to clean',
        'Direct weldable',
      ],
    },
    {
      id: '02',
      name: 'Awnings',
      description: 'Awning fabric for windows, terraces, restaurants and farmhouses.',
      image: 'product-02',
    },
    {
      id: '03',
      name: 'Luxury Tent & Pagodas',
      description:
        'Fabric for luxury tents and pagodas, used at events, medical camps and relief shelters.',
      image: 'product-03',
    },
  ] satisfies PartnerProduct[],
};

export const footprint = {
  title: 'From first thread to final finish',
  body: 'The fabric is made in stages: weaving, coating, printing and lacquering. Each one adds something the finished roof depends on, from its strength to its colour and clean surface.',
  image: 'partner-plant' as ImageKey,
};

export const textile = {
  title: 'Weaving, coating and lacquering',
  sliderLabel: 'Coating and lacquering the fabric',
  slides: ['partner-coating', 'partner-lacquering'] as ImageKey[],
  paragraphs: [
    'The cloth begins as polyester yarn, woven tight so it can carry tension. PVC is then coated onto both faces, which seals the weave against water and gives the fabric its colour.',
    'A PVDF lacquer goes on last. It is the outer skin: dirt struggles to stick to it, so the roof stays cleaner and is easier to wash.',
  ],
};

export const handover = {
  text: 'The mill weaves the fabric. UNIKQ shapes it into your roof.',
  cta: { label: 'See how we shape it', href: '#shaping' },
};
