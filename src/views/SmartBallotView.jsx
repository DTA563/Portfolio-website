import { FolderGit2, Github } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import Point from '../ui/Point.jsx';
import VoteDiagram from '../ui/VoteDiagram.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['React.js',    'blue'],
  ['TypeScript',  'blue'],
  ['Node.js',     'green'],
  ['Express.js',  'green'],
  ['MySQL',       'orange'],
];

const ADR_ROWS = [
  ['Context',   '#8b949e', 'Selecting a database for a write-heavy concurrent voting system where ballot integrity is non-negotiable.'],
  ['Decision',  '#58a6ff', 'MySQL with InnoDB engine and row-level locking.'],
  ['Status',    '#3fb950', 'Accepted · Implemented · Deployed'],
  ['Reasoning', '#c9d1d9', "InnoDB's row-level locking prevents race conditions on concurrent submissions. NoSQL document stores risk eventual consistency under heavy write load — unacceptable where every vote must count exactly once."],
];

export default function SmartBallotView() {
  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <div className="flex items-center gap-2">
              <FolderGit2 size={20} className="text-[#58a6ff] shrink-0" />
              <h1 className="text-2xl font-bold text-[#e6edf3] font-mono">SmartBallot</h1>
            </div>
            <Chip label="flagship" variant="blue" />
          </div>
          <p className="font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
            March 2026 · Lead Backend Developer · Team Project
          </p>
        </div>
        <a
          href={LINKS.smartBallot}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-colors"
        >
          <Github size={12} /> View Repo
        </a>
      </div>

      {/* Summary card */}
      <div className="bg-[#161b22] border border-[#1f6feb]/40 rounded-lg p-5">
        <p className="text-[#c9d1d9] leading-relaxed">
          Babcock University has <span className="text-[#58a6ff] font-mono font-semibold">17,000 students</span>. 
          In previous elections, the server regularly crashed due to write bottlenecks when everyone voted at once. 
          As the Lead Backend Developer, I design-tested the database transactions in MySQL using InnoDB row-level locking. 
          This ensured that if 100 students clicked "vote" at the exact same millisecond, the database resolved them safely instead of locking up or double-counting.
        </p>
        <p className="font-mono text-[#6e7681] mt-2" style={{ fontSize: '11px' }}>
          Role: Lead Backend Developer · Database Architect · Project Lead
        </p>
      </div>

      {/* Architecture diagram */}
      <div>
        <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## System Architecture
        </p>
        <VoteDiagram />
      </div>

      {/* ADR block */}
      <div>
        <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Architecture Decision Record
        </p>
        <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono text-sm space-y-2 overflow-x-auto">
          <p className="text-[#6e7681] mb-1" style={{ fontSize: '10px' }}>// ADR-001 — Database Technology Selection</p>
          {ADR_ROWS.map(([key, color, value]) => (
            <p key={key}>
              <span className="text-[#bc8cff]">{key}:</span>{' '}
              <span style={{ color }}>{value}</span>
            </p>
          ))}
        </div>
      </div>

      {/* Key contributions */}
      <div>
        <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Key Engineering Work
        </p>
        <ul className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-3">
          <Point>Took ownership of the database schema design, setting up tables with tight foreign keys and indexes to optimize write speed.</Point>
          <Point>Wrote the core Express transaction logic to ensure that if a voter disconnected mid-submission, the database rolled back cleanly instead of leaving partial state.</Point>
          <Point>Implemented JWT authentication and a request deduplication cache to block bots from submitting duplicate ballots.</Point>
          <Point>Contributed heavily to the React frontend, keeping the client state in sync with the serverless API.</Point>
        </ul>
      </div>

      {/* Stack chips */}
      <div>
        <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>## Stack</p>
        <div className="flex flex-wrap gap-2">
          {STACK.map(([label, variant]) => (
            <Chip key={label} label={label} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
}
