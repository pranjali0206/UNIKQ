// The fabric feature: the homepage preview (#fabric) and the full page at
// /fabric. All copy for both lives here.
//
// Rules: never invent numbers. Nothing here is copied from the manufacturer's
// website or brochure; the drawings are made fresh in code.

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

/** The layer the tour starts on. */
export const defaultLayer: LayerId = '01';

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

export const credit = {
  membrane: 'PVC with a PVDF lacquer',
  shapedBy: 'UNIKQ, Indore',
} as const;

/* ------------------------------------------------------------------------ */
/* Copy                                                                     */
/* ------------------------------------------------------------------------ */

export const fabricUi = {
  fanLabel: 'The seven layers of the membrane',
  layerLabel: (l: Layer) => `Layer ${l.id}: ${l.name}`,
  layerOf: (id: LayerId) => `Layer ${id} of 0${layers.length}`,
  membraneLabel: 'Membrane',
  shapedByLabel: 'Shaped by',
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

/** Controls of the photo slider. */
export const sliderUi = {
  slide: (i: number, n: number, name: string) => `${i} of ${n}: ${name}`,
  goTo: (i: number) => `Show slide ${i}`,
  pause: 'Pause slideshow',
  play: 'Play slideshow',
};

/** "What the membrane offers": in plain words. */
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
} as const;

/** The full page at /fabric. */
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
        title: 'Steel frame',
        text: 'The steel frame is fabricated alongside, sized to hold the finished membrane tight.',
        image: null as ImageKey | null,
      },
    ],
  },
  closing: {
    title: 'Not sure which fabric suits your project?',
    cta: { label: 'Get a free quote', href: '/#contact' },
  },
} as const;
