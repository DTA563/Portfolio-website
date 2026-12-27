const NODES = [
  { x: 4,   label: 'React Client',    sub: 'POST /api/vote', sub2: '+ JWT Bearer',  stroke: '#30363d', tc: '#58a6ff' },
  { x: 171, label: 'Auth Middleware', sub: 'Verify JWT',     sub2: 'Guard Check',   stroke: '#30363d', tc: '#3fb950' },
  { x: 338, label: 'Vote Controller', sub: 'Status Check',   sub2: 'BEGIN TXN',     stroke: '#30363d', tc: '#bc8cff' },
  { x: 505, label: 'MySQL InnoDB',   sub: 'Row-Level Lock', sub2: 'ACID · COMMIT', stroke: '#d29922', tc: '#ffa657' },
];

export default function VoteDiagram() {
  return (
    <div className="rounded-lg border border-[#30363d] overflow-hidden">
      <div className="bg-[#161b22] px-4 py-2 border-b border-[#30363d]">
        <p className="font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
          <span style={{ color: '#bc8cff' }}>// </span>
          Vote submission lifecycle: transactional write integrity
        </p>
      </div>
      <div className="bg-[#010409] p-4 overflow-x-auto">
        <svg viewBox="0 0 664 96" xmlns="http://www.w3.org/2000/svg" className="w-full min-w-[500px]" role="img" aria-label="Vote submission flow: React client to auth middleware to vote controller to MySQL InnoDB">
          <defs>
            <marker id="arr" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
              <polygon points="0 0,7 2.5,0 5" fill="#4b5563" />
            </marker>
          </defs>

          {NODES.map(({ x, label, sub, sub2, stroke, tc }) => (
            <g key={x}>
              <rect
                x={x}
                y="12"
                width="151"
                height="68"
                rx="5"
                fill="#161b22"
                stroke={stroke}
                strokeWidth="1.5"
                className={x === 505 ? 'vote-commit-box' : undefined}
              />
              <text x={x + 75} y="35" textAnchor="middle" fill="#c9d1d9" fontSize="10" fontFamily="monospace" fontWeight="600">{label}</text>
              <text x={x + 75} y="52" textAnchor="middle" fill={tc}      fontSize="9"  fontFamily="monospace">{sub}</text>
              <text x={x + 75} y="67" textAnchor="middle" fill="#6e7681" fontSize="8"  fontFamily="monospace">{sub2}</text>
            </g>
          ))}

          {/* Connector arrows */}
          {[155, 322, 489].map(x => (
            <line key={x} x1={x} y1="46" x2={x + 15} y2="46" stroke="#4b5563" strokeWidth="1.5" markerEnd="url(#arr)" className="vote-flow-line" />
          ))}

          {/* Sequential packet hops */}
          <circle cx="155" cy="46" r="2.6" fill="#58a6ff" className="vote-hop-1" aria-hidden="true" />
          <circle cx="322" cy="46" r="2.6" fill="#3fb950" className="vote-hop-2" aria-hidden="true" />
          <circle cx="489" cy="46" r="2.6" fill="#bc8cff" className="vote-hop-3" aria-hidden="true" />
        </svg>
      </div>
    </div>
  );
}
