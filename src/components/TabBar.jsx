import { FileText, FolderGit2, Briefcase, Mail } from 'lucide-react';
import { TABS } from '../constants.js';

function SettingsIcon({ size = 12, className = '', style = {} }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/* Map each tab id to its icon component */
const ICONS = {
  readme:      FileText,
  smartballot: FolderGit2,
  siwes:       FolderGit2,
  landscale:   FolderGit2,
  experience:  Briefcase,
  contact:     Mail,
  settings:    SettingsIcon,
};

export default function TabBar({ openTabs, active, setActive, closeTab }) {
  return (
    <div
      className="hidden md:flex bg-[#161b22] border-b border-[#30363d] overflow-x-auto shrink-0 hide-scrollbar"
      style={{ minHeight: '36px' }}
    >
      {openTabs.map(id => {
        const { label, activeColor } = TABS[id];
        const Icon = ICONS[id];
        const isActive = id === active;

        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            style={{ fontSize: '11px' }}
            className={`flex items-center gap-1.5 px-4 py-2 border-r border-[#30363d] whitespace-nowrap font-mono transition-colors shrink-0 ${
              isActive
                ? 'bg-[#0d1117] text-[#c9d1d9] border-t-2 border-t-[#1f6feb]'
                : 'text-[#6e7681] hover:text-[#c9d1d9] hover:bg-[#21262d]/50'
            }`}
          >
            <Icon size={12} style={{ color: isActive ? activeColor : '#6e7681' }} />
            {label}
            <span
              onClick={(e) => closeTab(id, e)}
              className="ml-1 cursor-pointer px-0.5 rounded hover:text-[#ff7b72] hover:bg-[#30363d]"
            >
              ×
            </span>
          </button>
        );
      })}
    </div>
  );
}
