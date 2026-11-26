import ProjectView from '../ui/ProjectView.jsx';

const STACK = [
  ['NestJS',     'green'],
  ['Prisma',     'blue'],
  ['PostgreSQL', 'blue'],
  ['React 19',   'blue'],
  ['Playwright', 'purple'],
];

const POINTS = [
  'Three roles (agent, client and admin), each with their own permissions.',
  'Properties go through an admin verification flow.',
  'Bookings check for overlapping dates inside a database transaction. Payments are confirmed with uploaded transfer evidence that admins review.',
  'Search falls back in steps when nothing matches exactly: the same neighbourhood with the same room count, then the same city, then nearby room counts.',
  'Cancellations, disputes and reviews are built in.',
  'Wrote end-to-end tests with Playwright.',
];

export default function AbodeView({ openTab }) {
  return (
    <ProjectView
      file="abode-booking.ts"
      openTab={openTab}
      title="Abode"
      meta="Sep – Oct 2026 · Built solo · Livingstone Insurance Brokers"
      badge="private · in testing"
      badgeVariant="default"
      iconColorClass="text-[#ffa657]"
      summaryBorderClass="border-[#d29922]/40"
      summary="Abode is a short-let booking app I built for Livingstone Insurance Brokers. Agents list properties, clients book them, and admins verify properties and review payments. It's in private testing, so there is no public link."
      role="Role: Sole developer · IT Support at Livingstone Insurance Brokers"
      points={POINTS}
      stack={STACK}
    />
  );
}
