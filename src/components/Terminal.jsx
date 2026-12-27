import { useEffect, useRef, useState } from 'react';
import { Terminal as TermIcon, ChevronUp, ChevronDown } from 'lucide-react';
import { TABS } from '../constants.js';

const MAC_DOTS = ['#ff5f56', '#febc2e', '#28c840'];
const COMMANDS = [
  'help', 'about', 'projects', 'skills', 'experience', 'education',
  'contact', 'settings', 'email', 'open ', 'ls', 'whoami', 'theme ', 'clear', 'matrix',
];
const FILE_LABELS = Object.values(TABS).map(t => t.label);
const THEME_NAMES = ['github-dark', 'dracula', 'monokai', 'one-dark'];

function commonPrefix(strings) {
  if (!strings.length) return '';
  let prefix = strings[0];
  for (let i = 1; i < strings.length; i++) {
    while (!strings[i].startsWith(prefix) && prefix.length > 0) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
}

export default function Terminal({ history, cmd, setCmd, runCmd, inputDisabled, isOpen, setIsOpen }) {
  // Ref to the SCROLL CONTAINER (not the sentinel div).
  // We set scrollTop directly so we only scroll INSIDE the terminal,
  // never the outer page — fixing the mobile "jump to bottom" bug.
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [draftCmd,   setDraftCmd]   = useState('');

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  // Auto-focus input when terminal is opened
  useEffect(() => {
    if (isOpen && !inputDisabled) {
      // Small delay to let the panel finish expanding
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [isOpen, inputDisabled]);

  const handleAutocomplete = () => {
    const lower = cmd.toLowerCase();

    if (lower.startsWith('open ')) {
      const partial = lower.slice(5);
      const matches = FILE_LABELS.filter(f => f.toLowerCase().startsWith(partial));
      if (matches.length === 1) {
        setCmd(`open ${matches[0]}`);
      } else if (matches.length > 1) {
        const prefix = commonPrefix(matches.map(m => m.toLowerCase()));
        if (prefix.length > partial.length) setCmd(`open ${prefix}`);
      }
      return;
    }

    if (lower.startsWith('theme ')) {
      const partial = lower.slice(6);
      const matches = THEME_NAMES.filter(t => t.startsWith(partial));
      if (matches.length === 1) {
        setCmd(`theme ${matches[0]}`);
      } else if (matches.length > 1) {
        const prefix = commonPrefix(matches);
        if (prefix.length > partial.length) setCmd(`theme ${prefix}`);
      }
      return;
    }

    if (!lower.includes(' ')) {
      const matches = COMMANDS.filter(c => c.startsWith(lower));
      if (matches.length === 1) {
        setCmd(matches[0]);
      } else if (matches.length > 1) {
        const prefix = commonPrefix(matches);
        if (prefix.length > lower.length) setCmd(prefix);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (inputDisabled) return;

    if (e.key === 'Tab') {
      e.preventDefault();
      handleAutocomplete();
      return;
    }

    if (e.key === 'ArrowUp') {
      if (!cmdHistory.length) return;
      e.preventDefault();
      if (historyIdx === -1) {
        setDraftCmd(cmd);
        const nextIdx = cmdHistory.length - 1;
        setHistoryIdx(nextIdx);
        setCmd(cmdHistory[nextIdx]);
      } else if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setCmd(cmdHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      if (historyIdx === -1) return;
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setCmd(cmdHistory[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setCmd(draftCmd);
      }
      return;
    }

    if (e.key !== 'Enter') return;
    const raw = cmd.trim();
    if (raw) {
      setCmdHistory(prev => (prev[prev.length - 1] === raw ? prev : [...prev, raw]));
    }
    setHistoryIdx(-1);
    setDraftCmd('');
    runCmd(raw);
    setCmd('');
  };

  const toggle = () => setIsOpen(prev => !prev);

  return (
    <div
      className={`bg-[#010409] border-t border-[#30363d] flex flex-col shrink-0 transition-[height] duration-200 ease-in-out overflow-hidden ${
        isOpen ? 'h-[150px] md:h-[210px]' : 'h-[32px]'
      }`}
    >

      {/* Header — always visible, acts as toggle on click */}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Collapse terminal' : 'Expand terminal'}
        className="flex items-center justify-between px-4 py-1.5 bg-[#161b22] border-b border-[#30363d] shrink-0 cursor-pointer hover:bg-[#1c2128] transition-colors w-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
        style={{ minHeight: '32px' }}
      >
        <div className="flex items-center gap-2">
          <TermIcon size={11} className={`text-[#8b949e] ${!isOpen ? 'live-dot' : ''}`} />
          <span className="font-mono text-[#8b949e] uppercase tracking-wider" style={{ fontSize: '10px' }}>
            Terminal
          </span>
          {!isOpen && (
            <>
              <span className="hidden md:inline font-mono text-[#8b949e] ml-1" style={{ fontSize: '9px' }}>
                · click or press Ctrl+` to open
              </span>
              <span className="md:hidden font-mono text-[#8b949e] ml-1" style={{ fontSize: '9px' }}>
                · tap to open
              </span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isOpen ? (
            <ChevronDown size={12} className="text-[#8b949e]" />
          ) : (
            <ChevronUp size={12} className="text-[#8b949e]" />
          )}
          <div className="flex gap-1.5" aria-hidden="true">
            {MAC_DOTS.map(c => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>
        </div>
      </button>

      {/* Scrollable body — only visible when expanded */}
      {isOpen && (
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto p-3 space-y-0.5 font-mono cursor-text min-h-0"
          style={{ fontSize: '11px' }}
          onClick={() => !inputDisabled && inputRef.current?.focus()}
        >
          {history.map((line, i) => (
            <div
              key={i}
              className={`${
                line.type === 'sys' ? 'text-[#6e7681]' :
                line.type === 'err' ? 'text-[#ff7b72] animate-terminal-line' :
                line.type === 'in'  ? 'text-[#e6edf3] animate-terminal-line' :
                'text-[#79c0ff] whitespace-pre animate-terminal-line'
              }`}
            >
              {line.text}
            </div>
          ))}

          {/* Input row — hidden while boot typing animation plays */}
          {!inputDisabled && (
            <div className="flex items-center gap-2 pt-0.5">
              <span className="text-[#3fb950] shrink-0">david@portfolio:~$</span>
              <input
                ref={inputRef}
                aria-label="Terminal command input"
                value={cmd}
                onChange={e => setCmd(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-[#e6edf3] caret-[#e6edf3] font-mono"
                style={{ fontSize: '11px' }}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
