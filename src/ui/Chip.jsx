const STYLES = {
  default: 'bg-[#21262d] border-[#30363d] text-[#8b949e]',
  blue:    'bg-[#1f3a5f] border-[#1f6feb] text-[#58a6ff]',
  green:   'bg-[#1b3a2d] border-[#2ea043] text-[#3fb950]',
  purple:  'bg-[#2d1f5e] border-[#8b5cf6] text-[#bc8cff]',
  orange:  'bg-[#3d2712] border-[#d29922] text-[#ffa657]',
};

export default function Chip({ label, variant = 'default' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono border whitespace-nowrap shrink-0 ${STYLES[variant]}`}>
      {label}
    </span>
  );
}
