import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Rust',           'orange'],
  ['ptrace',         'blue'],
  ['seccomp-bpf',    'blue'],
  ['SARIF',          'default'],
  ['GitHub Actions', 'purple'],
];

const ADR = {
  comment: '// ADR-001: A different tracer per operating system',
  rows: [
    ['Context',   '#8b949e', 'Install scripts can read secret files, call unknown servers or write outside your project, and that is hard to see while it happens.'],
    ['Decision',  '#58a6ff', 'Trace the command from outside with a different method on each system: ptrace with a seccomp-bpf fast path on Linux, a hook DLL on Windows and an interpose library on macOS.'],
    ['Status',    '#3fb950', 'Implemented · Released'],
    ['Reasoning', '#c9d1d9', "None of them needs admin rights or a background service by default. On Linux, the seccomp fast path cuts overhead from about 2.7x to about 1.4x on the project's own CI benchmark."],
  ],
};

const POINTS = [
  'Traces file reads, network connections, writes and child processes for a command and everything it starts, then prints a short verdict. Strict mode exits with an error code so CI can fail the build.',
  'Works out which package did what from process ancestry and npm, Cargo and pip build metadata, for example npm to sh to node running a postinstall script.',
  'Built a separate tracer for each system: ptrace with a seccomp fast path on Linux, an import-table hook DLL on Windows and an interpose library on macOS.',
  'Matches network connections to hostnames by reading DNS replies and the TLS handshake, so you see names and not just IP addresses.',
  'Ships presets for npm, pip, uv and Cargo, a baseline file to silence known-good behaviour, and an interactive mode to allow or block each action.',
  'Writes JSON and SARIF, so results appear as annotations in GitHub code scanning. There is also a GitHub Action.',
  'No telemetry: the build bans HTTP client libraries, and every release has checksums, an SBOM and build attestations.',
  'Shipped it properly: Rust unit tests, CI, security and contributing docs, and installers for Linux, macOS and Windows plus Homebrew and Scoop.',
];

const INSTALL = [
  { label: 'Homebrew', command: 'brew tap DTA563/tap && brew install tattle' },
  { label: 'Scoop',    command: 'scoop bucket add dta563 https://github.com/DTA563/scoop-bucket && scoop install dta563/tattle' },
  { label: 'Try it',   command: 'tattle run --preset npm --strict -- npm install' },
];

const DEMO = {
  src: '/demos/tattle-demo.svg',
  alt: 'Terminal output from Tattle tracing an npm install. It flags a secret file read, a connection to an unknown host and a file written outside the workspace, then exits with code 1 in strict mode.',
  caption: 'Illustrative demo, not a live recording.',
  width: 880,
  height: 390,
};

export default function TattleView({ openTab }) {
  return (
    <ProjectView
      file="tattle.rs"
      openTab={openTab}
      title="Tattle"
      meta="Dec 2026 · Built solo · Open source (MIT)"
      badge="open source"
      badgeVariant="green"
      iconColorClass="text-[#ffa657]"
      summaryBorderClass="border-[#d29922]/40"
      links={[
        { label: 'View Repo', href: LINKS.tattleRepo, icon: 'github' },
        { label: 'Releases', href: LINKS.tattleReleases, icon: 'package' },
      ]}
      demo={DEMO}
      summary="Tattle watches what a command does while it runs and tells you if it does something suspicious. Run it in front of npm install and it reports which files were read, which hosts were contacted and what was written outside your project, and which package did it. It runs on Linux, Windows and macOS, needs no admin rights by default, and sends nothing anywhere."
      role="Role: Sole developer · Rust tracing engine, per-system hooks, CLI and release pipeline"
      adr={ADR}
      points={POINTS}
      install={INSTALL}
      stack={STACK}
    />
  );
}
