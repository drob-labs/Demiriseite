// Derives web logo variants from the client's master SVG in /brand.
//   public/brand/logo-light.svg  – compact (no tagline/swoosh), dark steel instead of chrome → for light backgrounds
//   public/brand/logo-dark.svg   – original full logo (transparent) → for dark backgrounds
//   public/favicon.svg           – house mark only, on ink
//   public/og-image.png          – original logo on ink, 1200×630
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const src = readFileSync(p('../brand/demiri-logo-transparent.svg'), 'utf8');
mkdirSync(p('../public/brand'), { recursive: true });

// chrome greys (#8a8a8a … #ffffff) → dark steel (#121417 … #4b525b), blues untouched
const lo = [0x12, 0x14, 0x17];
const hi = [0x4b, 0x52, 0x5b];
const toSteel = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  if (Math.max(r, g, b) - Math.min(r, g, b) > 12) return hex; // not grey
  const t = Math.min(1, Math.max(0, ((r + g + b) / 3 - 0x8a) / (0xff - 0x8a)));
  return (
    '#' +
    lo
      .map((l, i) =>
        Math.round(l + (hi[i] - l) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};

const cut = (svg, marker) => svg.slice(0, svg.indexOf(marker)) + '</svg>';
let light = cut(src, '<!-- tagline -->')
  .replace(/stop-color="(#[0-9a-fA-F]{6})"/g, (_, h) => `stop-color="${toSteel(h)}"`)
  .replace(
    /viewBox="[^"]*" width="\d+" height="\d+"/,
    'viewBox="88 186 1000 584" width="1000" height="584"',
  )
  .replace(/<filter[\s\S]*?<\/filter>/, '');
light = light.replace('<svg ', '<svg role="img" aria-label="Demiri Trockenbau" ');
writeFileSync(p('../public/brand/logo-light.svg'), light);

writeFileSync(
  p('../public/brand/logo-dark.svg'),
  src.replace('<svg ', '<svg role="img" aria-label="Demiri Trockenbau" '),
);

// favicon: house mark on ink square
const markBody = src.slice(src.indexOf('<!-- chimney'), src.indexOf('<!-- DEMIRI -->'));
const defs = src.slice(src.indexOf('<defs>'), src.indexOf('</defs>') + 7);
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="105 -122 960 960">${defs}<rect x="105" y="-122" width="960" height="960" fill="#121417"/><g transform="translate(0 0)">${markBody}</g></svg>`;
writeFileSync(p('../public/favicon.svg'), favicon);
await sharp(Buffer.from(favicon))
  .resize(180, 180)
  .png()
  .toFile(p('../public/apple-touch-icon.png'));

// OG image
const logoPng = await sharp(Buffer.from(src)).resize({ height: 470 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#121417' } })
  .composite([{ input: logoPng, gravity: 'center' }])
  .png()
  .toFile(p('../public/og-image.png'));
console.log('logos written');
