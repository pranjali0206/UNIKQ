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
  body: "Every membrane we raise is woven and coated by SRF, one of India's largest makers of PVC coated fabrics. Meet the house behind the cloth, and the craft that goes into every roll.",
  note: 'Facility and product details as published by SRF.',
};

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
      name: 'Inflatables',
      brand: null,
      description:
        'Coated fabric for advertising inflatables, bouncy structures and promotional forms.',
      image: 'product-02',
    },
    {
      id: '03',
      name: 'Pond Liners / Biofloc / Oil Boom Barriers',
      brand: null,
      description:
        'Liner fabric for farm ponds, water conservation and fish farming, and for floating oil boom barriers.',
      image: 'product-03',
    },
    {
      id: '04',
      name: 'Dynamic Tarpaulins',
      brand: null,
      description: 'Heavy-duty tarpaulin fabric for truck and cargo covers, including defence use.',
      image: 'product-04',
    },
    {
      id: '05',
      name: 'Static Covers',
      brand: 'DURASHIELD TARPS',
      description: 'Cover fabric for grain storage, the brick industry and pandals.',
      image: 'product-05',
    },
    {
      id: '06',
      name: 'Awnings',
      brand: 'FABAWN',
      description: 'Awning fabric for windows, terraces, restaurants and farmhouses.',
      image: 'product-06',
    },
    {
      id: '07',
      name: 'Auto Canopy',
      brand: 'TUFTOP',
      description: 'Canopy fabric for jeeps, SUVs and utility vehicles.',
      image: 'product-07',
    },
    {
      id: '08',
      name: 'Hangar Cover',
      brand: null,
      description: 'Cover fabric for event, exhibition and industrial hangars.',
      image: 'product-08',
    },
    {
      id: '09',
      name: 'Ducting Fabrics',
      brand: null,
      description:
        'Fabric for flexible ducts that carry fresh air through mines, hydro plants and air-conditioning systems.',
      image: 'product-09',
    },
    {
      id: '10',
      name: 'Sports Goods',
      brand: null,
      description: 'Fabric for pitch covers, gym mats and sports flooring.',
      image: 'product-10',
    },
    {
      id: '11',
      name: 'Biogas Membranes',
      brand: null,
      description: 'Membrane fabric for biogas digesters and gas storage balloons.',
      image: 'product-11',
    },
    {
      id: '12',
      name: 'Tank Liners (Food Grade)',
      brand: null,
      description: 'Food-grade liner fabric for water storage tanks.',
      image: 'product-12',
    },
    {
      id: '13',
      name: 'Luxury Tent & Pagodas',
      brand: null,
      description:
        'Fabric for luxury tents and pagodas, used at events, medical camps and relief shelters.',
      image: 'product-13',
    },
    {
      id: '14',
      name: 'Truck Side Curtains',
      brand: null,
      description: 'Printable fabric for truck side curtains.',
      image: 'product-14',
    },
  ] satisfies PartnerProduct[],
};

export const footprint = {
  title: 'Manufacturing footprint',
  location: 'Gummidipoondi, Tamil Nadu',
  locationLabel: 'Location',
  body: 'At Gummidipoondi, SRF makes its fabric from first thread to final finish. Weaving, coating, printing and lacquering all happen on one site, with PVC compounds SRF formulates in-house, so every metre is held to the same exacting standard.',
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
