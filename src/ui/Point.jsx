import { ChevronRight } from 'lucide-react';

export default function Point({ children }) {
  return (
    <li className="flex items-start gap-2">
      <ChevronRight size={13} className="text-[#3fb950] mt-0.5 shrink-0" />
      <span className="text-[#8b949e] text-sm leading-relaxed">{children}</span>
    </li>
  );
}
