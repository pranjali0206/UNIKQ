import type { ImageKey } from './images';

/**
 * "Our fabric partner": SRF, the maker of the membrane UNIKQ builds with.
 * Facts are as published by SRF (supplied in the brief); the wording is our own.
 * SRF is shown only as the maker of the fabric: no fabrication, installation or
 * other downstream work is credited to it. Nothing here may say or imply that
 * UNIKQ owns the facilities or sells the products.
 */

export type PartnerProduct = {
  id: string;
  name: string;
  /** SRF's brand name for the line, if it has one. */
  brand: string | null;
  description: string;
  image: ImageKey;
  /** Shown as a cyan tag on the row. */
  tag?: string;
  /** Feature chips shown with the description. */
  features?: string[];
};

export const partnerHeader = {
  eyebrow: 'Our fabric partner',
  title: 'Made by SRF, built by UNIKQ',
  body: "Every membrane we shape is woven and coated by SRF, one of India's largest makers of PVC coated fabrics. Meet the house behind the cloth, and the craft that goes into every roll.",
  note: 'Facility and product details as published by SRF.',
};

/** Three lines from SRF's range: the membrane UNIKQ builds with, and two
 * close relatives. SRF makes more; only these are shown. */
export const portfolio = {
  title: "SRF's coated fabric range",
  listLabel: 'Product lines',
  products: [
    {
      id: '01',
      name: 'Tensile Architectural Membranes',
      brand: 'DURATENS',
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
      brand: 'FABAWN',
      description: 'Awning fabric for windows, terraces, restaurants and farmhouses.',
      image: 'product-02',
    },
    {
      id: '03',
      name: 'Luxury Tent & Pagodas',
      brand: null,
      description:
        'Fabric for luxury tents and pagodas, used at events, medical camps and relief shelters.',
      image: 'product-03',
    },
  ] satisfies PartnerProduct[],
};

export const footprint = {
  title: 'Manufacturing footprint',
  body: 'SRF makes its fabric from first thread to final finish. Weaving, coating, printing and lacquering all happen on one site, with PVC compounds SRF formulates in-house, so every metre is held to the same exacting standard.',
  image: 'partner-plant' as ImageKey,
};

export const textile = {
  title: 'Textile, coating and lacquering',
  sliderLabel: 'Weaving, coating and lacquering at SRF',
  slides: ['partner-weaving', 'partner-coating', 'partner-lacquering'] as ImageKey[],
  paragraphs: [
    'The cloth begins as polyester yarn and is woven, coated and finished in-house. The lines run on machinery from Toray in Japan, Dornier in Germany, Picanol in Belgium and Isotex in Italy, including wide-width lines for coating and printing.',
    'The plant can produce around 17 million sq. m of coated fabric a year. It is certified to ISO 9001, ISO 14001 and ISO 45001, and SRF was the first manufacturer to hold a BIS licence for tarpaulin products.',
  ],
  machineryLabel: 'Machinery from',
  machinery: [
    { name: 'Toray', country: 'Japan' },
    { name: 'Dornier', country: 'Germany' },
    { name: 'Picanol', country: 'Belgium' },
    { name: 'Isotex', country: 'Italy' },
  ],
  certificatesLabel: 'Certified to',
  certificates: ['ISO 9001', 'ISO 14001', 'ISO 45001'],
};

export const handover = {
  text: 'SRF crafts the fabric. UNIKQ shapes it into your roof.',
  cta: { label: 'See how we shape it', href: '#shaping' },
};
