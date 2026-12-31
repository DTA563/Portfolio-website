import { useRef, useState, useLayoutEffect } from 'react';
import { FileText, FolderGit2, Briefcase, Mail } from 'lucide-react';
import { TABS } from '../constants.js';
import SettingsIcon from '../ui/SettingsIcon.jsx';

/* Map each tab id to its icon component */
const ICONS = {
  readme:      FileText,
  smartballot: FolderGit2,
  faultline:   FolderGit2,
  tattle:      FolderGit2,
  benchpress:  FolderGit2,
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
  const listRef = useRef(null);
  const tabRefs = useRef({});
  const hasAnimatedRef = useRef(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (!el) {
        setIndicator(prev => (prev.ready ? { ...prev, ready: false } : prev));
        return;
      }
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      });
    };

    measure();
    const raf = requestAnimationFrame(() => {
      hasAnimatedRef.current = true;
    });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [active, openTabs]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Open files"
      className="relative hidden md:flex bg-[#161b22] border-b border-[#30363d] overflow-x-auto shrink-0 hide-scrollbar"
      style={{ minHeight: '36px' }}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[2px] bg-[#1f6feb] z-10"
          style={{
            transform: `translate3d(${indicator.left}px, 0, 0)`,
            width: `${indicator.width}px`,
            transition: hasAnimatedRef.current
              ? 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), width 200ms cubic-bezier(0.16, 1, 0.3, 1)'
              : 'none',
          }}
        />
      )}
      {openTabs.map(id => {
        const { label, activeColor } = TABS[id];
        const Icon = ICONS[id];
        const isActive = id === active;

        return (
          <div
            key={id}
            ref={el => {
              if (el) tabRefs.current[id] = el;
              else delete tabRefs.current[id];
            }}
            role="presentation"
            onAuxClick={(e) => {
              if (e.button === 1) closeTab(id, e);
            }}
            className={`flex items-center border-r border-[#30363d] pt-[2px] shrink-0 transition-colors animate-view-enter ${
              isActive
                ? 'bg-[#0d1117]'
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
