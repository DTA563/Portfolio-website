import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Rust',       'orange'],
  ['hyper',      'blue'],
  ['rustls',     'blue'],
  ['ratatui',    'default'],
  ['Docker',     'purple'],
  ['Prometheus', 'default'],
];

const ADR = {
  comment: '// ADR-001: Seeded, replayable faults',
  rows: [
    ['Context',   '#8b949e', "A test that injects random failures is useless if you can't reproduce the run that failed."],
    ['Decision',  '#58a6ff', 'Drive every random choice from one seeded ChaCha8 generator that can be set with --seed.'],
    ['Status',    '#3fb950', 'Implemented · Released'],
    ['Reasoning', '#c9d1d9', 'A failing CI run can be replayed with the same seed instead of hoping it happens again. When no rule matches, traffic passes through untouched, byte for byte.'],
  ],
};

const POINTS = [
  'Proxies HTTP/1.1, HTTPS, HTTP/2 without TLS (including gRPC trailers) and WebSockets.',
  'Six kinds of fault: latency (four delay distributions), HTTP errors, cut-off response bodies, bandwidth throttling, corrupted bytes or JSON, and dropped connections.',
  'Rules can match on method, path, headers, query parameters and fields inside the JSON body.',
  'A control API and hot reload let you switch rules on and off, or edit the config file, while tests are running.',
  'A terminal UI shows requests as they happen, in colour, with rules you can toggle.',
  'Prometheus metrics and machine-readable JSON events make it easy to use from CI and scripts.',
  'Shipped it properly: Rust unit and integration tests, CI, a non-root Docker image, and installs through crates.io, Homebrew and prebuilt binaries.',
];

const INSTALL = [
  { label: 'Cargo',    command: 'cargo install faultline-proxy' },
  { label: 'Homebrew', command: 'brew tap DTA563/tap && brew install faultline' },
  { label: 'Docker',   command: 'docker pull ghcr.io/dta563/faultline:latest' },
  { label: 'Try it',   command: 'faultline --listen 127.0.0.1:8080 --upstream https://api.example.com --latency 200ms..1500ms --error-rate 0.15 --seed 42' },
];

const DEMO = {
  src: '/demos/faultline-demo.svg',
  alt: 'Animated terminal interface of faultline. A table of fault rules is switched on and off while colour-coded request logs appear.',
  caption: 'Illustrative animated demo, not a live recording.',
  width: 920,
  height: 510,
};

export default function FaultlineView({ openTab }) {
  return (
    <ProjectView
      file="faultline.rs"
      openTab={openTab}
      title="faultline"
      meta="Dec 2026 · Built solo · Open source (MIT or Apache-2.0)"
      badge="open source"
      badgeVariant="green"
      iconColorClass="text-[#3fb950]"
      summaryBorderClass="border-[#2ea043]/40"
      links={[
        { label: 'View Repo', href: LINKS.faultlineRepo, icon: 'github' },
        { label: 'crates.io', href: LINKS.faultlineCrate, icon: 'package' },
      ]}
      demo={DEMO}
      summary="faultline is a reverse proxy that breaks your API calls on purpose. Put it between your app and an API it depends on, then add delays, errors, cut-off responses or dropped connections to see how your code copes. Every run uses a seed, so a failure that shows up in CI can be replayed exactly. It is published on crates.io and as a Docker image."
      role="Role: Sole developer · Rust proxy, fault injectors, terminal UI and packaging"
      adr={ADR}
      points={POINTS}
      install={INSTALL}
      stack={STACK}
    />
  );
}
