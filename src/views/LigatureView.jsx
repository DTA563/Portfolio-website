import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Rust',        'orange'],
  ['Tauri',       'blue'],
  ['React 19',    'blue'],
  ['TypeScript',  'blue'],
  ['Windows API', 'default'],
  ['SQLite',      'default'],
];

const ADR = {
  comment: '// ADR-001: Out-of-Process Keyboard Hook',
  rows: [
    ['Context',   '#8b949e', 'To work in browsers, Notepad, email and editors, Ligature has to see keystrokes everywhere. Injecting a DLL into every program is risky.'],
    ['Decision',  '#58a6ff', 'Use an out-of-process Windows keyboard hook and send corrections back with SendInput.'],
    ['Status',    '#3fb950', 'Implemented · Shipped'],
    ['Reasoning', '#c9d1d9', "It works across most apps without injecting code into other programs and without admin rights. The hook does almost no work and always passes the key through, so a bug can't block your typing."],
  ],
};

const POINTS = [
  'Fail-open by design: the keyboard hook allocates nothing, does no disk or window work, catches panics and always passes the key on.',
  'Typed text lives only in a RAM buffer of at most 32 characters, wiped at word boundaries, shortcuts and focus changes. Nothing you type is written to disk or logs, and there is no network activity.',
  "Pauses itself where it shouldn't act: password fields, admin windows, terminals, IDEs, password managers, remote desktop, fullscreen apps and active input-method editors.",
  'Instant Backspace undo that learns words you never want corrected, and one shortcut (Ctrl+Alt+P) to pause everything.',
  'Includes Nigerian English and Nigerian Pidgin word lists, so local words aren\'t "fixed" by mistake.',
  'Runs as a standard user and never asks for admin rights.',
  'A privacy audit test and dependency checks back up the offline and no-storage claims.',
  'Shipped it properly: Rust unit and property tests, CI and release workflows on GitHub, and MSIX packaging for the Microsoft Store.',
];

export default function LigatureView({ openTab }) {
  return (
    <ProjectView
      file="ligature.rs"
      openTab={openTab}
      title="Ligature"
      meta="Dec 2026 · Built solo · Open source"
      badge="live on Microsoft Store"
      badgeVariant="green"
      secondaryBadge="open source"
      secondaryBadgeVariant="default"
      iconColorClass="text-[#ffa657]"
      summaryBorderClass="border-[#d29922]/40"
      links={[
        { label: 'Microsoft Store', href: LINKS.ligatureStore, icon: 'external' },
        { label: 'View Repo', href: LINKS.ligatureRepo, icon: 'github' },
      ]}
      summary="Ligature is an offline typing assistant for Windows. It fixes everyday typos, capitalises sentences and expands text snippets in any app, and it understands Nigerian English and Pidgin. Nothing you type is saved or sent anywhere. It's free on the Microsoft Store, and the code is open source."
      role="Role: Sole developer · Rust input engine, React UI and Store packaging"
      adr={ADR}
      points={POINTS}
      stack={STACK}
    />
  );
}
