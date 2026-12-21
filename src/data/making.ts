/**
 * "Built to span | BUILT TO LAST": the photo tiles after the homepage hero.
 *
 * Photos supplied by the client on 21 Dec 2026 (origin unverified; they look
 * AI-generated). To replace one, save it as public/images/making-<name>.webp and
 * make its small sizes as described in README "Making tiles". A missing file
 * leaves a plain navy space.
 */
export type Wash = 'blue' | 'rama' | 'sky' | 'blend';

export type MakingStage = {
  id: string;
  number: string;
  title: string;
  text: string;
  tag: string;
  image: string;
  alt: string;
  /** object-position: the part of the photo to keep where the desktop mosaic crops it. */
  focus: string;
  wash: Wash;
  /** Matching section on /fabric. */
  href: string;
};

/** Every photo is supplied at this size; the smaller files sit next to it. */
export const makingImage = { width: 1456, height: 819, smaller: [640, 1024] } as const;

export const makingSrcSet = (file: string) =>
  [
    ...makingImage.smaller.map((w) => `${file.replace('.webp', `-${w}.webp`)} ${w}w`),
    `${file} ${makingImage.width}w`,
  ].join(', ');

export const making = {
  // Shown side by side with a bar between them; stacked on phones.
  titleLead: 'Built to span',
  titleAccent: 'BUILT TO LAST',
  // One line each from 640px.
  intro: ['Tensile structures engineered', 'for strength, daylight and long life'],
  readMore: 'Read more',
} as const;

export const makingStages: MakingStage[] = [
  {
    id: 'yarn',
    number: '01',
    title: 'It starts with strength',
    text: 'Our membrane begins as high-tenacity polyester yarn, wound in thousands of packages and woven into a base cloth built to carry tension for decades.',
    tag: 'Industrial yarn, woven for load',
    image: '/images/making-yarn.webp',
    alt: 'A long row of large white yarn packages on a winding machine, threads running up from each',
    focus: '80% 50%',
    wash: 'blue',
    href: '/fabric#made-of',
  },
  {
    id: 'chemistry',
    number: '02',
    title: 'Formulated to last',
    text: 'Every batch of coating is mixed and tested before it touches the cloth. The formulation is what makes the fabric waterproof, flame retardant and stable under years of sun.',
    tag: 'Tested batch by batch',
    image: '/images/making-chemistry.webp',
    alt: 'Gloved hands stirring white coating compound in a steel beaker on a laboratory bench',
    focus: '50% 55%',
    wash: 'rama',
    href: '/fabric#features',
  },
  {
    id: 'coating',
    number: '03',
    title: 'Made at industrial scale',
    text: 'The cloth runs through wide coating lines where each layer is applied, cured and lacquered, then wound into rolls metres across. We specify the grade, weight and finish for every project.',
    tag: 'Wide-width coating, PVDF lacquer',
    image: '/images/making-coating.webp',
    alt: 'Wide white membrane leaving a coating line over steel rollers and winding onto a large roll',
    focus: '58% 50%',
    wash: 'sky',
    href: '/fabric#weaving',
  },
  {
    id: 'workshop',
    number: '04',
    title: 'Built by our own hands',
    text: 'In our Indore workshop, we pattern each panel, cut it and weld the seams on long steel tables, then fabricate the steel that will carry it. Nothing leaves until it has been checked.',
    tag: 'Patterned, cut and welded in-house',
    image: '/images/making-workshop.webp',
    alt: 'A worker guiding a welding machine along a seam of white membrane on a long steel table',
    focus: '66% 50%',
    wash: 'blend',
    href: '/fabric#shaping',
  },
];
