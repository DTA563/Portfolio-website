export default function SidebarBtn({ id, label, Icon, active, onClick }) {
  const isActive = active === id;
  return (
    <button
      onClick={() => onClick(id)}
      style={{ fontSize: '11px' }}
      className={`relative w-full flex items-center gap-2 rounded py-1.5 px-3 font-mono transition-colors text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] ${
        isActive
          ? 'bg-[#21262d] text-[#c9d1d9]'
          : 'text-[#6e7681] hover:text-[#c9d1d9] hover:bg-[#21262d]/50'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#1f6feb] origin-center transition-[transform,opacity] duration-150 ${
          isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
      />
      <Icon size={13} className={isActive ? 'text-[#58a6ff]' : 'text-[#6e7681]'} />
      {label}
    </button>
  );
}
