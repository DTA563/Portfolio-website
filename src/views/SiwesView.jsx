import { FolderGit2, Github } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import Point from '../ui/Point.jsx';
import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['HTML / CSS',  'default'],
  ['JavaScript',  'blue'],
  ['Node.js',     'green'],
  ['MySQL',       'orange'],
];

const SCHEMA_ROWS = [
  {
    table: 'students',
    color: '#bc8cff',
    fields: '(id, name, matric_no, email, supervisor_id, password_hash)',
    highlight: 'supervisor_id',
    highlightColor: '#ffa657',
    relations: [
      { arrow: 'belongs_to', target: 'supervisors', color: '#3fb950' },
      { arrow: 'has_many',   target: 'logbooks',    color: '#ffa657' },
    ],
  },
  {
    table: 'supervisors',
    color: '#3fb950',
    fields: '(id, name, department, email)',
    relations: [
      { arrow: 'has_many', target: 'students', color: '#bc8cff' },
    ],
  },
  {
    table: 'logbooks',
    color: '#ffa657',
    fields: '(id, student_id, entry_date, activities, sign_off_status)',
    highlight: 'student_id',
    highlightColor: '#bc8cff',
    relations: [
      { arrow: 'belongs_to', target: 'students', color: '#bc8cff' },
    ],
  },
];

export default function SiwesView({ openTab }) {
  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <ViewBreadcrumb file="siwes-portal.ts" onBack={openTab ? () => openTab('readme') : undefined} />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <div className="flex items-center gap-2">
                <FolderGit2 size={20} className="text-[#bc8cff] shrink-0" />
                <h1 className="text-2xl font-bold text-[#e6edf3] font-mono">SIWES Portal</h1>
              </div>
              <Chip label="solo · full-lifecycle" variant="purple" />
            </div>
            <p className="font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
              June 2025 · Sole Developer
            </p>
          </div>
          <a
            href={LINKS.siwes}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            <Github size={12} /> View Repo
          </a>
        </div>
      </div>

      <div className="bg-[#161b22] border border-[#8b5cf6]/30 rounded-lg p-5">
        <p className="text-[#c9d1d9] leading-relaxed">
          Every Computer Science student in Nigeria does a 6-month industrial internship (SIWES) and has to submit weekly logbooks. 
          The manual paper process was a headache: logbooks frequently got lost, and supervisors had to sign them by hand. 
          I built this portal <span className="text-[#bc8cff] font-mono">entirely from scratch</span>, solo, to move the entire student-supervisor workflow online. 
          It was my first time handling a project alone from database schema design through to live deployment.
        </p>
      </div>

      {/* Schema diagram */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Relational Schema Design
        </h2>
        <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono overflow-x-auto" style={{ fontSize: '12px' }}>
          <p className="text-[#6e7681] mb-3">
            {`-- Three-entity model, FK constraints enforced at the DB layer`}
          </p>
          {SCHEMA_ROWS.map(({ table, color, fields, highlight, highlightColor, relations }, idx) => {
            /* render fields with optional highlighted FK column */
            const fieldDisplay = highlight
              ? fields.replace(highlight, `§${highlight}§`)
              : fields;
            const parts = fieldDisplay.split('§');

            return (
              <div key={table} className={idx > 0 ? 'mt-3' : ''}>
                <p>
                  <span style={{ color }}>{table}</span>{' '}
                  <span className="text-[#8b949e]">
                    {parts.map((part, i) =>
                      part === highlight
                        ? <span key={i} style={{ color: highlightColor }}>{part}</span>
                        : part
                    )}
                  </span>
                </p>
                {relations.map(({ arrow, target, color: rc }) => (
                  <p key={target} className="pl-5 text-[#4b5563]">
                    └── {arrow} →{' '}
                    <span style={{ color: rc }}>{target}</span>
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Key engineering points */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
          ## Key Engineering Points
        </h2>
        <ul className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-3">
          <Point>Role-based authentication: students, supervisors, and coordinators each have gated access with server-side session management.</Point>
          <Point>Three-entity relational schema with FK constraints enforced at the database level, not just in application code.</Point>
          <Point>Responsive frontend interface for cross-device log submission and supervisor sign-off.</Point>
          <Point>Sole developer: owned every layer from schema design to deployment, end to end.</Point>
        </ul>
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
