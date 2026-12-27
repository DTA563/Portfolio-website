const STYLES = {
  default: 'bg-[#21262d] border-[#30363d] text-[#8b949e]',
  blue:    'bg-[#1f3a5f] border-[#1f6feb] text-[#58a6ff]',
  green:   'bg-[#1b3a2d] border-[#2ea043] text-[#3fb950]',
  purple:  'bg-[#2d1f5e] border-[#8b5cf6] text-[#bc8cff]',
  orange:  'bg-[#3d2712] border-[#d29922] text-[#ffa657]',
};

export default function Chip({ label, variant = 'default', pulse }) {
  const showPulse = pulse ?? (variant === 'green' && /^live\b/i.test(label));
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border whitespace-nowrap shrink-0 ${STYLES[variant]}`}>
      {showPulse && (
        <span className="relative inline-flex w-1.5 h-1.5 shrink-0" aria-hidden="true">
          <span className="live-ping absolute inline-flex w-full h-full rounded-full bg-[#3fb950]" />
          <span className="live-dot relative inline-flex w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
        </span>
      )}
      {label}
    </span>
  );
}
