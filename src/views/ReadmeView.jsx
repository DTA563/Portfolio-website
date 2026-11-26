import { useState } from 'react';
import { Terminal, Server, Database, Code2, Zap, X } from 'lucide-react';
import Point from '../ui/Point.jsx';
import GitHubActivity from '../components/GitHubActivity.jsx';
import davidPhoto from '../assets/david.jpeg';

const SKILLS = [
  {
    Icon: Server,
    color: '#58a6ff',
    label: 'Backend & Infrastructure',
    items: ['Node.js / Express', 'NestJS (modules, guards, DI)', 'REST APIs, JWT and role-based access'],
  },
  {
    Icon: Database,
    color: '#ffa657',
    label: 'Databases',
    items: ['PostgreSQL / Prisma', 'MySQL (InnoDB) / MongoDB', 'Schema design'],
  },
  {
    Icon: Code2,
    color: '#bc8cff',
    label: 'Languages & Frontend',
    items: ['TypeScript / JavaScript', 'React / Next.js / Tailwind CSS', 'Python · Java · SQL'],
  },
  {
    Icon: Zap,
    color: '#3fb950',
    label: 'Tools & Deployment',
    items: ['Git / GitHub', 'Playwright / Vitest', 'Supabase · Sanity CMS · Vercel · Render'],
  },
];

export default function ReadmeView() {
  const [photoExpanded, setPhotoExpanded] = useState(false);

  return (
    <>
      {/* Lightbox overlay */}
      {photoExpanded && (
        <div
          onClick={() => setPhotoExpanded(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(1, 4, 9, 0.88)',
            backdropFilter: 'blur(6px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
          }}
        >
          <button
            onClick={() => setPhotoExpanded(false)}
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
            <img
              src={davidPhoto}
              alt="David Abe"
              onClick={() => setPhotoExpanded(true)}
              title="Click to expand"
              style={{
                width: 'clamp(56px, 12vw, 80px)', height: 'clamp(56px, 12vw, 80px)',
                borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top',
                flexShrink: 0,
                boxShadow: '0 0 0 2px #0d1117, 0 0 0 4px rgba(63,185,80,0.55)',
                cursor: 'zoom-in', transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 0 0 2px #0d1117, 0 0 0 4px rgba(63,185,80,0.9)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 0 0 2px #0d1117, 0 0 0 4px rgba(63,185,80,0.55)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#e6edf3] flex items-center gap-2">
                <Terminal size={22} className="text-[#3fb950]" />
                David Abe
              </h1>
              <p className="font-mono text-[#8b949e] text-xs md:text-sm mt-0.5">
                Full-Stack Engineer · Backend-Focused
              </p>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="border-l-2 border-[#3fb950] pl-4 space-y-1.5">
          <p className="text-[#c9d1d9] leading-relaxed">
            Full-stack developer with a backend focus. I work mainly in{' '}
            <span className="text-[#58a6ff] font-mono">JavaScript and TypeScript</span> (Node.js,
            NestJS, React) on PostgreSQL and MySQL. Right now I&apos;m building the NexTech
            Solutions website and admin portal, co-founding Revertii, and developing lending and
            booking apps for Livingstone Insurance Brokers.
          </p>
          <p className="font-mono text-[#8b949e]" style={{ fontSize: '11px' }}>
            📍 FCT Abuja, Nigeria &nbsp;·&nbsp; Babcock University, B.Sc CS &nbsp;·&nbsp; July 2026
          </p>
        </div>

        {/* Skills grid */}
        <div>
          <p className="font-mono text-[#6e7681] uppercase tracking-widest mb-4" style={{ fontSize: '11px' }}>
            ## Technical Skills
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILLS.map(({ Icon, color, label, items }) => (
              <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
                <div className="flex items-center gap-2 font-mono text-sm font-semibold mb-3" style={{ color }}>
                  <Icon size={14} /> {label}
                </div>
                <ul className="space-y-1.5">
                  {items.map(item => <Point key={item}>{item}</Point>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub Activity */}
        <GitHubActivity />

      </div>
    </>
  );
}
