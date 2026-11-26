import { useState, useEffect, useRef } from 'react';
import { Analytics }      from '@vercel/analytics/react';
import { SpeedInsights }  from '@vercel/speed-insights/react';

// Layout components
import Sidebar      from './components/Sidebar.jsx';
import MobileHeader from './components/MobileHeader.jsx';
import MobileDrawer from './components/MobileDrawer.jsx';
import TabBar       from './components/TabBar.jsx';
import Terminal     from './components/Terminal.jsx';

// Content views
import ReadmeView      from './views/ReadmeView.jsx';
import SmartBallotView from './views/SmartBallotView.jsx';
import VeroView        from './views/VeroView.jsx';
import AbodeView       from './views/AbodeView.jsx';
import RevertiiView    from './views/RevertiiView.jsx';
import NextechView     from './views/NextechView.jsx';
import MeridianView    from './views/MeridianView.jsx';
import SiwesView       from './views/SiwesView.jsx';
import LandscaleView   from './views/LandscaleView.jsx';
import ExperienceView  from './views/ExperienceView.jsx';
import ContactView     from './views/ContactView.jsx';
import SettingsView    from './views/SettingsView.jsx';

// Shared constants & logic
import { INITIAL_HISTORY, resolveCommand } from './constants.js';
import { useTypingAnimation } from './hooks/useTypingAnimation.js';

const VIEW_MAP = {
  readme:      ReadmeView,
  smartballot: SmartBallotView,
  vero:        VeroView,
  abode:       AbodeView,
  revertii:    RevertiiView,
  nextech:     NextechView,
  meridian:    MeridianView,
  siwes:       SiwesView,
  landscale:   LandscaleView,
  experience:  ExperienceView,
  contact:     ContactView,
  settings:    SettingsView,
};

export default function App() {
  const [active,          setActive]          = useState('readme');
  const [openTabs,        setOpenTabs]        = useState(['readme']);
  const [folderOpen,      setFolderOpen]      = useState(true);
  const [archiveOpen,     setArchiveOpen]     = useState(false);
  const [userHistory,     setUserHistory]     = useState([]);
  const [cmd,             setCmd]             = useState('');
  const [terminalOpen,    setTerminalOpen]    = useState(false);
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const [theme,           setTheme]           = useState('github-dark');
  const [fontSize,        setFontSize]        = useState('14px');
  const [wordWrap,        setWordWrap]        = useState(true);

  const contentRef = useRef(null);

  // Reset scroll position to top whenever active tab changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [active]);

  const { displayHistory, isDone: bootDone } = useTypingAnimation(INITIAL_HISTORY);
  const history = [...displayHistory, ...userHistory];

  /* ── Tab helpers ─────────────────────────── */
  const openTab = (id) => {
    setActive(id);
    setOpenTabs(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  const closeTab = (id, e) => {
    e.stopPropagation();
    const remaining = openTabs.filter(t => t !== id);
    const fallback  = remaining.length ? remaining[remaining.length - 1] : 'readme';
    setOpenTabs(remaining.length ? remaining : ['readme']);
    if (active === id) setActive(fallback);
  };

  /* ── Terminal command runner ─────────────── */
  const runCmd = (raw) => {
    if (!bootDone || !raw) return;
    const lower = raw.toLowerCase().trim();
    if (lower === 'clear') { setUserHistory([]); return; }
    const { out, err, nav, action } = resolveCommand(lower);
    const lines = [{ type: 'in', text: `david@portfolio:~$ ${raw}` }];
    if (out) lines.push({ type: 'out', text: out });
    if (err) lines.push({ type: 'err', text: err });
    setUserHistory(prev => [...prev, ...lines]);

    if (nav) openTab(nav);

    if (action) {
      if (action.type === 'theme') {
        setTheme(action.value);
      } else if (action.type === 'crash') {
        // Reboot animation sequence
        setUserHistory(prev => [...prev, { type: 'err', text: 'CONNECTION TERMINATED...' }]);
        setTimeout(() => {
          setUserHistory([]);
          setTerminalOpen(false);
          window.location.reload();
        }, 3000);
      }
    }
  };

  const ActiveView = VIEW_MAP[active] ?? VIEW_MAP.readme;

  // Render props conditionally for SettingsView
  const viewProps = active === 'settings' 
    ? { theme, setTheme, fontSize, setFontSize, wordWrap, setWordWrap }
    : {};

  return (
    /*
     * h-[100dvh] — fills the exact viewport height on mobile (accounts for
     *              browser chrome/address bar) and desktop equally.
     * overflow-hidden — prevents any child from making the page scrollable;
     *                   each zone scrolls internally instead.
     */
    <div
      className={`bg-[#0d1117] text-[#c9d1d9] flex flex-col md:flex-row select-none overflow-hidden theme-${theme} ${
        wordWrap ? 'word-wrap-enabled' : ''
      }`}
      style={{ height: '100dvh' }}
    >

      {/* ── Desktop sidebar (hidden on mobile) ── */}
      <Sidebar
        active={active}
        folderOpen={folderOpen}
        setFolderOpen={setFolderOpen}
        archiveOpen={archiveOpen}
        setArchiveOpen={setArchiveOpen}
        openTab={openTab}
      />

      {/* ── Main panel ───────────────────────── */}
      {/*
       * min-h-0 is critical: without it flex children won't shrink below their
       * natural size, breaking the internal scroll on content + terminal.
       */}
      <main className="flex-1 flex flex-col overflow-hidden min-h-0">

        {/* Mobile header — triggers drawer navigation */}
        <MobileHeader active={active} onMenuClick={() => setMobileMenuOpen(true)} />

        {/* VS Code–style editor tab bar */}
        <TabBar
          openTabs={openTabs}
          active={active}
          setActive={setActive}
          closeTab={closeTab}
        />

        {/* Scrollable content area */}
        <div
          ref={contentRef}
          className={`flex-1 overflow-y-auto min-h-0 p-4 sm:p-6 md:p-8 lg:p-10 select-text editor-content-container ${
            fontSize === '12px' ? 'font-size-small' : fontSize === '16px' ? 'font-size-large' : 'font-size-medium'
          }`}
        >
          <div className="max-w-2xl mx-auto">
            <ActiveView {...viewProps} />
          </div>
        </div>

        {/* Terminal — scroll is internal, never moves the outer page */}
        <Terminal
          history={history}
          cmd={cmd}
          setCmd={setCmd}
          runCmd={runCmd}
          inputDisabled={!bootDone}
          isOpen={terminalOpen}
          setIsOpen={setTerminalOpen}
        />

        {/* VS Code status bar — desktop only (too small to be useful on mobile) */}
        <div
          className="hidden md:flex bg-[#1f6feb] items-center justify-between px-3 shrink-0"
          style={{ height: '20px' }}
        >
          <div className="flex items-center gap-3 text-white font-mono" style={{ fontSize: '9px' }}>
            <span>⎇ main</span>
            <span>JavaScript · React</span>
          </div>
          <span className="text-white font-mono" style={{ fontSize: '9px' }}>
            FCT Abuja, Nigeria · 2026
          </span>
        </div>

      </main>

      {/* Vercel telemetry — zero-config, only active on Vercel deployments */}
      <Analytics />
      <SpeedInsights />

      {/* Mobile drawer overlay menu */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        active={active}
        folderOpen={folderOpen}
        setFolderOpen={setFolderOpen}
        archiveOpen={archiveOpen}
        setArchiveOpen={setArchiveOpen}
        openTab={openTab}
      />
    </div>
  );
}
