import { FileText, FolderGit2, Briefcase, Mail, Linkedin, Github, ChevronRight } from 'lucide-react';
import { LINKS } from '../constants.js';
import SidebarBtn from '../ui/SidebarBtn.jsx';

import SettingsIcon from '../ui/SettingsIcon.jsx';


const CONTACT_LINKS = [
  { href: LINKS.email,    Icon: Mail,     label: 'davidabe600@gmail.com', download: null               },
  { href: LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn',              download: null               },
  { href: LINKS.github,   Icon: Github,   label: 'github.com/DTA563',    download: null               },
  { href: LINKS.cv,       Icon: FileText, label: 'Download CV',           download: 'David-Abe-CV.pdf' },
];

const PROJECT_ITEMS = [
  { id: 'smartballot', label: 'smart-ballot.ts' },
  { id: 'vero',        label: 'vero-lending.ts' },
  { id: 'abode',       label: 'abode-booking.ts' },
  { id: 'revertii',    label: 'revertii.ts' },
  { id: 'nextech',     label: 'nextech-portal.ts' },
  { id: 'meridian',    label: 'meridian-engine.ts' },
];

const ARCHIVE_ITEMS = [
  { id: 'siwes',     label: 'siwes-portal.ts' },
  { id: 'landscale', label: 'landscale-api.ts' },
];

export default function Sidebar({ active, folderOpen, setFolderOpen, archiveOpen, setArchiveOpen, openTab }) {
  return (
    <aside className="hidden md:flex md:w-56 bg-[#161b22] border-r border-[#30363d] flex-col shrink-0 h-full">

      {/* Header */}
      <div className="px-4 py-2.5 border-b border-[#30363d]">
        <p className="font-mono text-[#4b5563] font-bold uppercase tracking-[0.15em]" style={{ fontSize: '10px' }}>
          Explorer
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-1.5 space-y-0.5 font-mono">

        <SidebarBtn id="readme" label="README.md" Icon={FileText} active={active} onClick={openTab} />

        {/* /projects collapsible folder */}
        <button
          onClick={() => setFolderOpen(v => !v)}
          aria-expanded={folderOpen}
          style={{ fontSize: '11px' }}
          className="w-full flex items-center gap-1 px-3 py-1.5 rounded text-[#6e7681] hover:text-[#c9d1d9] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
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
          <div className="ml-3 space-y-0.5">
            {PROJECT_ITEMS.map(({ id, label }) => (
              <SidebarBtn key={id} id={id} label={label} Icon={FolderGit2} active={active} onClick={openTab} />
            ))}
          </div>
        )}

        {/* /archive collapsible folder */}
        <button
          onClick={() => setArchiveOpen(v => !v)}
          aria-expanded={archiveOpen}
          style={{ fontSize: '11px' }}
          className="w-full flex items-center gap-1 px-3 py-1.5 rounded text-[#6e7681] hover:text-[#c9d1d9] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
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
          <div className="ml-3 space-y-0.5">
            {ARCHIVE_ITEMS.map(({ id, label }) => (
              <SidebarBtn key={id} id={id} label={label} Icon={FolderGit2} active={active} onClick={openTab} />
            ))}
          </div>
        )}

        <SidebarBtn id="experience" label="experience.json" Icon={Briefcase} active={active} onClick={openTab} />
        <SidebarBtn id="contact"    label="contact.json"    Icon={Mail}      active={active} onClick={openTab} />
        <SidebarBtn id="settings"   label="settings.json"   Icon={SettingsIcon}  active={active} onClick={openTab} />
      </nav>

      {/* Contact links */}
      <div className="p-2 border-t border-[#30363d] space-y-0.5">
        {CONTACT_LINKS.map(({ href, Icon, label, download }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            download={download ?? undefined}
            style={{ fontSize: '11px' }}
            className="flex items-center gap-2 font-mono text-[#6e7681] hover:text-[#c9d1d9] px-3 py-1.5 rounded hover:bg-[#21262d] transition-colors truncate"
          >
            <Icon size={12} className="shrink-0" />
            {label}
          </a>
        ))}
      </div>
    </aside>
  );
}
