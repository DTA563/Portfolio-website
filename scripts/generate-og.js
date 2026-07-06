/**
 * Generates public/og-image.png
 * Run once with: node scripts/generate-og.js
 */

import sharp from 'sharp';
import path   from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'og-image.png');

const W = 1080;
const H = 1080;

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
    `<line x1="${i * 108}" y1="0" x2="${i * 108}" y2="${H}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}
  ${Array.from({ length: 11 }, (_, i) =>
    `<line x1="0" y1="${i * 108}" x2="${W}" y2="${i * 108}" stroke="#30363d" stroke-width="0.5" opacity="0.3"/>`
  ).join('')}

  <!-- Top border accent -->
  <rect x="0" y="0" width="${W}" height="6" fill="#3fb950"/>

  <!-- Terminal prompt decoration top-left -->
  <text x="64" y="96" font-family="monospace" font-size="20" fill="#3fb950" opacity="0.7">david@portfolio:~$</text>
  <text x="360" y="96" font-family="monospace" font-size="20" fill="#6e7681" opacity="0.7">cat README.md</text>

  <!-- Divider -->
  <line x1="64" y1="128" x2="1016" y2="128" stroke="#30363d" stroke-width="1.5"/>

  <!-- Name -->
  <text x="64" y="280" font-family="monospace" font-size="80" font-weight="bold" fill="#e6edf3" letter-spacing="-2">David Abe</text>

  <!-- Subtitle -->
  <text x="66" y="340" font-family="monospace" font-size="24" fill="#8b949e">Full-Stack Software Engineer · Backend-Focused</text>

  <!-- Divider -->
  <line x1="64" y1="390" x2="1016" y2="390" stroke="#30363d" stroke-width="1.5"/>

  <!-- Tech stack pills -->
  <!-- Row 1 -->
  <!-- TypeScript -->
  <rect x="64"  y="440" width="152" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="140" y="466" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">TypeScript</text>

  <!-- Node.js -->
  <rect x="232" y="440" width="120" height="40" rx="20" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="292" y="466" text-anchor="middle" font-family="monospace" font-size="16" fill="#3fb950">Node.js</text>

  <!-- Nest.js -->
  <rect x="368" y="440" width="114" height="40" rx="20" fill="#1b3a2d" stroke="#2ea043" stroke-width="1.5"/>
  <text x="425" y="466" text-anchor="middle" font-family="monospace" font-size="16" fill="#3fb950">Nest.js</text>

  <!-- Row 2 -->
  <!-- PostgreSQL -->
  <rect x="64"  y="500" width="156" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="142" y="526" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">PostgreSQL</text>

  <!-- MySQL -->
  <rect x="236" y="500" width="100" height="40" rx="20" fill="#3d2712" stroke="#d29922" stroke-width="1.5"/>
  <text x="286" y="526" text-anchor="middle" font-family="monospace" font-size="16" fill="#ffa657">MySQL</text>

  <!-- React -->
  <rect x="352" y="500" width="100" height="40" rx="20" fill="#1f3a5f" stroke="#1f6feb" stroke-width="1.5"/>
  <text x="402" y="526" text-anchor="middle" font-family="monospace" font-size="16" fill="#58a6ff">React.js</text>

  <!-- Divider -->
  <line x1="64" y1="580" x2="1016" y2="580" stroke="#30363d" stroke-width="1.5"/>

  <!-- Location + University -->
  <text x="64"  y="640" font-family="monospace" font-size="22" fill="#6e7681">📍 FCT Abuja, Nigeria</text>
  <text x="64"  y="690" font-family="monospace" font-size="22" fill="#6e7681">🎓 Babcock University · B.Sc CS</text>

  <!-- Contact info -->
  <text x="64"  y="770" font-family="monospace" font-size="20" fill="#6e7681">✉️ davidabe600@gmail.com</text>
  <text x="64"  y="820" font-family="monospace" font-size="20" fill="#6e7681">🔗 github.com/DTA563</text>

  <!-- Bottom bar -->
  <rect x="0" y="${H - 60}" width="${W}" height="60" fill="#161b22"/>
  <line x1="0" y1="${H - 60}" x2="${W}" y2="${H - 60}" stroke="#30363d" stroke-width="1"/>
  <text x="64"   y="${H - 22}" font-family="monospace" font-size="16" fill="#3fb950">⎇ main</text>
  <text x="160"  y="${H - 22}" font-family="monospace" font-size="16" fill="#6e7681">TypeScript · Node.js · PostgreSQL</text>
  <text x="${W - 64}" y="${H - 22}" text-anchor="end" font-family="monospace" font-size="16" fill="#6e7681">2026</text>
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

