import ProjectView from '../ui/ProjectView.jsx';

const STACK = [
  ['Python',       'blue'],
  ['MetaTrader 5', 'default'],
];

const POINTS = [
  'Combines several rule-based strategies: multi-timeframe trend following, pairs trading on cointegrated currency pairs (with a Kalman-filter hedge ratio), breakouts and carry.',
  'Backtests and ablation runs change one thing at a time, so we can see what each part adds.',
  'Results are split into in-sample and out-of-sample periods, checked across three folds, and given bootstrap confidence intervals.',
  'Each variant gets a plain verdict, such as "add candidate" or "inconclusive". Most are inconclusive so far.',
  'A research plan was written before the tests, and every deviation from it is logged.',
  'Cached features let about 90 variants replay in a few seconds each.',
  'Fixed a time-zone problem by converting broker time to UTC.',
];

export default function MeridianView({ openTab }) {
  return (
    <ProjectView
      file="meridian-engine.ts"
      openTab={openTab}
      title="Meridian"
      meta="2026 · In development · With my Revertii co-founder"
      badge="private · in development"
      badgeVariant="default"
      iconColorClass="text-[#bc8cff]"
      summaryBorderClass="border-[#8b5cf6]/40"
      summary="Meridian is a forex research engine written in Python for MetaTrader 5, built with my Revertii co-founder. It's a research project, not a product, and it isn't live. The goal is to test trading ideas properly before any money is involved. Findings so far are inconclusive, and the framework exists so we don't fool ourselves."
      role="Role: Co-builder (with my Revertii co-founder)"
      points={POINTS}
      stack={STACK}
    />
  );
}
