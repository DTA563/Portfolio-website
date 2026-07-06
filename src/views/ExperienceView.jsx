import { Briefcase, GraduationCap } from 'lucide-react';
import Chip from '../ui/Chip.jsx';
import Point from '../ui/Point.jsx';

const JOBS = [
  {
    role:    'Backend Developer Intern',
    company: 'Landscale',
    loc:     'Lagos, Nigeria',
    period:  'Nov 2025 – Jan 2026',
    stack:   [['Nest.js','green'], ['TypeScript','blue'], ['PostgreSQL','blue']],
    points: [
      'Executed weekly Agile sprint tasks to build and deploy new Nest.js features for the Landscale production platform.',
      'Wrote 15+ isolated unit tests — one per feature before peer review — with zero regressions merged to main.',
      'Managed PostgreSQL database operations and independently resolved technical tasks under senior mentorship.',
    ],
  },
  {
    role:    'Full-Stack Developer Intern',
    company: 'ISENSE Technologies Ltd',
    loc:     'Abuja, Nigeria',
    period:  'Jan – Jun 2025',
    stack:   [['JavaScript','blue'], ['Node.js','green'], ['MySQL','orange'], ['HTML / CSS','default']],
    points: [
      '6-month intensive program: mastered HTML, CSS, JavaScript, Node.js, and SQL from fundamentals to production patterns.',
      'Built full-stack sandbox applications spanning frontend interface design and backend database management.',
      'Foundation that directly enabled leading SmartBallot development and the solo SIWES portal build.',
    ],
  },
];

const CERTIFICATIONS = [
  { name: 'Responsive Web Design',                   platform: 'freeCodeCamp',  status: 'Completed'   },
  { name: 'Back-End Development and APIs',            platform: 'freeCodeCamp',  status: 'In Progress' },
  { name: 'SQL Course 2026: Data Analysis & Science', platform: 'Udemy',         status: 'In Progress' },
  { name: 'Google AI',                                platform: 'Coursera',      status: 'In Progress' },
  { name: 'Machine Learning',                         platform: 'Coursera',      status: 'In Progress' },
  { name: 'Master HTML5: Beginner to Pro',            platform: 'Udemy',         status: 'Completed'   },
  { name: 'CSS by Example',                           platform: 'Udemy',         status: 'Completed'   },
];

export default function ExperienceView() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <p className="font-mono text-[#6e7681] mb-2" style={{ fontSize: '11px' }}>
          ~/portfolio / experience.json
        </p>
        <h1 className="text-2xl font-bold text-[#e6edf3] flex items-center gap-2">
          <Briefcase size={20} className="text-[#ffa657]" />
          Work Experience
        </h1>
      </div>

      {/* Jobs */}
      <div className="space-y-4">
        {JOBS.map(({ role, company, loc, period, stack, points }) => (
          <div key={company} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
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
        ))}
      </div>

      {/* Education */}
      <div>
        <p
          className="font-mono text-[#6e7681] uppercase tracking-widest mb-3 flex items-center gap-1.5"
          style={{ fontSize: '11px' }}
        >
          <GraduationCap size={12} /> Education
        </p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <p className="text-[#e6edf3] font-semibold">B.Sc Computer Science</p>
              <p className="text-[#58a6ff] font-mono text-sm">Babcock University · Ogun, Nigeria</p>
              <p className="text-[#3fb950] font-mono text-sm mt-0.5">GPA: 4.35 / 5.0</p>
            </div>
            <span
              className="font-mono text-[#6e7681] bg-[#21262d] px-2 py-1 rounded h-fit"
              style={{ fontSize: '11px' }}
            >
              July 2026
            </span>
          </div>
          <p className="font-mono text-[#6e7681] mt-3 leading-relaxed" style={{ fontSize: '10px' }}>
            Relevant Course Work: Database Management Systems · Principles of Software Engineering · Web Design &amp; Development · SQL Fundamentals
          </p>
        </div>
      </div>

      {/* Certifications */}
      <div>
        <p
          className="font-mono text-[#6e7681] uppercase tracking-widest mb-3"
          style={{ fontSize: '11px' }}
        >
          ## Certifications & Training
        </p>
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
    </div>
  );
}
