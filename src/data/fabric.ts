// The fabric feature: the homepage preview (#fabric) and the full page at
// /fabric. All copy for both lives here.
//
// Rules: never invent numbers. A spec stays `null` until the fabric maker's
// datasheet supplies it, and the page then shows "From datasheet". Nothing
// here is copied from the manufacturer's website or brochure; the drawings
// are made fresh in code.

import type { ImageKey } from './images';

export type LayerId = '01' | '02' | '03' | '04' | '05' | '06' | '07';
export type LayerKind = 'lacquer' | 'finish' | 'base' | 'core';

export type Layer = {
  id: LayerId;
  name: string;
  /** One line: what the layer does. */
  job: string;
  kind: LayerKind;
};

/** Outer face (top) to inner face (bottom). */
export const layers: Layer[] = [
  {
    id: '01',
    name: 'PVDF lacquer',
    job: 'The outermost skin. Dirt struggles to stick, so the roof stays cleaner and is easier to wash.',
    kind: 'lacquer',
  },
  {
    id: '02',
    name: 'PVC finish coat',
    job: 'A smooth, sealed surface that gives the fabric its colour and carries the lacquer.',
    kind: 'finish',
  },
  {
    id: '03',
    name: 'PVC base coat',
    job: 'Seals the weave so water cannot pass, and bonds the coating to the cloth.',
    kind: 'base',
  },
  {
    id: '04',
    name: 'Polyester base fabric',
    job: 'The woven core. High-strength polyester yarn carries the tension that holds the roof in shape.',
    kind: 'core',
  },
  {
    id: '05',
    name: 'PVC base coat',
    job: 'The same seal on the underside, protecting the weave from both faces.',
    kind: 'base',
  },
  {
    id: '06',
    name: 'PVC finish coat',
    job: 'A smooth inner surface, the face people see when they look up.',
    kind: 'finish',
  },
  {
    id: '07',
    name: 'PVDF lacquer',
    job: 'A second protective skin that keeps the underside clean.',
    kind: 'lacquer',
  },
];

export const defaultLayer: LayerId = '04';

export const facts = {
  layers: 7,
  sampleWeight: { value: 750, unit: 'g/m²' },
  lacqueredFaces: 2,
} as const;

/** The three fact tiles, shown on the homepage and on /fabric. */
export const factTiles = [
  { value: facts.layers, unit: '', label: 'bonded layers' },
  { value: facts.sampleWeight.value, unit: ` ${facts.sampleWeight.unit}`, label: 'sample weight' },
  { value: facts.lacqueredFaces, unit: '', label: 'lacquered faces' },
] as const;

export type Spec = {
  property: string;
  /** null until the datasheet supplies it. */
  value: string | null;
  /** Test standard, null until supplied. */
  standard: string | null;
};

export const specs: Spec[] = [
  { property: 'Total weight', value: null, standard: null },
  { property: 'Tensile strength (warp / weft)', value: null, standard: null },
  { property: 'Tear strength (warp / weft)', value: null, standard: null },
  { property: 'Adhesion', value: null, standard: null },
  { property: 'Fire behaviour', value: null, standard: null },
  { property: 'Light transmission', value: null, standard: null },
  { property: 'Base fabric', value: null, standard: null },
  { property: 'Finish', value: null, standard: null },
];

export const specValue = (property: string) =>
  specs.find((s) => s.property === property)?.value ?? null;

export const credit = {
  madeBy: 'SRF, Duratens membrane',
  shapedBy: 'UNIKQ, Indore',
} as const;

/* ------------------------------------------------------------------------ */
/* Copy                                                                     */
/* ------------------------------------------------------------------------ */

export const fabricUi = {
  fanLabel: 'The seven layers of the membrane',
  layerLabel: (l: Layer) => `Layer ${l.id}: ${l.name}`,
  layerOf: (id: LayerId) => `Layer ${id} of 0${layers.length}`,
  madeByLabel: 'Fabric made by',
  shapedByLabel: 'Shaped and installed by',
  fromDatasheet: 'From datasheet',
  pause: 'Pause',
  play: 'Play',
  pauseLabel: 'Pause the layer tour',
  playLabel: 'Play the layer tour',
} as const;

/** Homepage preview section (replaces the old fabric guide; keeps id="fabric"). */
export const fabricPreview = {
  eyebrow: 'The fabric',
  title: 'What your roof is made of',
  lede: 'An architectural membrane is seven layers thick. Select a layer to see what it does.',
  cta: { label: 'Explore the fabric', href: '/fabric' },
} as const;

/** The full page at /fabric. */
/**
 * A fact tile in a text band. A number counts up once (with its unit after it);
 * text is shown as it is; null hides the tile (never fill in a guessed figure).
 */
export type Stat = {
  value: number | string | null;
  /** Written straight after a number, in the same size (e.g. '+'). */
  after?: string;
  /** Smaller text after the value (e.g. 'years'). */
  unit?: string;
  label: string;
};

