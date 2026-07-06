import { FileText, FolderGit2, Briefcase, Mail, Linkedin, Github } from 'lucide-react';
import { LINKS } from '../constants.js';

const NAV_ITEMS = [
  { id: 'readme',      label: 'README.md',    Icon: FileText   },
  { id: 'smartballot', label: 'smart-ballot', Icon: FolderGit2 },
  { id: 'siwes',       label: 'siwes-portal', Icon: FolderGit2 },
  { id: 'landscale',   label: 'landscale-api',Icon: FolderGit2 },
  { id: 'experience',  label: 'experience',   Icon: Briefcase  },
  { id: 'contact',     label: 'contact',      Icon: Mail       },
];

const CONTACT_ICONS = [
  { href: LINKS.email,    Icon: Mail,     label: 'Email',    download: null               },
  { href: LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn', download: null               },
  { href: LINKS.github,   Icon: Github,   label: 'GitHub',   download: null               },
  { href: LINKS.cv,       Icon: FileText, label: 'CV',       download: 'David-Abe-CV.pdf' },
];

export default function MobileNav({ active, openTab }) {
  return (
    <div className="md:hidden bg-[#161b22] border-b border-[#30363d] shrink-0">

      {/* File navigation — horizontally scrollable */}
      <div className="flex overflow-x-auto border-b border-[#30363d]/50 hide-scrollbar">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => openTab(id)}
              style={{ fontSize: '11px' }}
              className={`flex items-center gap-1.5 px-3 py-2.5 font-mono whitespace-nowrap transition-colors shrink-0 border-b-2 ${
                isActive
                  ? 'border-[#1f6feb] text-[#c9d1d9] bg-[#0d1117]'
                  : 'border-transparent text-[#6e7681] hover:text-[#c9d1d9] hover:bg-[#21262d]/50'
              }`}
            >
              <Icon size={11} className={isActive ? 'text-[#58a6ff]' : 'text-[#6e7681]'} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Contact icon strip — text labels hidden on very narrow screens */}
      <div className="flex items-center gap-1 px-3 py-1.5 flex-wrap">
        {CONTACT_ICONS.map(({ href, Icon, label, download }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            download={download ?? undefined}
            aria-label={label}
            style={{ fontSize: '10px' }}
            className="flex items-center gap-1 px-2 py-1 font-mono text-[#6e7681] hover:text-[#c9d1d9] rounded hover:bg-[#21262d] transition-colors"
          >
            <Icon size={11} className="shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
