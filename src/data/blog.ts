// Full text of the three blog posts. A card on the home page grows into the
// article in place (no separate pages). The cards' titles and photos are in
// `blog.posts` in site.ts; this file adds the article body, keyed by slug.
//
// Facts here come only from elsewhere in src/data (fabric guide, benefits,
// how it works, the 7 to 21 day install time). No figures, certifications or
// project names are added: keep it that way when editing.

import { fabrics } from './fabrics';

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list after the paragraphs. */
  points?: string[];
};

export type Article = {
  /** Small label above the title. */
  kind: string;
  /** Opening paragraph, set larger. */
  lede: string;
  sections: ArticleSection[];
  /** Show the fabric comparison table (from data/fabrics.ts) after this section. */
  fabricTableAfter?: number;
  /** Link to a related section: "#id" on the homepage, or "/fabric#id". */
  related?: { label: string; href: string };
};

export const articles: Record<string, Article> = {
  'choose-the-right-tensile-fabric': {
    kind: 'Guide',
    lede: 'The fabric is the part of a tensile structure you see, touch and live with. It decides how long the structure lasts, how it looks after years of sun, dust and rain, and a large part of what it costs.',
    sections: [
      {
        heading: 'Start with the three common fabrics',
        paragraphs: [
          'Almost every tensile project uses one of three membranes. PVC is polyester cloth with a PVC coating. PVDF is the same cloth with a tougher PVDF top coat that sheds dirt. PTFE is glass-fibre cloth with a PTFE coating, used for the most demanding roofs.',
          'The table below compares them. The figures are indicative industry ranges; always confirm them against the datasheet of the exact fabric you are offered.',
        ],
      },
      {
        heading: 'Match the fabric to how long you need it',
        paragraphs: [
          'Decide first how long the structure should stand before it needs new fabric. That one answer narrows the choice more than anything else.',
        ],
        points: fabrics.map((f) => `${f.name}: ${f.callout}`),
      },
      {
        heading: 'Think about cleaning and appearance',
        paragraphs: [
          'Dust and rain streaks show quickly on a white membrane. A plain PVC fabric needs regular washing to stay bright. PVDF and PTFE coatings let dirt wash off with the rain, so they keep their look with far less upkeep.',
        ],
      },
      {
        heading: 'Check fire behaviour for public spaces',
        paragraphs: [
          'For schools, malls, stadiums and other public buildings, fire behaviour matters. PVC and PVDF fabrics are flame retardant; PTFE is non-combustible. Ask for the fabric maker’s fire test documents for the exact product before you sign off the design.',
        ],
      },
      {
        heading: 'Choose colour with light and heat in mind',
        paragraphs: [
          'Light colours let more daylight through and reflect more of the sun’s heat, so the space underneath stays brighter and cooler. Darker colours hide dirt better but let less light through and get warmer.',
        ],
      },
    ],
    fabricTableAfter: 0,
    related: { label: 'Compare the fabrics side by side', href: '/fabric#compare' },
  },

  'tensile-structures-sustainable-architecture': {
    kind: 'Article',
    lede: 'A tensile structure does more with less: less material to build it, and less energy to light and cool the space beneath it.',
    sections: [
      {
        heading: 'Less material for the same cover',
        paragraphs: [
          'A stretched membrane is very light for the area it covers. Because the fabric carries load in tension, the steel frame can be slim and the foundations smaller than for a conventional roof of the same span. Less steel and less concrete means less material made, moved and built.',
        ],
      },
      {
        heading: 'Daylight instead of lamps',
        paragraphs: [
          'Translucent fabric lets soft, even daylight through. Spaces under a membrane roof are bright during the day without switching on lights, and there is no harsh glare or deep shadow.',
        ],
      },
      {
        heading: 'Shade that keeps spaces cooler',
        paragraphs: [
          'A light-coloured membrane reflects much of the sun’s heat before it reaches the ground. Courtyards, walkways and car parks under it stay cooler, and semi-open spaces can often do without fans or air conditioning.',
        ],
      },
      {
        heading: 'Quick to build, light on the site',
        paragraphs: [
          'The steel and fabric are made in the workshop and assembled on site. Installation takes 7 to 21 days after design approval, so there is less noise, dust and disruption than with a long building job.',
        ],
      },
      {
        heading: 'Can be taken down and used again',
        paragraphs: [
          'A tensile structure is bolted together. When a site changes, the steel and fabric can be taken down and put up somewhere else instead of being demolished.',
        ],
      },
      {
        heading: 'Choose fabric for a long life',
        paragraphs: [
          'The most sustainable structure is one you do not have to replace soon. Picking a fabric whose lifespan matches how long you need the structure avoids early replacement. At the end of its life, ask the fabric maker whether they take old membrane back for recycling.',
        ],
      },
    ],
    related: { label: 'See the six benefits of tensile structures', href: '#benefits' },
  },

  'how-a-tensile-structure-carries-load': {
    kind: 'Explainer',
    lede: 'The fabric never bends. It is stretched tight between a mast and anchor points, so every load becomes tension in the membrane, compression in the mast, and a pull on the cables down into the ground.',
    sections: [
      {
        heading: 'Tension, not bending',
        paragraphs: [
          'A membrane can only be pulled; it cannot be pushed or bent. So it is pre-stressed: stretched tight during installation, so it holds its shape and does not flap in the wind.',
        ],
      },
      {
        heading: 'The shape does the work',
        paragraphs: [
          'Tensile fabric is curved in two directions at once, like a saddle or a cone. One curve resists loads pushing down, the opposite curve resists loads lifting up. That double curve is what keeps a thin fabric stable.',
        ],
      },
      {
        heading: 'Following the load to the ground',
        paragraphs: ['Every load follows the same path down:'],
        points: [
          'Rain and the fabric’s own weight push down on the membrane, and wind tries to lift it.',
          'The membrane turns those loads into tension and passes it to its edge cables and the high point ring.',
          'The mast carries the ring, in compression, down to its base.',
          'Tie-back cables pull on ground anchors, which hold the whole structure in place.',
        ],
      },
      {
        heading: 'Designed for rain and wind',
        paragraphs: [
          'The membrane is shaped so rainwater runs off and never pools on it. Edge cables, anchors and foundations are sized for wind lifting the fabric, which is often the biggest load a light roof has to resist.',
        ],
      },
    ],
    related: { label: 'Try it on the 3D model', href: '#how-it-works' },
  },
};

/** Labels for the expanded article. */
export const articleUi = {
  close: 'Close article',
  minRead: (n: number) => `${n} min read`,
  fabricTable: {
    caption: 'PVC, PVDF and PTFE compared (indicative ranges)',
    fabric: 'Fabric',
    lifespan: 'Typical lifespan',
    clean: 'Stays clean',
    fire: 'Fire behaviour',
  },
  ctaTitle: 'Planning a structure?',
  ctaBody:
    'Tell us the structure type and rough area, and we will send a concept and a price range.',
  quote: 'Get free quote',
} as const;

/** Reading time at about 200 words a minute, at least one minute. */
export function readMinutes(a: Article): number {
  const words = [a.lede, ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.points ?? [])])]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
