// Generates public/og-image.png (1200x630) and public/apple-touch-icon.png (180x180)
// from inline SVG with sharp. Run: npm run make:images
// TODO(logo): once the official logo SVGs exist, composite them here instead of text.
import sharp from 'sharp';

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0B2545"/><stop offset="1" stop-color="#13315C"/>
    </linearGradient>
    <radialGradient id="sky" cx="0.9" cy="0.05" r="0.7">
      <stop offset="0" stop-color="#00CCFF" stop-opacity="0.35"/><stop offset="1" stop-color="#00CCFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <g fill="none" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="2" stroke-linecap="round">
    <path d="M-20 520 Q 300 400 600 470 T 1220 400"/><path d="M-20 570 Q 320 440 620 520 T 1220 450"/>
  </g>
  <text x="96" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="600" letter-spacing="26" fill="#FFFFFF">UNIKQ</text>
  <rect x="98" y="290" width="64" height="5" rx="2.5" fill="#00CCFF"/>
  <text x="98" y="348" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="7" fill="#C9D8EA">ARCHITECTURAL FABRICS</text>
  <text x="96" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="600" fill="#FFFFFF">Tensile fabric structures, designed and built.</text>
  <text x="96" y="504" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#C9D8EA">800+ projects · installation in 7 to 21 days after design approval</text>
</svg>`;

const icon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#0B2545"/>
  <path d="M20 18v16a12 12 0 0 0 24 0V18" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
  <path d="M20 50h24" stroke="#00CCFF" stroke-width="5" stroke-linecap="round"/>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-image.png');
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('Wrote public/og-image.png and public/apple-touch-icon.png');
