import { Settings, Check } from 'lucide-react';

const THEMES = [
  { id: 'github-dark', label: 'GitHub Dark (Default)', class: '' },
  { id: 'dracula',     label: 'Dracula',               class: 'theme-dracula' },
  { id: 'monokai',     label: 'Monokai',               class: 'theme-monokai' },
  { id: 'one-dark',    label: 'One Dark',              class: 'theme-one-dark' },
];

export default function SettingsView({ theme, setTheme, fontSize, setFontSize, wordWrap, setWordWrap }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="font-mono text-[#6e7681] mb-2" style={{ fontSize: '11px' }}>
          ~/portfolio / settings.json
        </p>
        <h1 className="text-2xl font-bold text-[#e6edf3] flex items-center gap-2">
          <Settings size={20} className="text-[#ffa657]" />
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
                onClick={() => setTheme(id)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border font-mono text-sm transition-all text-left ${
                  isSelected
                    ? 'border-[#1f6feb] bg-[#1f3a5f]/30 text-[#58a6ff]'
                    : 'border-[#30363d] bg-[#0d1117]/50 text-[#8b949e] hover:border-[#30363d]/80 hover:text-[#c9d1d9]'
                }`}
              >
                <span>{label}</span>
                {isSelected && <Check size={16} />}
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
            { id: '12px', label: 'Small (12px)' },
            { id: '14px', label: 'Medium (14px)' },
            { id: '16px', label: 'Large (16px)' },
          ].map(({ id, label }) => {
            const isSelected = fontSize === id;
            return (
              <button
                key={id}
                onClick={() => setFontSize(id)}
                className={`flex-1 px-4 py-2.5 rounded border font-mono text-xs transition-colors ${
                  isSelected
                    ? 'border-[#3fb950] bg-[#1b3a2d]/30 text-[#3fb950]'
                    : 'border-[#30363d] bg-[#0d1117]/50 text-[#8b949e] hover:text-[#c9d1d9]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor preferences */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 space-y-4">
        <p className="font-mono text-xs text-[#6e7681] uppercase tracking-wider">// Editor Options</p>
        <button
          onClick={() => setWordWrap(v => !v)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded border font-mono text-sm transition-colors ${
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
