import { FolderGit2, ExternalLink, Github } from 'lucide-react';
import Chip from './Chip.jsx';
import Point from './Point.jsx';
import ViewBreadcrumb from './ViewBreadcrumb.jsx';

/**
 * Shared layout shell for project views (Tidemark, Ligature, Vero, Abode, Revertii, NexTech, Meridian).
 * Matches SmartBallotView's structure without VoteDiagram.
 */
export default function ProjectView({
  file,
  openTab,
  title,
  meta,
  badge,
  badgeVariant = 'default',
  secondaryBadge,
  secondaryBadgeVariant = 'default',
  iconColorClass,
  summaryBorderClass,
  siteUrl,
  siteLabel = 'View Site',
  repoUrl,
  summary,
  role,
  adr,
  pointsIntro,
  points,
  stack,
}) {
  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        {file && (
          <ViewBreadcrumb file={file} onBack={openTab ? () => openTab('readme') : undefined} />
        )}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <div className="flex items-center gap-2">
                <FolderGit2 size={20} className={`${iconColorClass} shrink-0`} />
                <h1 className="text-2xl font-bold text-[#e6edf3] font-mono">{title}</h1>
              </div>
              <Chip label={badge} variant={badgeVariant} />
              {secondaryBadge && <Chip label={secondaryBadge} variant={secondaryBadgeVariant} />}
            </div>
            <p className="font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
              {meta}
            </p>
          </div>
          {(siteUrl || repoUrl) && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {siteUrl && (
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                >
                  <ExternalLink size={12} /> {siteLabel}
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                >
                  <Github size={12} /> View Repo
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Summary card */}
      <div className={`bg-[#161b22] border ${summaryBorderClass} rounded-lg p-5`}>
        <p className="text-[#c9d1d9] leading-relaxed">{summary}</p>
        <p className="font-mono text-[#6e7681] mt-2" style={{ fontSize: '11px' }}>
          {role}
        </p>
      </div>

      {/* Optional ADR block */}
      {adr && (
        <div>
          <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
            ## Architecture Decision Record
          </p>
          <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono text-sm space-y-2 overflow-x-auto">
            <p className="text-[#6e7681] mb-1" style={{ fontSize: '10px' }}>{adr.comment}</p>
            {adr.rows.map(([key, color, value]) => (
              <p key={key}>
                <span className="text-[#bc8cff]">{key}:</span>{' '}
                <span style={{ color }}>{value}</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Key engineering work */}
      <div>
        <p
          className={`font-mono text-[#6e7681] uppercase tracking-widest ${pointsIntro ? 'mb-1.5' : 'mb-3'}`}
          style={{ fontSize: '11px' }}
        >
          ## Key Engineering Work
        </p>
        {pointsIntro && (
          <p className="font-mono text-[#8b949e] text-xs mb-3">{pointsIntro}</p>
        )}
        <ul className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-3">
          {points.map((item, idx) => (
            <Point key={idx}>{item}</Point>
          ))}
        </ul>
      </div>

      {/* Stack chips */}
      <div>
        <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>## Stack</p>
        <div className="flex flex-wrap gap-2">
          {stack.map(([label, variant]) => (
            <Chip key={label} label={label} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
}
