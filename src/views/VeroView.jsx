import ProjectView from '../ui/ProjectView.jsx';

const STACK = [
  ['NestJS',       'green'],
  ['Prisma',       'blue'],
  ['PostgreSQL',   'blue'],
  ['React 19',     'blue'],
  ['Tailwind CSS', 'blue'],
  ['Playwright',   'purple'],
];

const ADR = {
  comment: '// ADR-001 — Idempotent Penalty Job',
  rows: [
    ['Context',   '#8b949e', 'A late-payment penalty runs every week and must never charge the same loan twice, even if the job runs again.'],
    ['Decision',  '#58a6ff', 'Make the weekly penalty job idempotent with a unique constraint on loan and charge date.'],
    ['Status',    '#3fb950', 'Implemented · In private testing'],
    ['Reasoning', '#c9d1d9', "If the job is retried or runs twice, the database rejects the duplicate, so the code doesn't have to remember what it already did. Penalties are also calculated on the reducing balance, so borrowers aren't charged on money they've already repaid."],
  ],
};

const POINTS = [
  'Set a 15% interest-rate cap that every loan is checked against, with repayment schedules calculated on the reducing balance.',
  'Built the weekly penalty job so it can safely run twice without charging twice.',
  'Payments are confirmed from both sides: the borrower uploads a bank slip and the lender confirms or rejects it. A rejection needs a reason and counter-evidence, and flags the loan for an admin to review.',
  'Kept a trust-score history that is only ever added to, never edited, and saved a copy of the loan terms on each loan.',
  'Added password reset, early payoff, CSV exports of the ledger, in-app notifications and a debt-clearance certificate download.',
  'Bank account-name lookup is pluggable (Paystack plus a mock driver). ID verification and email currently run on test drivers.',
  'Wrote end-to-end tests with Playwright.',
];

export default function VeroView({ openTab }) {
  return (
    <ProjectView
      file="vero-lending.ts"
      openTab={openTab}
      title="Vero"
      meta="Sep 2026 – Present · Built solo · Livingstone Insurance Brokers"
      badge="private · in testing"
      badgeVariant="default"
      iconColorClass="text-[#3fb950]"
      summaryBorderClass="border-[#2ea043]/40"
      summary="Vero is a peer-to-peer lending app I'm building for Livingstone Insurance Brokers. Lenders and borrowers agree loan terms in the app and confirm every payment with uploaded receipts. It's still in private testing, so there is no public link."
      role="Role: Sole developer · IT Support at Livingstone Insurance Brokers"
      adr={ADR}
      points={POINTS}
      stack={STACK}
    />
  );
}