/** Controls shared by the photo sliders. */
export const sliderUi = {
  slide: (i: number, n: number, name: string) => `${i} of ${n}: ${name}`,
  goTo: (i: number) => `Show slide ${i}`,
  pause: 'Pause slideshow',
  play: 'Play slideshow',
  illustrative: 'Illustrative image',
};

/**
 * "Where the fabric is made". Facts as published by SRF for its Gummidipoondi
 * plant (supplied in the brief). UNIKQ does not own or run this plant: keep the
 * wording that says so.
 */
export const mill = {
  eyebrow: 'The mill',
  title: 'Where the fabric is made',
  body: 'Our membrane is SRF Duratens. It is produced by SRF at an integrated plant in Gummidipoondi, Tamil Nadu, where weaving, coating, printing and lacquering happen on one site.',
  sliderLabel: 'How the membrane is made',
  slides: ['millWeaving', 'millCoating', 'millRolls'] as ImageKey[],
  stats: [
    { value: 40, after: '+', unit: 'years', label: 'making PVC coated fabrics' },
    { value: 17, unit: 'million sq. m', label: 'yearly capacity' },
    { value: 'ISO 9001, 14001, 45001', label: 'certified plant' },
    { value: 'Yarn to fabric', label: 'on one site' },
  ] as Stat[],
  note: 'Facility details as published by SRF. Fabric manufactured by SRF; structures engineered and installed by UNIKQ.',
};

/** "What the membrane offers": features of SRF Duratens, in plain words. */
export const membraneFeatures = {
  eyebrow: 'In the membrane',
  title: 'What the membrane offers',
  items: [
    {
      icon: 'lowWick',
      title: 'Low wick',
      text: 'Water does not creep along the yarns into the cloth, so the edges stay clean and dry.',
    },
    {
      icon: 'flame',
      title: 'Flame retardant',
      text: 'The coating resists catching fire and does not keep burning on its own.',
    },
    {
      icon: 'microbe',
      title: 'Anti-microbial',
      text: 'Treated to hold back mould and mildew on the surface.',
    },
    {
      icon: 'uv',
      title: 'UV stabilised',
      text: 'Protected against sunlight, so it keeps its strength and colour for longer.',
    },
    {
      icon: 'clean',
      title: 'Easy to clean',
      text: 'A smooth lacquered face that dirt struggles to grip. Rain does most of the work.',
    },
    {
      icon: 'weld',
      title: 'Direct weldable',
      text: 'Panels weld straight together, without first grinding away the lacquer.',
    },
  ],
  credit: 'Features of SRF Duratens.',
} as const;

export const fabricPage = {
  breadcrumb: { label: 'Breadcrumb', home: 'Home', current: 'Fabric' },
  hero: {
    eyebrow: 'The fabric',
    title: 'From roll to roof',
    lede: 'What the membrane is made of, what it can take, and how we turn a flat roll into a tensioned roof.',
  },
  demos: {
    eyebrow: 'What it can take',
    title: 'Built for sun, rain and load',
    items: [
      { id: 'water', title: 'Water', text: 'Rain runs off. The space below stays dry.' },
      { id: 'sun', title: 'Sun', text: 'Harsh sun outside, soft light inside.' },
      { id: 'flame', title: 'Flame', text: 'Flame-retardant coating.' },
      { id: 'pull', title: 'Pull', text: 'A woven core built to carry tension.' },
    ],
    /** Shown after a demo's text only when the spec is supplied. */
    fireSpec: 'Fire behaviour',
    tensileSpec: 'Tensile strength (warp / weft)',
  },
  specs: {
    eyebrow: 'Specifications',
    title: 'The numbers, from the datasheet',
    lede: 'Values are filled in from the fabric maker’s datasheet for the grade chosen for your project.',
    caption: 'Membrane specifications: property, value and test standard',
    property: 'Property',
    value: 'Value',
    standard: 'Test standard',
    cta: { label: 'Request the full datasheet', href: '/#contact' },
  },
  shape: {
    eyebrow: 'How we shape it',
    /** `image`: an optional workshop photo (a key from data/images.ts); null shows none. */
    title: 'From a flat roll to a tensioned roof',
    steps: [
      {
        id: 'pattern',
        title: 'Patterning',
        text: 'The 3D form is flattened into panels, and each curved cutting line is drawn on the sheet.',
        image: null as ImageKey | null,
      },
      {
        id: 'weld',
        title: 'Cutting and welding',
        text: 'Panels are cut along those lines, then welded edge to edge into one seamless membrane.',
        image: null as ImageKey | null,
      },
      {
        id: 'tension',
        title: 'Tensioning',
        text: 'On site the membrane is lifted and pulled tight until it holds its shape on its own.',
        image: null as ImageKey | null,
      },
    ],
  },
  closing: {
    title: 'Not sure which fabric suits your project?',
    cta: { label: 'Get a free quote', href: '/#contact' },
  },
} as const;
