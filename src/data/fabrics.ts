export type FabricId = 'pvc' | 'pvdf' | 'ptfe';

export type Fabric = {
  id: FabricId;
  name: string;
  lifespan: string;
  clean: string;
  fire: string;
  cost: 1 | 2 | 3;
  callout: string;
};

export const fabrics: Fabric[] = [
  {
    id: 'pvc',
    name: 'PVC',
    lifespan: '10 to 15 years',
    clean: 'Needs regular washing',
    fire: 'Flame retardant',
    cost: 1,
    callout: 'The budget choice for homes and smaller sheds.',
  },
  {
    id: 'pvdf',
    name: 'PVDF',
    lifespan: '15 to 20 years',
    clean: 'Good, dirt-shedding coat',
    fire: 'Flame retardant',
    cost: 2,
    callout: 'Suits most car parks, canopies and walkways: a long life at a mid-range price.',
  },
  {
    id: 'ptfe',
    name: 'PTFE',
    lifespan: '25 years and more',
    clean: 'Excellent, self-cleaning',
    fire: 'Non-combustible',
    cost: 3,
    callout: 'For landmark roofs that must last decades.',
  },
];

export const defaultFabric: FabricId = 'pvdf';

export const fabricSection = {
  eyebrow: 'Which fabric to choose',
  title: 'PVC, PVDF or PTFE?',
  lede: 'The fabric decides how long a structure lasts and what it costs. Choose one to compare.',
  tabsLabel: 'Choose a fabric to highlight',
  tableCaption: 'Fabric comparison: lifespan, cleaning, fire behaviour and relative cost',
  rows: {
    lifespan: 'Typical lifespan',
    clean: 'Stays clean',
    fire: 'Fire behaviour',
    cost: 'Relative cost',
  },
  propertyHeader: 'Property',
  costOf: (n: number) => `${n} of 3`,
  scrollHint: 'Swipe to compare',
  note: "Indicative industry ranges. Confirm against the fabric maker's datasheet.",
} as const;
