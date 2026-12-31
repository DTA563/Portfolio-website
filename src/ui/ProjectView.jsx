import { useState, useRef, useEffect } from 'react';
import { FolderGit2, ExternalLink, Github, Package, Copy, Check } from 'lucide-react';
import Chip from './Chip.jsx';
import Point from './Point.jsx';
import ViewBreadcrumb from './ViewBreadcrumb.jsx';

const LINK_ICONS = {
  github:   Github,
  package:  Package,
  external: ExternalLink,
};

/**
 * Shared layout shell for project and open-source views.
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
  links,
  demo,
  summary,
  role,
  adr,
  pointsIntro,
  points,
  install,
  stack,
}) {
  const [copiedIdx, setCopiedIdx] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (command, idx) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedIdx(idx);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      // Clipboard unavailable; command text remains selectable.
    }
  };

  const actionLinks = links?.length
    ? links
    : [
        ...(siteUrl ? [{ label: siteLabel, href: siteUrl, icon: 'external' }] : []),
        ...(repoUrl ? [{ label: 'View Repo', href: repoUrl, icon: 'github' }] : []),
      ];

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
          {actionLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {actionLinks.map(({ label, href, icon }) => {
                const Icon = LINK_ICONS[icon] ?? ExternalLink;
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                  >
                    <Icon size={12} /> {label}
                  </a>
                );
              })}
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

      {/* Optional demo illustration */}
      {demo && (
        <figure className="rounded-lg border border-[#30363d] bg-[#010409] p-2 sm:p-3">
          <img
            src={demo.src}
            alt={demo.alt}
            width={demo.width}
            height={demo.height}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-md"
          />
          <figcaption className="font-mono text-[#6e7681] mt-2" style={{ fontSize: '11px' }}>
            {demo.caption}
          </figcaption>
        </figure>
      )}

      {/* Optional ADR block */}
      {adr && (
        <div>
          <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
            ## Architecture Decision Record
          </h2>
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
        <h2
          className={`font-mono text-[#6e7681] uppercase tracking-widest ${pointsIntro ? 'mb-1.5' : 'mb-3'}`}
          style={{ fontSize: '11px' }}
        >
          ## Key Engineering Work
        </h2>
        {pointsIntro && (
          <p className="font-mono text-[#8b949e] text-xs mb-3">{pointsIntro}</p>
        )}
        <ul className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-3">
          {points.map((item, idx) => (
            <Point key={idx}>{item}</Point>
          ))}
        </ul>
      </div>

      {/* Optional install commands */}
      {install?.length > 0 && (
        <div>
          <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>
            ## Install
          </h2>
          <div className="space-y-3">
            {install.map(({ label, command }, idx) => {
              const isCopied = copiedIdx === idx;
              return (
                <div key={label}>
                  <p className="font-mono text-[#8b949e] mb-1" style={{ fontSize: '11px' }}>
                    {label}
                  </p>
                  <div className="flex items-center justify-between gap-2 bg-[#010409] border border-[#30363d] rounded-lg px-3 py-2.5">
                    <div className="overflow-x-auto min-w-0 flex-1">
                      <code className="install-command font-mono text-xs text-[#c9d1d9] whitespace-nowrap select-text">
                        {command}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(command, idx)}
                      aria-label={`Copy command: ${label}`}
                      className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded border border-[#30363d] bg-[#161b22] hover:bg-[#21262d] text-[#c9d1d9] font-mono transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                      style={{ fontSize: '11px' }}
                    >
                      {isCopied ? (
                        <>
                          <Check size={12} className="text-[#3fb950]" />
                          <span className="text-[#3fb950]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <span className="sr-only" aria-live="polite">
            {copiedIdx !== null ? 'Copied' : ''}
          </span>
        </div>
      )}

      {/* Stack chips */}
      <div>
        <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3" style={{ fontSize: '11px' }}>## Stack</h2>
        <div className="flex flex-wrap gap-2">
          {stack.map(([label, variant]) => (
            <Chip key={label} label={label} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
}
