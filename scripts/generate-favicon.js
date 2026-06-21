/**
 * Generates all favicon PNG sizes from public/favicon.svg
 * Run once with: node scripts/generate-favicon.js
 */

import sharp from 'sharp';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SVG = readFileSync(path.join(__dirname, '..', 'public', 'favicon.svg'));
const OUT = (name) => path.join(__dirname, '..', 'public', name);

const SIZES = [
  { file: 'favicon-16x16.png',    size: 16  },
  { file: 'favicon-32x32.png',    size: 32  },
  { file: 'apple-touch-icon.png', size: 180 },
];

for (const { file, size } of SIZES) {
  await sharp(SVG).resize(size, size).png().toFile(OUT(file));
  console.log(`✓  ${file}  (${size}×${size})`);
}

console.log('\nAll favicon assets generated → public/');
