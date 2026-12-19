import type { Stat } from './fabric';
import type { ImageKey } from './images';

/**
 * UNIKQ's own fabrication workshop in Indore. Every figure is null until UNIKQ
 * supplies it: a null tile is hidden, and the whole row is hidden while all are
 * null. Never fill in a guessed figure. Give a number (it counts up) or text,
 * plus a unit where it helps, e.g. { value: 12000, unit: 'sq. ft', ... }.
 */
export const workshop = {
  eyebrow: 'Our workshop',
  title: 'Where your roof takes shape',
  body: 'In Indore, our team turns the roll into a finished structure: patterning, cutting and welding the membrane, and fabricating the steel that carries it.',
  sliderLabel: 'Inside the UNIKQ workshop',
  slides: ['workshopCutting', 'workshopWelding', 'workshopSteel'] as ImageKey[],
  stats: [
    { value: null, label: 'floor area' },
    { value: null, label: 'machines' },
    { value: null, label: 'monthly capacity' },
    { value: null, label: 'team size' },
    { value: null, label: 'largest structure built' },
  ] as Stat[],
};
