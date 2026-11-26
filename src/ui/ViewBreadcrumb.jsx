import { ArrowLeft } from 'lucide-react';

/**
 * Top IDE path breadcrumb shown above views; allows 1-click return to README.md.
 */
export default function ViewBreadcrumb({ file, onBack }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[#6e7681]" style={{ fontSize: '11px' }}>
      <p className="truncate">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="hover:text-[#58a6ff] transition-colors rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            ~/portfolio
          </button>
        ) : (
          <span>~/portfolio</span>
        )}
        <span> / {file}</span>
      </p>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="md:hidden inline-flex items-center gap-1 text-[#58a6ff] hover:underline shrink-0 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
        >
          <ArrowLeft size={11} />
          README.md
        </button>
      )}
    </div>
  );
}
