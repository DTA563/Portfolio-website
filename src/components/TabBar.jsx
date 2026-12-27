import { FileText, FolderGit2, Briefcase, Mail } from 'lucide-react';
import { TABS } from '../constants.js';
import SettingsIcon from '../ui/SettingsIcon.jsx';

/* Map each tab id to its icon component */
const ICONS = {
  readme:      FileText,
  smartballot: FolderGit2,
  tidemark:    FolderGit2,
  ligature:    FolderGit2,
  vero:        FolderGit2,
  abode:       FolderGit2,
  revertii:    FolderGit2,
  nextech:     FolderGit2,
  meridian:    FolderGit2,
  siwes:       FolderGit2,
  landscale:   FolderGit2,
  experience:  Briefcase,
  contact:     Mail,
  settings:    SettingsIcon,
};

export default function TabBar({ openTabs, active, setActive, closeTab }) {
  return (
    <div
      role="tablist"
      aria-label="Open files"
      className="hidden md:flex bg-[#161b22] border-b border-[#30363d] overflow-x-auto shrink-0 hide-scrollbar"
      style={{ minHeight: '36px' }}
    >
      {openTabs.map(id => {
        const { label, activeColor } = TABS[id];
        const Icon = ICONS[id];
        const isActive = id === active;

        return (
          <div
            key={id}
            role="presentation"
            onAuxClick={(e) => {
              if (e.button === 1) closeTab(id, e);
            }}
            className={`flex items-center border-r border-[#30363d] shrink-0 transition-colors animate-view-enter ${
              isActive
                ? 'bg-[#0d1117] border-t-2 border-t-[#1f6feb]'
                : 'hover:bg-[#21262d]/50'
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(id)}
              style={{ fontSize: '11px' }}
              className={`flex items-center gap-1.5 pl-4 pr-1.5 py-2 whitespace-nowrap font-mono focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#1f6feb] ${
                isActive ? 'text-[#c9d1d9]' : 'text-[#6e7681] hover:text-[#c9d1d9]'
              }`}
            >
              <Icon size={12} style={{ color: isActive ? activeColor : '#6e7681' }} />
              {label}
            </button>
            <button
              type="button"
              onClick={(e) => closeTab(id, e)}
              aria-label={`Close ${label}`}
              style={{ fontSize: '11px' }}
              className="mr-2 px-1 py-0.5 rounded font-mono text-[#6e7681] hover:text-[#ff7b72] hover:bg-[#30363d] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
