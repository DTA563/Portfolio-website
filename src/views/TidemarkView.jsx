import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Rust',       'orange'],
  ['Tauri',      'blue'],
  ['React 19',   'blue'],
  ['TypeScript', 'blue'],
  ['SQLite',     'default'],
  ['Playwright', 'purple'],
];

const ADR = {
  comment: '// ADR-001: Private Commit Memory & Theil–Sen Trend',
  rows: [
    ['Context',   '#8b949e', "Task Manager shows working-set memory, which jumps around with normal use, so it's hard to tell a real leak from busy work."],
    ['Decision',  '#58a6ff', "Track each app's private commit memory over time and fit a Theil–Sen trend line to it."],
    ['Status',    '#3fb950', 'Implemented · Shipped'],
    ['Reasoning', '#c9d1d9', "Commit memory is what an app has actually asked Windows to reserve, so it climbs when something leaks and doesn't swing with caching. Theil–Sen uses the median of many slopes, so a few spikes can't fake a leak."],
  ],
};

const POINTS = [
  'Wrote the memory sampler in Rust. It runs quietly in the system tray. The React window is only created when you open it and is destroyed when you close it.',
  'Detects steady leaks from the trend, and filters out normal foreground work, garbage-collection spikes, indexing and sleep or resume.',
  'Groups multi-process apps such as browsers and Electron apps into one row, so you see one line per app.',
  "Stays quiet when you're busy: alerts pause during fullscreen games, presentations and quiet hours, and you can snooze an app for 24 hours or ignore it.",
  'Local only: no accounts, no telemetry and no network requests. Data sits in a local SQLite database, with 1 to 90 days of retention, CSV export and a one-click wipe.',
  'Runs as a standard user and never asks for admin rights.',
  'Built with accessibility in mind: plain-text summaries of the charts for screen readers, a reduce-transparency option and reduced-motion support.',
  'Shipped it properly: Rust unit tests, Vitest and Playwright on the UI, CI and release workflows on GitHub, and MSIX packaging for the Microsoft Store.',
];

export default function TidemarkView({ openTab }) {
  return (
    <ProjectView
      file="tidemark.rs"
      openTab={openTab}
      title="Tidemark"
      meta="Dec 2026 · Built solo · Open source"
      badge="live on Microsoft Store"
      badgeVariant="green"
      secondaryBadge="open source"
      secondaryBadgeVariant="default"
      iconColorClass="text-[#58a6ff]"
      summaryBorderClass="border-[#1f6feb]/40"
      links={[
        { label: 'Microsoft Store', href: LINKS.tidemarkStore, icon: 'external' },
        { label: 'View Repo', href: LINKS.tidemarkRepo, icon: 'github' },
      ]}
      summary="Tidemark is a small Windows tray app that watches memory over time and tells you, in one plain sentence, whether an app is slowly leaking memory and which one. It never closes anything for you and never changes anything without asking. It's free on the Microsoft Store, and the code is open source."
      role="Role: Sole developer · Rust backend, React UI and Store packaging"
      adr={ADR}
      points={POINTS}
      stack={STACK}
    />
  );
}
