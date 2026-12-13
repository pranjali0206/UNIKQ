// Converts a photo to responsive WebP files in public/images.
// Usage: node scripts/to-webp.mjs <input> <name> [widths=800,1600]
// Writes public/images/<name>-<width>.webp for each width up to the photo's own
// width (never upscales) and prints the sizes for src/data/images.ts.
import sharp from 'sharp';

const [input, name, widthsArg = '800,1600'] = process.argv.slice(2);
if (!input || !name) {
  console.error('Usage: node scripts/to-webp.mjs <input> <name> [widths]');
  process.exit(1);
}
const meta = await sharp(input).metadata();
const widths = [
  ...new Set(
    widthsArg
      .split(',')
      .map(Number)
      .map((w) => Math.min(w, meta.width)),
  ),
];
for (const w of widths) {
  const out = `public/images/${name}-${w}.webp`;
  const info = await sharp(input).resize({ width: w }).webp({ quality: 78 }).toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} kB`);
}
