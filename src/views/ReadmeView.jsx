import { useState, useEffect } from 'react';
import { Terminal, Server, Database, Code2, Zap, X, FolderGit2, ArrowRight, Briefcase, Mail } from 'lucide-react';
import Point from '../ui/Point.jsx';
import Chip from '../ui/Chip.jsx';
import Reveal from '../ui/Reveal.jsx';
import GitHubActivity from '../components/GitHubActivity.jsx';
import davidPhoto from '../assets/david.jpeg';

const FEATURED_PROJECTS = [
  {
    id: 'nextech',
    title: 'NexTech Solutions',
    file: 'nextech-portal.ts',
    badge: 'live',
    badgeVariant: 'green',
    accent: '#58a6ff',
    summary: 'Express 5 & MongoDB backend, React admin portal, and Sanity CMS integration.',
    stack: ['Node.js', 'Express 5', 'MongoDB', 'Sanity CMS'],
  },
  {
    id: 'revertii',
    title: 'Revertii',
    file: 'revertii.ts',
    badge: 'live',
    badgeVariant: 'green',
    accent: '#bc8cff',
    summary: 'Co-founded subscription-tracking PWA with scheduled reminders and push notifications.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Playwright'],
  },
  {
    id: 'vero',
    title: 'Vero',
    file: 'vero-lending.ts',
    badge: 'private · in testing',
    badgeVariant: 'default',
    accent: '#3fb950',
    summary: 'Peer-to-peer lending app with reducing-balance schedules and idempotent penalties.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React 19'],
  },
  {
    id: 'abode',
    title: 'Abode',
    file: 'abode-booking.ts',
    badge: 'private · in testing',
    badgeVariant: 'default',
    accent: '#ffa657',
    summary: 'Short-let booking app with admin property verification and tiered search fallback.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React 19'],
  },
  {
    id: 'smartballot',
    title: 'SmartBallot',
    file: 'smart-ballot.ts',
    badge: 'flagship',
    badgeVariant: 'blue',
    accent: '#58a6ff',
    summary: 'Online voting system with anonymized ballot schema, InnoDB locks, and Socket.io.',
    stack: ['React.js', 'TypeScript', 'Express.js', 'MySQL'],
  },
  {
    id: 'meridian',
    title: 'Meridian',
    file: 'meridian-engine.ts',
    badge: 'private · in development',
    badgeVariant: 'default',
    accent: '#bc8cff',
    summary: 'Python forex research engine for MetaTrader 5 with ablation and out-of-sample checks.',
    stack: ['Python', 'MetaTrader 5'],
  },
];

const OPEN_SOURCE_PROJECTS = [
  {
    id: 'faultline',
    title: 'faultline',
    file: 'faultline.rs',
    badge: 'open source',
    badgeVariant: 'blue',
    accent: '#3fb950',
    summary: 'Reverse proxy that injects delays, errors and dropped connections, with seeded runs you can replay.',
    stack: ['Rust', 'HTTP/2', 'WebSocket'],
  },
  {
    id: 'tattle',
    title: 'Tattle',
    file: 'tattle.rs',
    badge: 'open source',
    badgeVariant: 'blue',
    accent: '#ffa657',
    summary: 'Watches what a command does while it runs and flags suspicious file, network and process activity.',
    stack: ['Rust', 'ptrace', 'SARIF'],
  },
  {
    id: 'benchpress',
    title: 'Benchpress',
    file: 'benchpress.py',
    badge: 'open source',
    badgeVariant: 'blue',
    accent: '#58a6ff',
    summary: 'Test runner for prompts: cached runs, saved baselines, and a diff when a prompt or model change breaks something.',
    stack: ['Python', 'SQLite', 'GitHub Actions'],
  },
  {
    id: 'tidemark',
    title: 'Tidemark',
    file: 'tidemark.rs',
    badge: 'live on Microsoft Store',
    badgeVariant: 'green',
    accent: '#58a6ff',
    summary: 'Windows tray app that spots slow memory leaks and explains them in plain English.',
    stack: ['Rust', 'Tauri', 'React'],
  },
  {
    id: 'ligature',
    title: 'Ligature',
    file: 'ligature.rs',
    badge: 'live on Microsoft Store',
    badgeVariant: 'green',
    accent: '#ffa657',
    summary: 'Offline Windows typing assistant that fixes typos and expands snippets in any app.',
    stack: ['Rust', 'Tauri', 'React'],
  },
];

