import { Menu, Github } from 'lucide-react';
import { LINKS, TABS } from '../constants.js';

export default function MobileHeader({ active, onMenuClick }) {
  const activeLabel = TABS[active]?.label || 'README.md';

  return (
    <header className="md:hidden bg-[#161b22] border-b border-[#30363d] h-12 flex items-center justify-between px-4 shrink-0 select-none">
      <button
        onClick={onMenuClick}
        className="p-1.5 -ml-1 text-[#6e7681] hover:text-[#c9d1d9] hover:bg-[#21262d] rounded transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu size={20} />
      </button>

      <span className="font-mono text-xs text-[#e6edf3] font-semibold truncate">
        {activeLabel}
      </span>

      <a
        href={LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#6e7681] hover:text-[#c9d1d9] p-1.5 -mr-1 rounded hover:bg-[#21262d] transition-colors"
        aria-label="GitHub profile"
      >
        <Github size={18} />
      </a>
    </header>
  );
}
