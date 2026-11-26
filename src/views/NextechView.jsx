import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Node.js',    'green'],
  ['Express 5',  'green'],
  ['MongoDB',    'orange'],
  ['React 19',   'blue'],
  ['Sanity CMS', 'purple'],
  ['Vitest',     'default'],
];

const POINTS = [
  'Built the Express 5 and MongoDB backend: lead capture, admin login with 2FA, user roles, audit logs with a retention job, and email sending with retries.',
  'Protected the public forms with a honeypot, Cloudflare Turnstile and rate limiting.',
  'Built the React admin portal (/portal): lead management with assignment rules, user management, notifications, an audit log and settings.',
  'Connected a Sanity CMS so staff publish articles, case studies and products without a deploy. The public site only shows published content.',
  'Connected the public Products, Insights and Case Studies pages to the CMS.',
  'Tested the API with Vitest and Supertest.',
];

export default function NextechView({ openTab }) {
  return (
    <ProjectView
      file="nextech-portal.ts"
      openTab={openTab}
      title="NexTech Solutions"
      meta="Oct 2026 – Present · Remote · Full-Stack Developer"
      badge="live"
      badgeVariant="green"
      iconColorClass="text-[#58a6ff]"
      summaryBorderClass="border-[#1f6feb]/40"
      siteUrl={LINKS.nextech}
      summary="NexTech Solutions is a remote tech company, and I work there as a full-stack developer. I built the backend for its website and the admin portal staff use to manage leads, users and content. Other contributors built the original public pages, and I connected them to the live CMS."
      role="Role: Full-Stack Developer (backend and admin portal)"
      points={POINTS}
      stack={STACK}
    />
  );
}
