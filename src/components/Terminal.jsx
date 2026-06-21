import { useEffect, useRef } from 'react';
import { Terminal as TermIcon } from 'lucide-react';

const MAC_DOTS = ['#ff5f56', '#febc2e', '#28c840'];

export default function Terminal({ history, cmd, setCmd, runCmd, inputDisabled }) {
  // Ref to the SCROLL CONTAINER (not the sentinel div).
  // We set scrollTop directly so we only scroll INSIDE the terminal,
  // never the outer page — fixing the mobile "jump to bottom" bug.
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter' || inputDisabled) return;
    const raw = cmd.trim();
    runCmd(raw);
    setCmd('');
  };

  return (
    <div className="bg-[#010409] border-t border-[#30363d] flex flex-col shrink-0 h-[150px] md:h-[210px]">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#161b22] border-b border-[#30363d] shrink-0">
        <div className="flex items-center gap-2">
          <TermIcon size={11} className="text-[#6e7681]" />
          <span className="font-mono text-[#6e7681] uppercase tracking-wider" style={{ fontSize: '10px' }}>
            Terminal
          </span>
        </div>
        <div className="flex gap-1.5">
          {MAC_DOTS.map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/* Scrollable body — scroll is managed via scrollContainerRef.scrollTop,
          NOT scrollIntoView, so the outer page is never moved */}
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
              autoFocus
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
            />
          </div>
        )}
      </div>
    </div>
  );
}
