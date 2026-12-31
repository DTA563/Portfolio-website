import { FolderGit2, Github } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import Point from '../ui/Point.jsx';
import VoteDiagram from '../ui/VoteDiagram.jsx';
import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['React.js',    'blue'],
  ['TypeScript',  'blue'],
  ['Node.js',     'green'],
  ['Express.js',  'green'],
  ['MySQL',       'orange'],
  ['Socket.io',   'purple'],
];

const ADR_ROWS = [
  ['Context',   '#8b949e', 'Selecting a database for a write-heavy concurrent voting system where ballot integrity is non-negotiable.'],
  ['Decision',  '#58a6ff', 'MySQL with InnoDB engine and row-level locking.'],
  ['Status',    '#3fb950', 'Accepted · Implemented · Deployed'],
  ['Reasoning', '#c9d1d9', "InnoDB's row-level locking prevents race conditions on concurrent submissions. NoSQL document stores risk eventual consistency under heavy write load, unacceptable where every vote must count exactly once."],
];

export default function SmartBallotView({ openTab }) {
  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <ViewBreadcrumb file="smart-ballot.ts" onBack={openTab ? () => openTab('readme') : undefined} />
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
              March 2026 · Team Lead · Team Project
            </p>
          </div>
          <a
            href={LINKS.smartBallot}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            <Github size={12} /> View Repo
          </a>
        </div>
      </div>

      {/* Summary card */}
      <div className="bg-[#161b22] border border-[#1f6feb]/40 rounded-lg p-5">
        <p className="text-[#c9d1d9] leading-relaxed">
          After three years voting in school elections with systems that were often slow or unresponsive at peak time, confusing to navigate, and gave voters no visibility into turnout as it happened, I wanted to build something more dependable, which is also why SmartBallot shows live turnout in real time instead of leaving that opaque until results day.
        </p>
        <p className="font-mono text-[#6e7681] mt-2" style={{ fontSize: '11px' }}>
          Role: Team Lead · Backend Lead · Database Architect · Project Manager
        </p>
      </div>

      {/* Architecture diagram */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## System Architecture
        </h2>
        <VoteDiagram />
      </div>

      {/* ADR block */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Architecture Decision Record
        </h2>
        <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono text-sm space-y-2 overflow-x-auto">
          <p className="text-[#6e7681] mb-1" style={{ fontSize: '10px' }}>// ADR-001: Database Technology Selection</p>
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
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Key Engineering Work
        </h2>
        <ul className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-3">
          <Point>Designed the database schema for structural voter anonymity: the votes table has no user_id column at all, so no query can ever link a cast ballot back to a voter.</Point>
          <Point>Prevented double-voting race conditions with a UNIQUE constraint on (user_id, election_id) combined with InnoDB transactions. MySQL's own row-level locking on that constraint forces simultaneous requests to resolve safely instead of double-counting.</Point>
          <Point>Bucketed vote timestamps to the hour rather than storing them precisely, to prevent timing-correlation attacks that could otherwise de-anonymize a voter.</Point>
          <Point>Built three-tier role-based access control (Voter, Admin, Super Admin) with JWT authentication that re-validates account status against the database on every request.</Point>
          <Point>Added real-time updates via Socket.io: live turnout counts and admin actions like forced logout broadcast to connected clients without polling.</Point>
        </ul>
      </div>

      {/* Stack chips */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>## Stack</h2>
        <div className="flex flex-wrap gap-2">
          {STACK.map(([label, variant]) => (
            <Chip key={label} label={label} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
}
