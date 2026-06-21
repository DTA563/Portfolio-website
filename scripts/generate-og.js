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
  ${Array.from({ length: 12 }, (_, i) =>
    `<line x1="${i * 110}" y1="0" x2="${i * 110}" y2="${H}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}
  ${Array.from({ length: 7 }, (_, i) =>
    `<line x1="0" y1="${i * 105}" x2="${W}" y2="${i * 105}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}

  <!-- Top border accent -->
  <rect x="0" y="0" width="${W}" height="4" fill="#3fb950"/>

  <!-- Terminal prompt decoration top-left -->
  <text x="64" y="84" font-family="monospace" font-size="18" fill="#3fb950" opacity="0.7">david@portfolio:~$</text>
  <text x="360" y="84" font-family="monospace" font-size="18" fill="#6e7681" opacity="0.7">cat README.md</text>

  <!-- Divider -->
  <line x1="64" y1="104" x2="1136" y2="104" stroke="#30363d" stroke-width="1"/>

  <!-- Name -->
  <text x="64" y="232" font-family="monospace" font-size="96" font-weight="bold" fill="#e6edf3" letter-spacing="-2">David Abe</text>

  <!-- Subtitle -->
  <text x="67" y="290" font-family="monospace" font-size="26" fill="#8b949e">Full-Stack Software Engineer · Backend-Focused</text>

  <!-- Divider -->
  <line x1="64" y1="326" x2="1136" y2="326" stroke="#30363d" stroke-width="1"/>

  <!-- Tech stack pills -->
  <!-- TypeScript -->
  <rect x="64"  y="358" width="152" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="140" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">TypeScript</text>

  <!-- Node.js -->
  <rect x="232" y="358" width="120" height="40" rx="20" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="292" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#3fb950">Node.js</text>

  <!-- Nest.js -->
  <rect x="368" y="358" width="114" height="40" rx="20" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="425" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#3fb950">Nest.js</text>

  <!-- PostgreSQL -->
  <rect x="498" y="358" width="156" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="576" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">PostgreSQL</text>

  <!-- MySQL -->
  <rect x="670" y="358" width="100" height="40" rx="20" fill="#3d2712" stroke="#d29922" stroke-width="1.5"/>
  <text x="720" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#ffa657">MySQL</text>

  <!-- React -->
  <rect x="786" y="358" width="100" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="836" y="384" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">React.js</text>

  <!-- Location + University -->
  <text x="64"  y="480" font-family="monospace" font-size="20" fill="#6e7681">📍 FCT Abuja, Nigeria</text>
  <text x="64"  y="516" font-family="monospace" font-size="20" fill="#6e7681">🎓 Babcock University · B.Sc CS (4.35/5.0)</text>

  <!-- Right side — GitHub -->
  <text x="1136" y="480" text-anchor="end" font-family="monospace" font-size="20" fill="#6e7681">github.com/DTA563</text>
  <text x="1136" y="516" text-anchor="end" font-family="monospace" font-size="20" fill="#6e7681">davidabe600@gmail.com</text>

  <!-- Bottom bar -->
  <rect x="0" y="${H - 48}" width="${W}" height="48" fill="#161b22"/>
  <line x1="0" y1="${H - 48}" x2="${W}" y2="${H - 48}" stroke="#30363d" stroke-width="1"/>
  <text x="64"   y="${H - 18}" font-family="monospace" font-size="15" fill="#3fb950">⎇ main</text>
  <text x="160"  y="${H - 18}" font-family="monospace" font-size="15" fill="#6e7681">TypeScript · Node.js · PostgreSQL</text>
  <text x="1136" y="${H - 18}" text-anchor="end" font-family="monospace" font-size="15" fill="#6e7681">2026</text>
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
