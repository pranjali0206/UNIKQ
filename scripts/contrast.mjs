// Contrast check for the brand palette (WCAG 2.x relative luminance).
// Run: npm run check:contrast
// Text needs 4.5:1 (normal) or 3:1 (large: 24px+, or 18.66px+ bold).
// Non-text UI parts (focus rings, borders that carry meaning) need 3:1.

const c = {
  navy: '#0B2545',
  'navy-2': '#13315C',
  sky: '#00CCFF',
  'sky-deep': '#007A99',
  'sky-soft': '#CCF4FE',
  // sky-soft at 50% over white: the FAQ section background (bg-sky-soft/50).
  'sky-wash': '#E6FAFF',
  blue: '#1565C0',
  rama: '#00897B',
  azure: '#0096D6',
  paper: '#FFFFFF',
  mist: '#F3F7FB',
  muted: '#55657C',
  line: '#D6E1EC',
  'on-navy-muted': '#C9D8EA',
  error: '#C0392B',
};

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

const ratio = (a, b) => {
  const [hi, lo] = [lum(c[a]), lum(c[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, need, where it is used, kind]
// kind: 'use' must pass; 'avoid' is a combination the code must not use;
// 'deco' is decorative only (state is carried by something else).
const pairs = [
  ['navy', 'paper', 4.5, 'Headings and body on white sections'],
  ['navy', 'mist', 4.5, 'Products, fabric guide text'],
  ['navy', 'sky-soft', 4.5, 'Selected fabric cells, form notice'],
  ['navy', 'sky-wash', 4.5, 'FAQ section text'],
  ['muted', 'sky-wash', 4.5, 'FAQ answers and ledes'],
  ['sky-deep', 'sky-wash', 4.5, 'FAQ eyebrow'],
  ['navy', 'sky', 4.5, 'Text on sky buttons, chips, fabric header'],
  ['muted', 'paper', 4.5, 'Ledes and descriptions on white'],
  ['muted', 'mist', 4.5, 'Muted text on mist'],
  ['sky-deep', 'paper', 4.5, 'Eyebrows and small blue text on white'],
  ['sky-deep', 'mist', 4.5, 'Eyebrows on mist'],
  ['sky-deep', 'sky-soft', 3, 'UI: FAQ toggle icon on its sky-soft disc'],
  ['sky-deep', 'sky-soft', 4.5, 'Sky-deep text on full sky-soft: keep it off', 'avoid'],
  ['sky', 'paper', 4.5, 'Sky as small text on white: use sky-deep', 'avoid'],
  ['paper', 'sky', 4.5, 'White text on sky: never, use navy', 'avoid'],
  ['sky', 'navy', 4.5, 'Eyebrows, chips and accents on navy'],
  ['sky', 'navy-2', 4.5, 'Accents at the bottom of the hero gradient'],
  ['paper', 'navy', 4.5, 'H1, headings and buttons on navy'],
  ['paper', 'navy-2', 4.5, 'White text on the hero gradient end'],
  ['on-navy-muted', 'navy', 4.5, 'Paragraphs, footer text on navy'],
  ['on-navy-muted', 'navy-2', 4.5, 'Hero paragraph over navy-2'],
  ['error', 'paper', 4.5, 'Form errors on white'],
  ['navy', 'paper', 3, 'UI: focus ring on light surfaces'],
  ['paper', 'navy', 3, 'UI: focus ring on navy bands'],
  ['sky', 'navy', 3, 'UI: active toggles and slider on navy'],
  ['sky-deep', 'paper', 3, 'UI: focused input border'],
  ['muted', 'paper', 3, 'UI: resting input borders'],
  ['sky-deep', 'paper', 3, 'UI: nav underline, heading rules, card borders on light'],
  ['sky-deep', 'mist', 3, 'UI: selected benefit outline on mist'],
  ['sky', 'paper', 3, 'Sky fills and thick bars on white (shape, not text)', 'deco'],
  ['blue', 'paper', 3, 'Making: first half of the 30px+ heading'],
  ['azure', 'paper', 3, 'Making: heading gradient and 20px bold line'],
  ['rama', 'paper', 3, 'Making: end of the heading gradient'],
  ['line', 'paper', 3, 'Dividers and resting card borders', 'deco'],
];

let failures = 0;
const rows = pairs.map(([fg, bg, need, where, kind = 'use']) => {
  const r = ratio(fg, bg);
  const pass = r >= need;
  if (!pass && kind === 'use') failures++;
  return {
    pair: `${fg} on ${bg}`,
    ratio: `${r.toFixed(2)}:1`,
    need: `${need}:1`,
    result: pass ? 'pass' : kind === 'use' ? 'FAIL' : kind === 'avoid' ? 'avoid' : 'decorative',
    use: where,
  };
});

console.table(rows);
console.log(failures ? `\n${failures} unexpected failure(s).` : '\nAll required pairings pass.');
process.exitCode = failures ? 1 : 0;
