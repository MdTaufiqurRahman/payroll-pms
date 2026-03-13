import { Bell, Search, ChevronDown, Shield, UserCog, User, Command } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import type { Role } from '../../data/mockData';
import { useState, useRef, useEffect } from 'react';

const roleConfig: Record<Role, { label: string; icon: React.ElementType; color: string; bg: string; ring: string }> = {
  admin: { label: 'Admin', icon: Shield, color: 'text-indigo-700', bg: 'bg-indigo-50', ring: 'ring-indigo-200' },
  manager: { label: 'Manager', icon: UserCog, color: 'text-violet-700', bg: 'bg-violet-50', ring: 'ring-violet-200' },
  employee: { label: 'Employee', icon: User, color: 'text-emerald-700', bg: 'bg-emerald-50', ring: 'ring-emerald-200' },
};

export function TopNav() {
  const { role, setRole } = useRole();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowRoleMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentRole = roleConfig[role];

  return (
    <header className="h-14 bg-white/90 backdrop-blur-xl border-b border-slate-200/50 flex items-center justify-between px-6 flex-shrink-0">
      {/* Left: Search */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-slate-50/80 hover:bg-slate-100/80 rounded-lg px-3 py-1.5 w-[320px] transition-colors border border-slate-200/50 cursor-pointer group">
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-[13px] text-slate-700 placeholder:text-slate-400 w-full cursor-pointer focus:cursor-text"
          />
          <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[9px] text-slate-400">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Role Switcher */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] ring-1 transition-all duration-200 hover:shadow-sm ${currentRole.bg} ${currentRole.color} ${currentRole.ring}`}
          >
            <currentRole.icon className="w-3 h-3" />
            <span>{currentRole.label}</span>
            <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 ${showRoleMenu ? 'rotate-180' : ''}`} />
          </button>
          {showRoleMenu && (
            <div className="absolute right-0 top-full mt-1.5 bg-white rounded-xl shadow-xl shadow-slate-200/60 border border-slate-200/60 py-1.5 w-44 z-50">
              <p className="text-[9px] text-slate-400 uppercase tracking-wider px-3 pb-1">Switch Role</p>
              {(Object.keys(roleConfig) as Role[]).map(r => {
                const cfg = roleConfig[r];
                return (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setShowRoleMenu(false); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-[13px] transition-all duration-150 ${
                      role === r ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <cfg.icon className="w-3.5 h-3.5" />
                    <span>{cfg.label}</span>
                    {role === r && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-slate-50 transition-all duration-150">
          <Bell className="w-4 h-4 text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="w-px h-6 bg-slate-200/60 mx-1" />

        {/* Avatar */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200/40">
            <span className="text-white text-[11px]">AJ</span>
          </div>
          <div className="hidden lg:block">
            <p className="text-[13px] text-slate-800 leading-none">Alex Johnson</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Engineering</p>
          </div>
        </div>
      </div>
    </header>
  );
}