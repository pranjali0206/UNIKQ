import type { ImageKey } from './images.ts';

export type Product = {
  slug: string;
  name: string;
  image: ImageKey;
  /** Short article shown on the card. Plain description only: no figures or claims. */
  summary: string;
};

/** All eight products, in the order the brief lists them. Cards link to /products/{slug}. */
export const products: Product[] = [
  {
    slug: 'car-parking-sheds',
    name: 'Car parking sheds',
    image: 'carParking',
    summary:
      'Fabric roofs on steel frames that keep cars shaded and dry. Cantilever bays keep the front of each bay free of posts.',
  },
  {
    slug: 'entrance-canopies',
    name: 'Entrance canopies',
    image: 'entrance',
    summary:
      'A sheltered welcome at the door of a home, office, hotel or school, shaped to suit the front of the building.',
  },
  {
    slug: 'pergolas',
    name: 'Pergolas',
    image: 'pergola',
    summary:
      'Fabric panels on a steel frame for gardens, terraces and rooftops. Shade overhead without the weight of a solid roof.',
  },
  {
    slug: 'outdoor-umbrellas',
    name: 'Outdoor umbrellas',
    image: 'umbrella',
    summary:
      'Single-pole fabric umbrellas for cafes, poolsides, plazas and campuses. Each one stands on its own column.',
  },
  {
    slug: 'swimming-pool-covers',
    name: 'Swimming pool covers',
    image: 'pool',
    summary:
      'Membrane roofs over pools and pool decks that keep the water area shaded and cut the glare off the water.',
  },
  {
    slug: 'amphitheater-roofs',
    name: 'Amphitheater roofs',
    image: 'amphitheater',
    summary:
      'Wide fabric roofs over stages and seating, carried on a few masts so the view stays open.',
  },
  {
    slug: 'retractable-canopies',
    name: 'Retractable canopies',
    image: 'retractable',
    summary:
      'Fabric that folds back on rails when you want open sky and closes again for sun or rain.',
  },
  {
    slug: 'walkway-covers',
    name: 'Walkway covers',
    image: 'walkway',
    summary:
      'Covered paths between buildings, gates and parking, so people stay out of the sun and rain on the way.',
  },
];
