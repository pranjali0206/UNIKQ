/**
 * Benefits of tensile structures, shown as a photo wheel: six curved blades
 * around a centre circle, clockwise from the top. Layout lives in
 * components/sections/Benefits.tsx.
 *
 * `photo` is the key of the blade's image in data/images.ts. `subject` is what
 * that photo must show, for when it is replaced with UNIKQ's own.
 * `fit` is the SVG preserveAspectRatio alignment: which part of the photo
 * stays in view when it is cropped to the blade.
 */
import type { images } from './images';

export type Benefit = {
  number: string;
  title: string;
  body: string;
  photo: keyof typeof images;
  subject: string;
  fit?: string;
};

export const benefitItems: Benefit[] = [
  {
    number: '01',
    title: 'Lightweight and strong',
    body: 'A high strength-to-weight ratio means less steel and smaller foundations.',
    photo: 'benefit01',
    subject: 'Mast peak and ring of a conical canopy against the sky',
  },
  {
    number: '02',
    title: 'Weather-resistant membranes',
    body: 'UV-stable, waterproof and fire-resistant fabrics.',
    photo: 'benefit02',
    subject: 'Close-up of white fabric surface with rain beads or strong sun',
  },
  {
    number: '03',
    title: 'Natural daylight',
    body: 'Translucent fabric lets soft light through, so the space below stays bright.',
    photo: 'benefit03',
    subject: 'Underside of a canopy with daylight glowing through the fabric',
  },
  {
    number: '04',
    title: 'Cost-effective large spans',
    body: 'Wide areas are covered with few columns.',
    photo: 'benefit04',
    subject: 'Wide view of a large covered area with very few columns',
  },
  {
    number: '05',
    title: 'Flexible custom designs',
    body: 'Curved, sculptural forms shaped to your space.',
    photo: 'benefit05',
    subject: 'A curved, sculptural canopy edge or unusual form',
  },
  {
    number: '06',
    title: 'Can be taken down and reused',
    body: 'Bolted steel and fabric can be taken down and used again, not demolished.',
    photo: 'benefit06',
    subject: 'A fabric structure being taken down for reuse',
    fit: 'xMinYMid slice',
  },
];
