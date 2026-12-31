import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Python',         'blue'],
  ['Typer',          'default'],
  ['httpx',          'default'],
  ['SQLite',         'default'],
  ['GitHub Actions', 'purple'],
];

const ADR = {
  comment: '// ADR-001: Cache every response',
  rows: [
    ['Context',   '#8b949e', 'Changing a prompt can quietly break a feature, and calling a paid model on every test run is slow and costs money.'],
    ['Decision',  '#58a6ff', 'Cache every response in a local SQLite database, keyed by a hash of the provider, model, settings and full input, and diff new runs against a saved baseline.'],
    ['Status',    '#3fb950', 'Implemented · Released on PyPI'],
    ['Reasoning', '#c9d1d9', 'Unchanged tests replay from the cache with no API calls. Any edit to the prompt or settings changes the key, so only the cases you touched call the model again.'],
  ],
};

const POINTS = [
  'Test suites are written in YAML or TOML next to your code. benchpress init creates starter files and benchpress run runs them.',
  'Eleven kinds of check: JSON schema, JSON path, regex, contains and not-contains, limits on tokens, latency and cost, tool calls, custom Python, and a cached LLM judge.',
  'Responses are cached in a local SQLite database, so repeat runs work offline and cost nothing.',
  'Golden baselines are saved in Git, and runs flag regressions, token changes and output diffs against them.',
  'Runs cases and several models in parallel and compares models side by side in one table.',
  'Talks to OpenAI, Anthropic, Gemini, Ollama and OpenAI-compatible APIs directly over HTTP, with no vendor libraries.',
  'Writes JSON output and GitHub Actions job summaries so CI and scripts can read the results.',
  'Shipped it properly: Python tests, CI, and a PyPI release you can install with pip or uv.',
];

const INSTALL = [
  { label: 'pip',    command: 'pip install benchpress-ai' },
  { label: 'uv',     command: 'uv tool install benchpress-ai' },
  { label: 'Try it', command: 'benchpress init --provider openai && benchpress run' },
];

const DEMO = {
  src: '/demos/benchpress-demo.svg',
  alt: 'Terminal output from Benchpress. One cached test passes, and one fails with a regression that shows a token increase and a diff against the saved baseline.',
  caption: 'Illustrative demo, not a live recording.',
  width: 880,
  height: 420,
};

export default function BenchpressView({ openTab }) {
  return (
    <ProjectView
      file="benchpress.py"
      openTab={openTab}
      title="Benchpress"
      meta="Dec 2026 · Built solo · Open source (MIT)"
      badge="open source"
      badgeVariant="green"
      iconColorClass="text-[#58a6ff]"
      summaryBorderClass="border-[#1f6feb]/40"
      links={[
        { label: 'View Repo', href: LINKS.benchpressRepo, icon: 'github' },
        { label: 'PyPI', href: LINKS.benchpressPypi, icon: 'package' },
      ]}
      demo={DEMO}
      summary="Benchpress is a test runner for prompts. You write checks in a YAML file, run benchpress, and it tells you when a change to a prompt or model breaks something. It saves known-good answers as baselines, caches responses so repeat runs cost nothing, and shows token and output changes as a diff. It is published on PyPI and works with OpenAI, Anthropic, Gemini and Ollama."
      role="Role: Sole developer · Python CLI, providers, cache, assertions and packaging"
      adr={ADR}
      points={POINTS}
      install={INSTALL}
      stack={STACK}
    />
  );
}
