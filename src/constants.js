/* ─────────────────────────────────────────────────────────
   LINKS
   ─────────────────────────────────────────────────────── */
export const LINKS = {
  github:      'https://github.com/DTA563',
  smartBallot: 'https://github.com/DTA563/online-voting-system',
  siwes:       'https://github.com/DTA563/SiwesRepo3',
  linkedin:    'https://www.linkedin.com/in/abe-david-303175318/',
  email:       'mailto:davidabe600@gmail.com',
  // Once your CV is in /public/david-abe-cv.pdf, change this to '/david-abe-cv.pdf'
  cv:          '/david-abe-cv.pdf',
};

/* ─────────────────────────────────────────────────────────
   TAB CONFIG
   ─────────────────────────────────────────────────────── */
export const TABS = {
  readme:      { label: 'README.md',        activeColor: '#58a6ff' },
  smartballot: { label: 'smart-ballot.ts',  activeColor: '#58a6ff' },
  siwes:       { label: 'siwes-portal.ts',  activeColor: '#bc8cff' },
  landscale:   { label: 'landscale-api.ts', activeColor: '#3fb950' },
  experience:  { label: 'experience.json',  activeColor: '#ffa657' },
  contact:     { label: 'contact.json',     activeColor: '#58a6ff' },
};

/* ─────────────────────────────────────────────────────────
   TERMINAL — initial boot messages (typed character by character)
   ─────────────────────────────────────────────────────── */
export const INITIAL_HISTORY = [
  { type: 'sys', text: 'David Abe Portfolio OS v2026.06' },
  { type: 'sys', text: 'TypeScript · Node.js · PostgreSQL · Nest.js' },
  { type: 'sys', text: 'Type "help" for available commands.' },
];

/* ─────────────────────────────────────────────────────────
   TERMINAL — command resolver
   Returns { out?, err?, nav? }
   ─────────────────────────────────────────────────────── */
const HELP = [
  '  about        → open README.md',
  '  projects     → list all projects',
  '  skills       → print tech stack',
  '  experience   → open work history',
  '  education    → print education',
  '  contact      → open contact form',
  '  email        → print email address',
  '  open <file>  → navigate to a file',
  '  ls           → list all files',
  '  whoami       → who is this?',
  '  clear        → clear terminal',
].join('\n');

const FILE_MAP = {
  readme:          'readme',
  'smart-ballot':  'smartballot',
  smartballot:     'smartballot',
  'siwes-portal':  'siwes',
  siwes:           'siwes',
  'landscale-api': 'landscale',
  landscale:       'landscale',
  experience:      'experience',
  contact:         'contact',
};

export function resolveCommand(lower) {
  if (lower.startsWith('open ')) {
    const target = lower.slice(5).replace(/\.(ts|json|md)$/, '').trim();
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

    case 'email':
      return { out: '  davidabe600@gmail.com' };

    case 'projects':
      return { out: [
        '  /projects',
        '  ├── smart-ballot.ts     (Lead · 17k voters · MySQL ACID)',
        '  ├── siwes-portal.ts     (Solo · Full lifecycle · Auth)',
        '  └── landscale-api.ts    (Production · Nest.js · 15+ Tests)',
      ].join('\n') };

    case 'skills':
      return { out: [
        '  Languages:  TypeScript · JavaScript · Python · Java · SQL',
        '  Backend:    Node.js · Express.js · Nest.js',
        '  Databases:  PostgreSQL · MySQL',
        '  Frontend:   React.js / Tailwind CSS',
        '  Tools:      Git · GitHub · Vercel · Render',
      ].join('\n') };

    case 'education':
      return { out: [
        '  Babcock University · B.Sc Computer Science',
        '  GPA: 4.35 / 5.0 · Expected July 2026',
        '  DBMS · Software Engineering · SQL Fundamentals',
      ].join('\n') };

    case 'ls':
      return { out: '  README.md  smart-ballot.ts  siwes-portal.ts  landscale-api.ts  experience.json  contact.json' };

    case 'whoami':
      return { out: '  david abe — full-stack engineer, backend-biased, based in abuja, nigeria.' };

    default:
      return { err: `bash: ${lower}: command not found. Type "help" for available commands.` };
  }
}
