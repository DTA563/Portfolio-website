import ProjectView from '../ui/ProjectView.jsx';
import { LINKS } from '../constants.js';

const STACK = [
  ['Next.js',    'blue'],
  ['React 19',   'blue'],
  ['TypeScript', 'blue'],
  ['Supabase',   'green'],
  ['Resend',     'default'],
  ['Playwright', 'purple'],
];

const POINTS = [
  'Renewal reminder and monthly digest emails, sent by scheduled jobs.',
  'Browser push notifications.',
  'Free-trial tracking and a renewal calendar.',
  'A CSV import wizard, and an option to duplicate a subscription.',
  'The install-to-phone flow, with guidance for iOS and Android.',
  'The Playwright end-to-end tests.',
];

export default function RevertiiView({ openTab }) {
  return (
    <ProjectView
      file="revertii.ts"
      openTab={openTab}
      title="Revertii"
      meta="Jul 2026 – Present · Co-founder · Built with my co-founder"
      badge="live"
      badgeVariant="green"
      iconColorClass="text-[#bc8cff]"
      summaryBorderClass="border-[#8b5cf6]/40"
      siteUrl={LINKS.revertii}
      summary="Revertii is a subscription tracker I'm co-founding with a technical partner. It's a web app you can install on your phone (a PWA) that keeps track of what you pay for and reminds you before renewals. We built it together and it's live."
      role="Role: Co-founder · Full-Stack Software Engineer"
      pointsIntro="My part of the build:"
      points={POINTS}
      stack={STACK}
    />
  );
}
