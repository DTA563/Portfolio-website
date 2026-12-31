import { useEffect } from 'react';
import { FileText, FolderGit2, Briefcase, Mail, Linkedin, Github, ChevronRight, X } from 'lucide-react';
import { PROJECT_ITEMS, OPEN_SOURCE_ITEMS, ARCHIVE_ITEMS, CONTACT_LINK_ITEMS } from '../constants.js';
import SidebarBtn from '../ui/SidebarBtn.jsx';
import SettingsIcon from '../ui/SettingsIcon.jsx';

const CONTACT_ICONS = {
  email:    Mail,
  linkedin: Linkedin,
  github:   Github,
  cv:       FileText,
};

export default function MobileDrawer({ isOpen, onClose, active, folderOpen, setFolderOpen, openSourceOpen, setOpenSourceOpen, archiveOpen, setArchiveOpen, openTab }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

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
        role="dialog"
        aria-modal="true"
        aria-label="File explorer"
        className={`w-72 h-full bg-[#161b22] border-r border-[#30363d] flex flex-col shrink-0 transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-[#30363d] flex items-center justify-between shrink-0">
          <p className="font-mono text-[#6e7681] font-bold uppercase tracking-[0.15em]" style={{ fontSize: '10px' }}>
            Explorer
          </p>
          <button
            type="button"
            onClick={onClose}
            className="text-[#6e7681] hover:text-[#c9d1d9] p-1 rounded hover:bg-[#21262d] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
            aria-label="Close navigation menu"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 font-mono">
          <SidebarBtn id="readme" label="README.md" Icon={FileText} active={active} onClick={handleNavClick} />

          {/* Collapsible projects folder */}
          <button
            onClick={() => setFolderOpen(v => !v)}
            aria-expanded={folderOpen}
            style={{ fontSize: '11px' }}
            className="w-full flex items-center gap-1 px-3 py-2 rounded text-[#6e7681] hover:text-[#c9d1d9] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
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
            <div className="ml-3 space-y-1 animate-folder-open">
              {PROJECT_ITEMS.map(({ id, label }) => (
                <SidebarBtn key={id} id={id} label={label} Icon={FolderGit2} active={active} onClick={handleNavClick} />
              ))}
            </div>
          )}

          {/* Collapsible open-source folder */}
          <button
            onClick={() => setOpenSourceOpen(v => !v)}
            aria-expanded={openSourceOpen}
            style={{ fontSize: '11px' }}
            className="w-full flex items-center gap-1 px-3 py-2 rounded text-[#6e7681] hover:text-[#c9d1d9] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            <ChevronRight
              size={11}
              style={{
                transform: openSourceOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.15s',
              }}
            />
            <FolderGit2 size={13} className="ml-0.5 text-[#8b949e]" />
            <span className="ml-1.5">open-source</span>
          </button>

          {openSourceOpen && (
            <div className="ml-3 space-y-1 animate-folder-open">
              {OPEN_SOURCE_ITEMS.map(({ id, label }) => (
                <SidebarBtn key={id} id={id} label={label} Icon={FolderGit2} active={active} onClick={handleNavClick} />
              ))}
            </div>
          )}

          {/* Collapsible archive folder */}
          <button
            onClick={() => setArchiveOpen(v => !v)}
            aria-expanded={archiveOpen}
            style={{ fontSize: '11px' }}
            className="w-full flex items-center gap-1 px-3 py-2 rounded text-[#6e7681] hover:text-[#c9d1d9] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            <ChevronRight
              size={11}
              style={{
                transform: archiveOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.15s',
              }}
            />
            <FolderGit2 size={13} className="ml-0.5 text-[#8b949e]" />
            <span className="ml-1.5">archive</span>
          </button>

          {archiveOpen && (
            <div className="ml-3 space-y-1 animate-folder-open">
              {ARCHIVE_ITEMS.map(({ id, label }) => (
                <SidebarBtn key={id} id={id} label={label} Icon={FolderGit2} active={active} onClick={handleNavClick} />
              ))}
            </div>
          )}

          <SidebarBtn id="experience" label="experience.json" Icon={Briefcase} active={active} onClick={handleNavClick} />
          <SidebarBtn id="contact"    label="contact.json"    Icon={Mail}      active={active} onClick={handleNavClick} />
          <SidebarBtn id="settings"   label="settings.json"   Icon={SettingsIcon}  active={active} onClick={handleNavClick} />
        </nav>

        {/* Contact links vertically stacked at the bottom */}
        <div className="p-3 border-t border-[#30363d] space-y-1 bg-[#161b22]">
          {CONTACT_LINK_ITEMS.map(({ iconKey, href, label, download }) => {
            const Icon = CONTACT_ICONS[iconKey];
            return (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                download={download ?? undefined}
                style={{ fontSize: '11px' }}
                className="flex items-center gap-2 font-mono text-[#6e7681] hover:text-[#c9d1d9] px-3 py-2 rounded hover:bg-[#21262d] transition-colors truncate focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
              >
                <Icon size={12} className="shrink-0" />
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
