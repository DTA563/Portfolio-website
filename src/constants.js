/* ─────────────────────────────────────────────────────────
   LINKS
   ─────────────────────────────────────────────────────── */
export const LINKS = {
  github:         'https://github.com/DTA563',
  smartBallot:    'https://github.com/DTA563/online-voting-system',
  faultlineRepo:  'https://github.com/DTA563/faultline',
  faultlineCrate: 'https://crates.io/crates/faultline-proxy',
  tattleRepo:     'https://github.com/DTA563/Tattle',
  tattleReleases: 'https://github.com/DTA563/Tattle/releases',
  benchpressRepo: 'https://github.com/DTA563/Benchpress',
  benchpressPypi: 'https://pypi.org/project/benchpress-ai/',
  tidemarkStore:  'https://apps.microsoft.com/detail/9plldzl4zlj3',
  tidemarkRepo:   'https://github.com/DTA563/Tidemark',
  ligatureStore:  'https://apps.microsoft.com/detail/9p03099j79qc',
  ligatureRepo:   'https://github.com/DTA563/Ligature',
  siwes:          'https://github.com/DTA563/SiwesRepo3',
  revertii:       'https://revertii.app',
  nextech:        'https://nextech.net.ng',
  linkedin:       'https://www.linkedin.com/in/abe-david-303175318/',
  email:          'mailto:davidabe600@gmail.com',
  cv:             '/david-abe-cv.pdf',
};

/* ─────────────────────────────────────────────────────────
   TAB CONFIG
   ─────────────────────────────────────────────────────── */
export const TABS = {
  readme:      { label: 'README.md',          activeColor: '#58a6ff' },
  smartballot: { label: 'smart-ballot.ts',    activeColor: '#58a6ff' },
  faultline:   { label: 'faultline.rs',       activeColor: '#3fb950' },
  tattle:      { label: 'tattle.rs',          activeColor: '#ffa657' },
  benchpress:  { label: 'benchpress.py',      activeColor: '#58a6ff' },
  tidemark:    { label: 'tidemark.rs',        activeColor: '#58a6ff' },
  ligature:    { label: 'ligature.rs',        activeColor: '#ffa657' },
  vero:        { label: 'vero-lending.ts',    activeColor: '#3fb950' },
  abode:       { label: 'abode-booking.ts',   activeColor: '#ffa657' },
  revertii:    { label: 'revertii.ts',        activeColor: '#bc8cff' },
  nextech:     { label: 'nextech-portal.ts',  activeColor: '#58a6ff' },
  meridian:    { label: 'meridian-engine.ts', activeColor: '#bc8cff' },
  siwes:       { label: 'siwes-portal.ts',    activeColor: '#bc8cff' },
  landscale:   { label: 'landscale-api.ts',   activeColor: '#3fb950' },
  experience:  { label: 'experience.json',    activeColor: '#ffa657' },
  contact:     { label: 'contact.json',       activeColor: '#58a6ff' },
  settings:    { label: 'settings.json',      activeColor: '#ffa657' },
};

/* ─────────────────────────────────────────────────────────
   EXPLORER NAVIGATION DATA (shared by Sidebar & MobileDrawer)
   ─────────────────────────────────────────────────────── */
export const PROJECT_ITEMS = [
  { id: 'smartballot', label: TABS.smartballot.label },
  { id: 'vero',        label: TABS.vero.label },
  { id: 'abode',       label: TABS.abode.label },
  { id: 'revertii',    label: TABS.revertii.label },
  { id: 'nextech',     label: TABS.nextech.label },
  { id: 'meridian',    label: TABS.meridian.label },
];

export const OPEN_SOURCE_ITEMS = [
  { id: 'faultline',  label: TABS.faultline.label },
  { id: 'tattle',     label: TABS.tattle.label },
  { id: 'benchpress', label: TABS.benchpress.label },
  { id: 'tidemark',   label: TABS.tidemark.label },
  { id: 'ligature',   label: TABS.ligature.label },
];

export const ARCHIVE_ITEMS = [
  { id: 'siwes',     label: TABS.siwes.label },
  { id: 'landscale', label: TABS.landscale.label },
];

export const CONTACT_LINK_ITEMS = [
  { iconKey: 'email',    href: LINKS.email,    label: 'davidabe600@gmail.com', download: null               },
  { iconKey: 'linkedin', href: LINKS.linkedin, label: 'LinkedIn',              download: null               },
  { iconKey: 'github',   href: LINKS.github,   label: 'github.com/DTA563',     download: null               },
  { iconKey: 'cv',       href: LINKS.cv,       label: 'Download CV',           download: 'David-Abe-CV.pdf' },
];

/* ─────────────────────────────────────────────────────────
   TERMINAL — initial boot messages (typed character by character)
   ─────────────────────────────────────────────────────── */
export const INITIAL_HISTORY = [
  { type: 'sys', text: 'David Abe Portfolio OS v2026.11' },
  { type: 'sys', text: 'TypeScript · Node.js · PostgreSQL · NestJS' },
  { type: 'sys', text: 'Type "help" for available commands.' },
];

/* ─────────────────────────────────────────────────────────
   TERMINAL — command resolver
   Returns { out?, err?, nav?, action? }
   ─────────────────────────────────────────────────────── */
