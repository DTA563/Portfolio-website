import { Briefcase, GraduationCap } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import Point from '../ui/Point.jsx';
import Reveal from '../ui/Reveal.jsx';
import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';

const JOBS = [
  {
    role:    'Full-Stack Developer',
    company: 'NexTech Solutions',
    loc:     'Remote',
    period:  'Oct 2026 – Present',
    stack:   [['Node.js','green'], ['Express','green'], ['MongoDB','orange'], ['React','blue'], ['Sanity CMS','purple']],
    points: [
      "Built the website's backend: lead capture, admin login with 2FA, user roles, audit logs and bot protection.",
      'Built the React admin portal where staff manage leads, users and content. It connects to a Sanity CMS, so new articles and case studies go live without a deploy.',
    ],
  },
  {
    role:    'Co-Founder & Full-Stack Software Engineer',
    company: 'Revertii',
    loc:     'revertii.app',
    period:  'Jul 2026 – Present',
    stack:   [['Next.js','blue'], ['TypeScript','blue'], ['Supabase','green'], ['Playwright','purple']],
    points: [
      'Built a subscription-tracking web app (PWA) with my co-founder.',
      'My part: renewal reminder emails, push notifications, CSV import and the end-to-end tests.',
    ],
  },
  {
    role:    'IT Support',
    company: 'Livingstone Insurance Brokers',
    loc:     'Abuja, Nigeria',
    period:  'May 2026 – Present',
    stack:   [['NestJS','green'], ['Prisma','blue'], ['PostgreSQL','blue'], ['React','blue']],
    points: [
      'Built two private apps for the company, both in testing: Vero (peer-to-peer lending) and Abode (short-let booking).',
      "Vero handles repayment schedules, penalties that can't be charged twice, and payments confirmed by both sides with receipts. Abode has agent, client and admin roles plus property verification.",
    ],
  },
  {
    role:    'Backend Developer Intern',
    company: 'Landscale',
    loc:     'Lagos, Nigeria',
    period:  'Nov 2025 – Jan 2026',
    stack:   [['NestJS','green'], ['TypeScript','blue'], ['PostgreSQL','blue']],
    points: [
      'Built NestJS and PostgreSQL features in weekly Agile sprints.',
      'Wrote 15+ unit tests for auth, API validation and data checks before every peer review.',
      'Owned user management and onboarding, from the database to the API.',
    ],
  },
  {
    role:    'Full-Stack Developer Intern',
    company: 'ISENSE Technologies Ltd',
    loc:     'Abuja, Nigeria',
    period:  'Jan – Jun 2025',
    stack:   [['JavaScript','blue'], ['Node.js','green'], ['MySQL','orange'], ['HTML / CSS','default']],
    points: [
      'Spent the early part of the internship building small full-stack apps in JavaScript, Node.js and SQL.',
      'Built an institutional management portal as my capstone: student records, admin workflows and supervisor placement.',
      'This work led directly to SmartBallot and the SIWES portal.',
    ],
  },
];

const CERTIFICATIONS = [
  { name: 'Graduate Member (GMCPN)',                  platform: 'Computer Professionals Registration Council of Nigeria', status: 'Completed' },
  { name: 'SQL Fundamentals',                         platform: 'New Horizons',  status: 'Completed'   },
  { name: 'Database Administration',                  platform: 'New Horizons',  status: 'Completed'   },
  { name: 'Hands-On Java Training',                   platform: 'New Horizons',  status: 'Completed'   },
  { name: 'IT Systems Fundamentals',                  platform: 'New Horizons',  status: 'Completed'   },
  { name: 'Responsive Web Design',                    platform: 'freeCodeCamp',  status: 'Completed'   },
];

export default function ExperienceView({ openTab }) {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <ViewBreadcrumb file="experience.json" onBack={openTab ? () => openTab('readme') : undefined} />
        <h1 className="text-2xl font-bold text-[#e6edf3] flex items-center gap-2">
          <Briefcase size={20} className="text-[#ffa657]" />
          Work Experience
        </h1>
      </div>

      {/* Jobs */}
      <div className="space-y-4">
        {JOBS.map(({ role, company, loc, period, stack, points }, idx) => (
          <Reveal key={company} delay={Math.min(idx, 4) * 50}>
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="flex flex-wrap justify-between gap-2 mb-3">
                <div>
                  <p className="text-[#e6edf3] font-semibold">{role}</p>
                  <p className="text-[#58a6ff] font-mono text-sm">{company} · {loc}</p>
                </div>
                <span
                  className="font-mono text-[#6e7681] bg-[#21262d] px-2 py-1 rounded h-fit shrink-0"
                  style={{ fontSize: '11px' }}
                >
                  {period}
                </span>
              </div>
              <ul className="space-y-1.5 mb-3">
                {points.map((p, i) => <Point key={i}>{p}</Point>)}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {stack.map(([label, variant]) => (
                  <Chip key={label} label={label} variant={variant} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* TODO: add NYSC (Ministry of Defence, Abuja, 2026–2027) once David is accepted */}
      {/* Education */}
      <Reveal delay={40}>
        <div>
          <h2
            className="font-mono text-[#6e7681] uppercase tracking-widest mb-3 flex items-center gap-1.5"
            style={{ fontSize: '11px' }}
          >
            <GraduationCap size={12} /> Education
          </h2>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <p className="text-[#e6edf3] font-semibold">B.Sc Computer Science</p>
                <p className="text-[#58a6ff] font-mono text-sm">Babcock University · Ogun, Nigeria</p>
              </div>
              <span
                className="font-mono text-[#6e7681] bg-[#21262d] px-2 py-1 rounded h-fit"
                style={{ fontSize: '11px' }}
              >
                July 2026
              </span>
            </div>
            <p className="font-mono text-[#6e7681] mt-3 leading-relaxed" style={{ fontSize: '10px' }}>
              Relevant Course Work: Database Management Systems · Principles of Software Engineering · Web Design &amp; Development
            </p>
          </div>
        </div>
      </Reveal>

      {/* Certifications */}
      <Reveal delay={40}>
        <div>
          <h2
            className="font-mono text-[#6e7681] uppercase tracking-widest mb-3"
            style={{ fontSize: '11px' }}
          >
            ## Certifications & Training
          </h2>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg divide-y divide-[#30363d]">
            {CERTIFICATIONS.map(({ name, platform, status }) => (
              <div key={name} className="flex items-start sm:items-center justify-between px-5 py-3 gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[#c9d1d9] text-sm break-words">{name}</p>
                  <p className="font-mono text-[#6e7681]" style={{ fontSize: '10px' }}>{platform}</p>
                </div>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded-full border shrink-0 ${
                    status === 'Completed'
                      ? 'bg-[#1b3a2d] border-[#2ea043] text-[#3fb950]'
                      : 'bg-[#21262d] border-[#30363d] text-[#6e7681]'
                  }`}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
