import { FolderGit2, ChevronRight } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';

const STACK = [
  ['Nest.js',      'green'],
  ['TypeScript',   'blue'],
  ['PostgreSQL',   'blue'],
  ['Unit Testing', 'default'],
];

const CONTRIBUTIONS = [
  {
    title:  'Nest.js Dependency Injection',
    color:  '#58a6ff',
    detail: "Implemented scalable backend modules using Nest.js's DI container, decoupling business logic from controllers and enabling clean, isolated unit testing per feature.",
  },
  {
    title:  'PostgreSQL Data Layer',
    color:  '#ffa657',
    detail: 'Managed complex relational data operations and contributed to query optimisation for core platform features running against a live PostgreSQL database.',
  },
  {
    title:  'Test-First Sprint Delivery',
    color:  '#3fb950',
    detail: 'Wrote isolated unit tests before every peer-review submission (15+ tests across the engagement).',
  },
];

export default function LandscaleView({ openTab }) {
  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <ViewBreadcrumb file="landscale-api.ts" onBack={openTab ? () => openTab('readme') : undefined} />
        <div className="flex items-center gap-2.5 mb-1">
          <FolderGit2 size={20} className="text-[#3fb950]" />
          <h1 className="text-2xl font-bold text-[#e6edf3] font-mono">LandScale Backend</h1>
          <Chip label="production" variant="green" />
        </div>
        <p className="font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
          Nov 2025 – Jan 2026 · Backend Developer Intern · Agile
        </p>
      </div>

      <div className="bg-[#161b22] border border-[#2ea043]/30 rounded-lg p-5">
        <p className="text-[#c9d1d9] leading-relaxed">
          This was my first internship working inside a professional engineering team. 
          I joined Landscale as a backend intern, working directly on their core <span className="text-[#3fb950] font-mono">Nest.js / PostgreSQL API</span>. 
          My mentor enforced a strict test-coverage policy: no pull requests could be merged to main without corresponding unit tests. 
          I wrote <span className="text-[#3fb950] font-mono font-semibold">15+ unit tests</span>, which caught quite a few of my own bugs before they ever hit production!
        </p>
        <p className="font-mono text-[#6e7681] mt-2" style={{ fontSize: '11px' }}>
          Note: Codebase is private property of Landscale.
        </p>
      </div>

      {/* Contributions */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Engineering Contributions
        </h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-5">
          {CONTRIBUTIONS.map(({ title, color, detail }) => (
            <div key={title} className="flex items-start gap-3">
              <ChevronRight size={14} className="text-[#3fb950] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold font-mono" style={{ color }}>{title}</p>
                <p className="text-[#8b949e] text-sm mt-0.5 leading-relaxed">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What Agile meant in practice */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Agile Workflow
        </h2>
        <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono overflow-x-auto" style={{ fontSize: '12px' }}>
          <p className="text-[#6e7681] mb-2">// Sprint cycle (repeated weekly)</p>
          {[
            ['1', '#58a6ff',  'Pull sprint ticket from backlog'],
            ['2', '#bc8cff',  'Implement Nest.js module / feature'],
            ['3', '#3fb950',  'Write isolated unit test(s)'],
            ['4', '#ffa657',  'Submit pull request → peer review'],
            ['5', '#e6edf3',  'Merge to main on approval'],
          ].map(([step, color, text]) => (
            <p key={step} className="text-[#8b949e]">
              <span style={{ color }}>step {step}:</span> {text}
            </p>
          ))}
        </div>
      </div>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-2">
        {STACK.map(([label, variant]) => (
          <Chip key={label} label={label} variant={variant} />
        ))}
      </div>
    </div>
  );
}
