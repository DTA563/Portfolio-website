import { useEffect, useRef } from 'react';
import { Terminal as TermIcon, ChevronUp, ChevronDown } from 'lucide-react';

const MAC_DOTS = ['#ff5f56', '#febc2e', '#28c840'];

export default function Terminal({ history, cmd, setCmd, runCmd, inputDisabled, isOpen, setIsOpen }) {
  // Ref to the SCROLL CONTAINER (not the sentinel div).
  // We set scrollTop directly so we only scroll INSIDE the terminal,
  // never the outer page — fixing the mobile "jump to bottom" bug.
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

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

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter' || inputDisabled) return;
    const raw = cmd.trim();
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
        onClick={toggle}
        className="flex items-center justify-between px-4 py-1.5 bg-[#161b22] border-b border-[#30363d] shrink-0 cursor-pointer hover:bg-[#1c2128] transition-colors w-full"
        style={{ minHeight: '32px' }}
        aria-label={isOpen ? 'Collapse terminal' : 'Expand terminal'}
      >
        <div className="flex items-center gap-2">
          <TermIcon size={11} className="text-[#6e7681]" />
          <span className="font-mono text-[#6e7681] uppercase tracking-wider" style={{ fontSize: '10px' }}>
            Terminal
          </span>
          {!isOpen && (
            <span className="font-mono text-[#484f58] ml-1" style={{ fontSize: '9px' }}>
              — tap to open
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isOpen ? (
            <ChevronDown size={12} className="text-[#6e7681]" />
          ) : (
            <ChevronUp size={12} className="text-[#6e7681]" />
          )}
          <div className="flex gap-1.5">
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
              className={
                line.type === 'sys' ? 'text-[#6e7681]' :
                line.type === 'err' ? 'text-[#ff7b72]' :
                line.type === 'in'  ? 'text-[#e6edf3]' :
                'text-[#79c0ff] whitespace-pre'
              }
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

