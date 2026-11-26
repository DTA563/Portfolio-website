import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';

function SettingsIcon({ size = 20, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CheckIcon({ size = 16, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const THEMES = [
  { id: 'github-dark', label: 'GitHub Dark (Default)', class: '' },
  { id: 'dracula',     label: 'Dracula',               class: 'theme-dracula' },
  { id: 'monokai',     label: 'Monokai',               class: 'theme-monokai' },
  { id: 'one-dark',    label: 'One Dark',              class: 'theme-one-dark' },
];

export default function SettingsView({ theme, setTheme, fontSize, setFontSize, wordWrap, setWordWrap, openTab }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <ViewBreadcrumb file="settings.json" onBack={openTab ? () => openTab('readme') : undefined} />
        <h1 className="text-2xl font-bold text-[#e6edf3] flex items-center gap-2">
          <SettingsIcon size={20} className="text-[#ffa657]" />
          Editor Settings
        </h1>
        <p className="text-[#8b949e] text-sm mt-1 font-mono">
          Customize your viewing experience in real-time.
        </p>
      </div>

      {/* Theme selection card */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-4">
        <p className="font-mono text-xs text-[#6e7681] uppercase tracking-wider">// Color Theme</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {THEMES.map(({ id, label }) => {
            const isSelected = theme === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setTheme(id)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border font-mono text-sm transition-all text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] ${
                  isSelected
                    ? 'border-[#1f6feb] bg-[#1f3a5f]/30 text-[#58a6ff]'
                    : 'border-[#30363d] bg-[#0d1117]/50 text-[#8b949e] hover:border-[#30363d]/80 hover:text-[#c9d1d9]'
                }`}
              >
                <span>{label}</span>
                {isSelected && <CheckIcon size={16} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Typography controls */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-4">
        <p className="font-mono text-xs text-[#6e7681] uppercase tracking-wider">// Font Size</p>
        <div className="flex gap-3">
          {[
            { id: '12px', short: 'S', full: 'Small (12px)' },
            { id: '14px', short: 'M', full: 'Medium (14px)' },
            { id: '16px', short: 'L', full: 'Large (16px)' },
          ].map(({ id, short, full }) => {
            const isSelected = fontSize === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                aria-label={full}
                onClick={() => setFontSize(id)}
                className={`flex-1 px-4 py-2.5 rounded border font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] ${
                  isSelected
                    ? 'border-[#3fb950] bg-[#1b3a2d]/30 text-[#3fb950]'
                    : 'border-[#30363d] bg-[#0d1117]/50 text-[#8b949e] hover:text-[#c9d1d9]'
                }`}
              >
                <span>{short}</span>
                <span className="hidden sm:inline"> ({id})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor preferences */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-4">
        <p className="font-mono text-xs text-[#6e7681] uppercase tracking-wider">// Editor Options</p>
        <button
          type="button"
          aria-pressed={wordWrap}
          onClick={() => setWordWrap(v => !v)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded border font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] ${
            wordWrap
              ? 'border-[#8b5cf6] bg-[#2d1f5e]/30 text-[#bc8cff]'
              : 'border-[#30363d] bg-[#0d1117]/50 text-[#8b949e] hover:text-[#c9d1d9]'
          }`}
        >
          <span>Word Wrap for Code Snippets</span>
          <span>{wordWrap ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </div>
  );
}
