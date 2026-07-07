/**
 * Generates public/og-image.png
 * Run once with: node scripts/generate-og.js
 */

import sharp from 'sharp';
import path   from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'og-image.png');

const W = 1200;
const H = 630;

/* ─── SVG design ──────────────────────────────────────────────────────────── */
const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0%"   stop-color="#0d1117"/>
      <stop offset="100%" stop-color="#161b22"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"   stop-color="#3fb950" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#58a6ff" stop-opacity="0.06"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <!-- Subtle grid lines -->
  ${Array.from({ length: 11 }, (_, i) =>
    `<line x1="${(i + 1) * 100}" y1="0" x2="${(i + 1) * 100}" y2="${H}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}
  ${Array.from({ length: 7 }, (_, i) =>
    `<line x1="0" y1="${(i + 1) * 90}" x2="${W}" y2="${(i + 1) * 90}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}

  <!-- Top border accent -->
  <rect x="0" y="0" width="${W}" height="6" fill="#3fb950"/>

  <!-- Terminal prompt decoration top-left -->
  <text x="64" y="65" font-family="monospace" font-size="18" fill="#3fb950" opacity="0.7">david@portfolio:~$</text>
  <text x="300" y="65" font-family="monospace" font-size="18" fill="#6e7681" opacity="0.7">cat README.md</text>

  <!-- Divider -->
  <line x1="64" y1="85" x2="1136" y2="85" stroke="#30363d" stroke-width="1.5"/>

  <!-- Name -->
  <text x="64" y="175" font-family="monospace" font-size="72" font-weight="bold" fill="#e6edf3" letter-spacing="-2">David Abe</text>

  <!-- Subtitle -->
  <text x="66" y="225" font-family="monospace" font-size="22" fill="#8b949e">Full-Stack Software Engineer · Backend-Focused</text>

  <!-- Divider -->
  <line x1="64" y1="265" x2="1136" y2="265" stroke="#30363d" stroke-width="1.5"/>

  <!-- Left Column: Details -->
  <text x="64"  y="330" font-family="monospace" font-size="20" fill="#6e7681">📍 FCT Abuja, Nigeria</text>
  <text x="64"  y="380" font-family="monospace" font-size="20" fill="#6e7681">🎓 Babcock University · B.Sc CS</text>
  <text x="64"  y="445" font-family="monospace" font-size="18" fill="#6e7681">✉️ davidabe600@gmail.com</text>
  <text x="64"  y="495" font-family="monospace" font-size="18" fill="#6e7681">🔗 github.com/DTA563</text>

  <!-- Right Column: Tech Stack Header & Pills -->
  <text x="650" y="325" font-family="monospace" font-size="18" fill="#6e7681" opacity="0.8">// core technologies</text>

  <!-- Row 1 -->
  <!-- TypeScript -->
  <rect x="650"  y="350" width="140" height="36" rx="18" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="720" y="373" text-anchor="middle" font-family="monospace" font-size="14" fill="#58a6ff">TypeScript</text>

  <!-- Node.js -->
  <rect x="805" y="350" width="110" height="36" rx="18" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="860" y="373" text-anchor="middle" font-family="monospace" font-size="14" fill="#3fb950">Node.js</text>

  <!-- Nest.js -->
  <rect x="930" y="350" width="110" height="36" rx="18" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="985" y="373" text-anchor="middle" font-family="monospace" font-size="14" fill="#3fb950">Nest.js</text>

  <!-- Row 2 -->
  <!-- PostgreSQL -->
  <rect x="650"  y="410" width="140" height="36" rx="18" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="720" y="433" text-anchor="middle" font-family="monospace" font-size="14" fill="#58a6ff">PostgreSQL</text>

  <!-- MySQL -->
  <rect x="805" y="410" width="95" height="36" rx="18" fill="#3d2712" stroke="#d29922" stroke-width="1.5"/>
  <text x="852" y="433" text-anchor="middle" font-family="monospace" font-size="14" fill="#ffa657">MySQL</text>

  <!-- React -->
  <rect x="915" y="410" width="115" height="36" rx="18" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="972" y="433" text-anchor="middle" font-family="monospace" font-size="14" fill="#58a6ff">React.js</text>

  <!-- Bottom bar -->
  <rect x="0" y="${H - 50}" width="${W}" height="50" fill="#161b22"/>
  <line x1="0" y1="${H - 50}" x2="${W}" y2="${H - 50}" stroke="#30363d" stroke-width="1"/>
  <text x="64"   y="${H - 18}" font-family="monospace" font-size="15" fill="#3fb950">⎇ main</text>
  <text x="160"  y="${H - 18}" font-family="monospace" font-size="15" fill="#6e7681">TypeScript · Node.js · PostgreSQL</text>
  <text x="${W - 64}" y="${H - 18}" text-anchor="end" font-family="monospace" font-size="15" fill="#6e7681">2026</text>
</svg>
`;

try {
  await sharp(Buffer.from(svg))
    .png()
    .toFile(OUT);

  console.log(`✓  OG image generated → public/og-image.png  (${W}×${H})`);
} catch (err) {
  console.error('✗  Failed to generate OG image:', err.message);
  process.exit(1);
}

