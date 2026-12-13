/**
 * Official logo files, picked up automatically from src/assets when present:
 *   logo-dark.svg   navy logo for light backgrounds
 *   logo-light.svg  white logo for dark backgrounds
 *   logo-mark.svg   canopy mark alone (preloader draws its strokes)
 * TODO(logo): add the three official SVGs. Do not redraw the mark.
 */
const urls = import.meta.glob<string>('../assets/logo-*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const raws = import.meta.glob<string>('../assets/logo-mark.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const logoUrl = (name: 'dark' | 'light' | 'mark'): string | undefined =>
  urls[`../assets/logo-${name}.svg`];

/** Raw SVG markup of the mark, so the preloader can animate its strokes. */
export const logoMarkSvg: string | undefined = raws['../assets/logo-mark.svg'];
