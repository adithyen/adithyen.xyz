import opentype from 'opentype.js';
import sharp from 'sharp';
import { monogram } from './site.mjs';

const type = (style) =>
  opentype.loadSync(
    'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-' + style + '.woff',
  );
const regular = type('normal');
const italic = type('italic');
const ink = '#22241f';
const blue = '#2139b4';
const paper = '#f8f7f2';

function lettering(font, text, size, x, y, fill, maxWidth) {
  const width = font.getAdvanceWidth(text, size);
  const path = font.getPath(text, x, y, size * Math.min(1, maxWidth / width));
  path.fill = fill;
  return path.toSVG(2);
}

export async function icons() {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="180" height="180"><rect width="40" height="40" fill="' +
    blue +
    '"/><g transform="translate(0 4)" color="white">' +
    monogram +
    '</g></svg>';
  await sharp(Buffer.from(svg)).png().toFile('dist/apple-touch-icon.png');
  return svg;
}

export async function preview(page, photo) {
  const title = page.shortTitle;
  const subtitle = page.project ? 'A project by Adithyan H' : page.shareLine;
  const backdrop = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="#ffffff" opacity=".22" fill="none"/></pattern></defs>
    <rect width="1200" height="630" fill="${paper}"/>
    <rect x="670" width="530" height="630" fill="${blue}"/>
    <rect x="670" width="530" height="630" fill="url(#grid)"/>
    <g transform="translate(60,60) scale(1.5)" color="${blue}">${monogram}</g>
    ${lettering(regular, 'adithyen.', 50, 128, 99, ink, 380)}
    ${lettering(regular, title, 138, 60, 332, ink, 555)}
    ${lettering(italic, subtitle, 60, 65, 413, blue, 545)}
    <path d="M65 510H605" stroke="#b3b3aa"/>
    ${lettering(regular, 'adithyen.xyz', 36, 65, 565, ink, 400)}
  </svg>`;
  const mounted = await sharp('public' + photo.src)
    .resize(405, 465, { fit: 'inside' })
    .extend({ top: 10, bottom: 24, left: 10, right: 10, background: paper })
    .png()
    .toBuffer();
  const print = await sharp(mounted)
    .rotate(-6, { background: '#00000000' })
    .png()
    .toBuffer({ resolveWithObject: true });
  await sharp(Buffer.from(backdrop))
    .composite([
      {
        input: print.data,
        left: Math.round(935 - print.info.width / 2),
        top: Math.round(315 - print.info.height / 2),
      },
    ])
    .jpeg({ quality: 89, mozjpeg: true })
    .toFile('dist' + page.preview);
}