const HELP = [
  '  about        → open README.md',
  '  projects     → list all projects',
  '  skills       → print tech stack',
  '  experience   → open work history',
  '  education    → print education',
  '  contact      → open contact form',
  '  settings     → open editor settings',
  '  email        → print email address',
  '  open <file>  → navigate to a file',
  '  ls           → list all files',
  '  whoami       → who is this?',
  '  theme <name> → switch color theme',
  '  clear        → clear terminal',
].join('\n');

const FILE_MAP = {
  readme:            'readme',
  'smart-ballot':    'smartballot',
  smartballot:       'smartballot',
  faultline:         'faultline',
  tattle:            'tattle',
  benchpress:        'benchpress',
  tidemark:          'tidemark',
  ligature:          'ligature',
  'vero-lending':    'vero',
  vero:              'vero',
  'abode-booking':   'abode',
  abode:             'abode',
  revertii:          'revertii',
  'nextech-portal':  'nextech',
  nextech:           'nextech',
  'meridian-engine': 'meridian',
  meridian:          'meridian',
  'siwes-portal':    'siwes',
  siwes:             'siwes',
  'landscale-api':   'landscale',
  landscale:         'landscale',
  experience:        'experience',
  contact:           'contact',
  settings:          'settings',
  'settings.json':   'settings',
};

export function resolveCommand(lower) {
  // Easter egg: theme switcher via CLI
  if (lower.startsWith('theme ')) {
    const target = lower.slice(6).trim();
    const valid = ['github-dark', 'dracula', 'monokai', 'one-dark'];
    if (valid.includes(target)) {
      return { out: `Switching theme to ${target}...`, action: { type: 'theme', value: target } };
    }
    return { err: `theme: '${target}' is not a valid theme. Available: github-dark, dracula, monokai, one-dark` };
  }

  // Easter egg: system crash
  if (lower === 'sudo rm -rf /') {
    return { out: 'Deleting files...\nDone. System destroyed.\nInitiating emergency system restore in 3 seconds...', action: { type: 'crash' } };
  }

  // Easter egg: matrix
  if (lower === 'matrix') {
    return { out: 'Entering the Matrix...\n10010101010010111010100101010101\n01010110101010100101010110101010\n11010101001010111010100101010101\nSystem status: SECURE. Welcome to the real world.', action: { type: 'matrix' } };
  }

  if (lower.startsWith('open ')) {
    const target = lower.slice(5).replace(/\.(ts|rs|py|json|md)$/, '').trim();
    const nav = FILE_MAP[target];
    if (nav) return { out: `Opening ${target}...`, nav };
    return { err: `open: ${target}: no such file` };
  }

  switch (lower) {
    case 'help':
      return { out: HELP };

    case 'about':
      return { out: 'Opening README.md...', nav: 'readme' };

    case 'contact':
      return { out: 'Opening contact.json...', nav: 'contact' };

    case 'experience':
      return { out: 'Opening experience.json...', nav: 'experience' };

    case 'settings':
      return { out: 'Opening settings.json...', nav: 'settings' };

    case 'email':
      return { out: '  davidabe600@gmail.com' };

    case 'projects':
      return { out: [
        '  /projects',
        '  ├── smart-ballot.ts     (Team Lead · MySQL · Socket.io)',
        '  ├── vero-lending.ts     (Sole developer · NestJS · private)',
        '  ├── abode-booking.ts    (Sole developer · NestJS · private)',
        '  ├── revertii.ts         (Co-founder · Next.js · live)',
        '  ├── nextech-portal.ts   (Full-stack · Express · live)',
        '  └── meridian-engine.ts  (Python · research · private)',
        '  /open-source',
        '  ├── faultline.rs        (Rust · API fault injection · crates.io)',
        '  ├── tattle.rs           (Rust · install tracing · Homebrew, Scoop)',
        '  ├── benchpress.py       (Python · prompt tests · PyPI)',
        '  ├── tidemark.rs         (Rust · Windows app · Microsoft Store)',
        '  └── ligature.rs         (Rust · Windows app · Microsoft Store)',
        '  /archive',
        '  ├── siwes-portal.ts',
        '  └── landscale-api.ts',
      ].join('\n') };

    case 'skills':
      return { out: [
        '  Languages:  TypeScript · JavaScript · Python · Rust · Java · SQL',
        '  Backend:    Node.js · Express · NestJS · HTTP/2 · WebSockets · Socket.io',
        '  Databases:  PostgreSQL · MySQL · SQLite · MongoDB · Prisma',
        '  Frontend:   React · Next.js · Tailwind CSS',
        '  Tools:      Git · GitHub Actions · Docker · Prometheus · SARIF · Playwright · Vitest · Supabase · Sanity CMS · Vercel · Render',
        '  Systems:    Tauri · Win32 API · MSIX · ptrace · seccomp-bpf',
      ].join('\n') };

    case 'education':
      return { out: [
        '  Babcock University · B.Sc Computer Science',
        '  Graduated July 2026 · Second Class Honours (Upper Division)',
        '  DBMS · Software Engineering · Web Design & Development',
      ].join('\n') };

    case 'ls':
      return { out: '  README.md  smart-ballot.ts  faultline.rs  tattle.rs  benchpress.py  tidemark.rs  ligature.rs  vero-lending.ts  abode-booking.ts  revertii.ts  nextech-portal.ts  meridian-engine.ts  siwes-portal.ts  landscale-api.ts  experience.json  contact.json  settings.json' };

    case 'whoami':
      return { out: '  david abe: full-stack engineer, backend-biased, based in abuja, nigeria.' };

    default:
      return { err: `bash: ${lower}: command not found. Type "help" for available commands.` };
  }
}
