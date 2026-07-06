import { FileText, FolderGit2, Briefcase, Mail, Linkedin, Github, ChevronRight, X } from 'lucide-react';
import { LINKS } from '../constants.js';
import SidebarBtn from '../ui/SidebarBtn.jsx';

function SettingsIcon({ size = 12, className = '' }) {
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
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}


const CONTACT_LINKS = [
  { href: LINKS.email,    Icon: Mail,     label: 'davidabe600@gmail.com', download: null               },
  { href: LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn',              download: null               },
  { href: LINKS.github,   Icon: Github,   label: 'github.com/DTA563',    download: null               },
  { href: LINKS.cv,       Icon: FileText, label: 'Download CV',           download: 'David-Abe-CV.pdf' },
];

export default function MobileDrawer({ isOpen, onClose, active, folderOpen, setFolderOpen, openTab }) {
  const handleNavClick = (id) => {
    openTab(id);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#010409]/70 backdrop-blur-sm md:hidden flex transition-opacity duration-200 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
    >
      <div
        className={`w-72 h-full bg-[#161b22] border-r border-[#30363d] flex flex-col shrink-0 transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-[#30363d] flex items-center justify-between shrink-0">
          <p className="font-mono text-[#4b5563] font-bold uppercase tracking-[0.15em]" style={{ fontSize: '10px' }}>
            Explorer
          </p>
          <button
            onClick={onClose}
            className="text-[#6e7681] hover:text-[#c9d1d9] p-1 rounded hover:bg-[#21262d] transition-colors"
            aria-label="Close navigation menu"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 font-mono">
          <SidebarBtn id="readme" label="README.md" Icon={FileText} active={active} onClick={handleNavClick} />

          {/* Collapsible folder */}
          <button
            onClick={() => setFolderOpen(v => !v)}
            style={{ fontSize: '11px' }}
            className="w-full flex items-center gap-1 px-3 py-2 text-[#6e7681] hover:text-[#c9d1d9] transition-colors"
          >
            <ChevronRight
              size={11}
              style={{
                transform: folderOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.15s',
              }}
            />
            <FolderGit2 size={13} className="ml-0.5 text-[#8b949e]" />
            <span className="ml-1.5">projects</span>
          </button>

          {folderOpen && (
            <div className="ml-3 space-y-1">
              <SidebarBtn id="smartballot" label="smart-ballot.ts"  Icon={FolderGit2} active={active} onClick={handleNavClick} />
              <SidebarBtn id="siwes"       label="siwes-portal.ts"  Icon={FolderGit2} active={active} onClick={handleNavClick} />
              <SidebarBtn id="landscale"   label="landscale-api.ts" Icon={FolderGit2} active={active} onClick={handleNavClick} />
            </div>
          )}

          <SidebarBtn id="experience" label="experience.json" Icon={Briefcase} active={active} onClick={handleNavClick} />
          <SidebarBtn id="contact"    label="contact.json"    Icon={Mail}      active={active} onClick={handleNavClick} />
          <SidebarBtn id="settings"   label="settings.json"   Icon={SettingsIcon}  active={active} onClick={handleNavClick} />
        </nav>

        {/* Contact links vertically stacked at the bottom */}
        <div className="p-3 border-t border-[#30363d] space-y-1 bg-[#161b22]">
          {CONTACT_LINKS.map(({ href, Icon, label, download }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              download={download ?? undefined}
              style={{ fontSize: '11px' }}
              className="flex items-center gap-2 font-mono text-[#6e7681] hover:text-[#c9d1d9] px-3 py-2 rounded hover:bg-[#21262d] transition-colors truncate"
            >
              <Icon size={12} className="shrink-0" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