const SKILLS = [
  {
    Icon: Server,
    color: '#58a6ff',
    label: 'Backend & Infrastructure',
    items: ['Node.js / Express', 'NestJS (modules, guards, DI)', 'REST APIs, JWT and role-based access', 'HTTP/2, WebSockets & Socket.io'],
  },
  {
    Icon: Database,
    color: '#ffa657',
    label: 'Databases',
    items: ['PostgreSQL / Prisma', 'MySQL (InnoDB) / SQLite / MongoDB', 'Schema design'],
  },
  {
    Icon: Code2,
    color: '#bc8cff',
    label: 'Languages & Frontend',
    items: ['TypeScript / JavaScript', 'React / Next.js / Tailwind CSS', 'Rust · Python · Java · SQL', 'Desktop & Systems: Tauri · Win32 API · MSIX · ptrace / seccomp-bpf'],
  },
  {
    Icon: Zap,
    color: '#3fb950',
    label: 'Tools & Deployment',
    items: ['Git / GitHub / GitHub Actions', 'Docker / Prometheus / SARIF', 'Playwright / Vitest', 'Supabase · Sanity CMS · Vercel · Render'],
  },
];

export default function ReadmeView({ openTab }) {
  const [photoExpanded, setPhotoExpanded] = useState(false);

  const handleCardPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    if (!photoExpanded) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPhotoExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photoExpanded]);

  return (
    <>
      {/* Lightbox overlay */}
      {photoExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo"
          onClick={() => setPhotoExpanded(false)}
          className="animate-backdrop-fade"
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(1, 4, 9, 0.88)',
            backdropFilter: 'blur(6px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
          }}
        >
          <button
            type="button"
            aria-label="Close enlarged photo"
            onClick={() => setPhotoExpanded(false)}
            className="transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
            style={{
              position: 'absolute', top: '20px', right: '20px',
              background: '#21262d', border: '1px solid #30363d',
              borderRadius: '50%', width: '32px', height: '32px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#c9d1d9',
            }}
          >
            <X size={16} />
          </button>
          <img
            src={davidPhoto}
            alt="David Abe"
            onClick={e => e.stopPropagation()}
            className="animate-modal-zoom"
            style={{
              width: '300px', height: '300px',
              borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top',
              boxShadow: '0 0 0 3px #0d1117, 0 0 0 5px rgba(63,185,80,0.6), 0 20px 60px rgba(0,0,0,0.6)',
              cursor: 'default',
            }}
          />
        </div>
      )}

      <div className="space-y-8">

        {/* Profile header */}
        <div>
          <p className="font-mono text-[#6e7681] mb-4" style={{ fontSize: '11px' }}>
            ~/portfolio / README.md
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPhotoExpanded(true)}
              aria-label="Expand profile photo"
              title="Click to expand"
              className="rounded-full shrink-0 transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3fb950]"
            >
              <img
                src={davidPhoto}
                alt="David Abe"
                className="hover-avatar transition-[box-shadow,transform] duration-200"
                style={{
                  width: 'clamp(56px, 12vw, 80px)', height: 'clamp(56px, 12vw, 80px)',
                  borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top',
                  boxShadow: '0 0 0 2px #0d1117, 0 0 0 4px rgba(63,185,80,0.55)',
                  cursor: 'zoom-in',
                }}
              />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#e6edf3] flex items-center gap-2">
                <Terminal size={22} className="text-[#3fb950]" />
                David Abe
              </h1>
              <p className="font-mono text-[#8b949e] text-xs md:text-sm mt-0.5">
                Full-Stack Engineer · Backend-Focused<span className="ide-cursor text-[#3fb950] ml-0.5" aria-hidden="true">_</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="border-l-2 border-[#3fb950] pl-4 space-y-2">
          <p className="text-[#c9d1d9] leading-relaxed">
            Full-stack software engineer with a backend focus. I work mainly in{' '}
            <span className="text-[#58a6ff] font-mono">JavaScript and TypeScript</span> (Node.js,
            NestJS, React) on PostgreSQL and MySQL. Right now I&apos;m building the NexTech
            Solutions website and admin portal, co-founding Revertii, and developing lending and
            booking apps for Livingstone Insurance Brokers.
          </p>
          <p className="font-mono text-[#8b949e]" style={{ fontSize: '11px' }}>
            📍 FCT Abuja, Nigeria &nbsp;·&nbsp; Babcock University, B.Sc CS &nbsp;·&nbsp; July 2026
          </p>
          {openTab && (
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => openTab('experience')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
              >
                <Briefcase size={12} className="text-[#ffa657]" /> View Experience
              </button>
              <button
                type="button"
                onClick={() => openTab('contact')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1f6feb] hover:bg-[#388bfd] text-white text-xs rounded font-mono transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#58a6ff]"
              >
                <Mail size={12} /> Get In Touch
              </button>
            </div>
          )}
        </div>

        {/* Skills grid */}
        <div>
          <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-4" style={{ fontSize: '11px' }}>
            ## Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILLS.map(({ Icon, color, label, items }, idx) => (
              <Reveal key={label} delay={idx * 45} className="h-full">
                <div className="h-full bg-[#161b22] border border-[#30363d] rounded-lg p-5">
                  <h3 className="flex items-center gap-2 font-mono text-sm font-semibold mb-3" style={{ color }}>
                    <Icon size={14} /> {label}
                  </h3>
                  <ul className="space-y-1.5">
                    {items.map(item => <Point key={item}>{item}</Point>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        {openTab && (
          <div>
            <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-4" style={{ fontSize: '11px' }}>
              ## Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURED_PROJECTS.map(({ id, title, file, badge, badgeVariant, accent, summary, stack }, idx) => (
                <Reveal key={id} delay={Math.min(idx, 5) * 45} className="h-full">
                  <button
                    type="button"
                    onClick={() => openTab(id)}
                    onPointerMove={handleCardPointerMove}
                    style={{ '--spot-color': `${accent}1a` }}
                    className="h-full w-full card-spotlight text-left bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff]/60 rounded-lg p-4 transition-all duration-150 hover-lift active:scale-[0.98] group flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                  >
                    <div className="relative z-[1] space-y-2 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <FolderGit2 size={14} style={{ color: accent }} className="shrink-0" />
                          <span className="font-mono text-sm font-semibold text-[#e6edf3] group-hover:text-[#58a6ff] transition-colors truncate">
                            {title}
                          </span>
                        </div>
                        <Chip label={badge} variant={badgeVariant} />
                      </div>
                      <p className="text-[#8b949e] text-xs leading-relaxed">
                        {summary}
                      </p>
                    </div>
                    <div className="relative z-[1] flex items-center justify-between gap-2 w-full pt-1 border-t border-[#30363d]/60">
                      <span className="font-mono text-[#6e7681] truncate" style={{ fontSize: '10px' }}>
                        {stack.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#58a6ff] shrink-0" style={{ fontSize: '10px' }}>
                        {file} <ArrowRight size={10} className="md:group-hover:translate-x-0.5 transition-transform duration-150" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Open Source */}
        {openTab && (
          <div>
            <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-2" style={{ fontSize: '11px' }}>
              ## Open Source
            </h2>
            <p className="font-mono text-[#8b949e] text-xs mb-4 leading-relaxed">
              Tools I build and publish. Most are about testing and reliability: faultline breaks APIs on purpose, Benchpress catches prompt regressions and Tattle shows what an install script really does. Tidemark and Ligature are Windows apps on the Microsoft Store.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OPEN_SOURCE_PROJECTS.map(({ id, title, file, badge, badgeVariant, accent, summary, stack }, idx) => (
                <Reveal key={id} delay={Math.min(idx, 5) * 45} className="h-full">
                  <button
                    type="button"
                    onClick={() => openTab(id)}
                    onPointerMove={handleCardPointerMove}
                    style={{ '--spot-color': `${accent}1a` }}
                    className="h-full w-full card-spotlight text-left bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff]/60 rounded-lg p-4 transition-all duration-150 hover-lift active:scale-[0.98] group flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
                  >
                    <div className="relative z-[1] space-y-2 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <FolderGit2 size={14} style={{ color: accent }} className="shrink-0" />
                          <span className="font-mono text-sm font-semibold text-[#e6edf3] group-hover:text-[#58a6ff] transition-colors truncate">
                            {title}
                          </span>
                        </div>
                        <Chip label={badge} variant={badgeVariant} />
                      </div>
                      <p className="text-[#8b949e] text-xs leading-relaxed">
                        {summary}
                      </p>
                    </div>
                    <div className="relative z-[1] flex items-center justify-between gap-2 w-full pt-1 border-t border-[#30363d]/60">
                      <span className="font-mono text-[#6e7681] truncate" style={{ fontSize: '10px' }}>
                        {stack.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#58a6ff] shrink-0" style={{ fontSize: '10px' }}>
                        {file} <ArrowRight size={10} className="md:group-hover:translate-x-0.5 transition-transform duration-150" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* GitHub Activity */}
        <GitHubActivity />

      </div>
    </>
  );
}
