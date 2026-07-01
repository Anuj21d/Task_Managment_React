import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Settings, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function Sidebar() {
  const { user } = useAppContext();
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Tasks', path: '/tasks', icon: CheckSquare },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="w-[260px] h-screen bg-[var(--color-surface)]/70 backdrop-blur-[16px] border-r border-[var(--color-surface)] flex flex-col pt-[32px] pb-[24px] px-[16px] shadow-[1px_0_0_0_var(--color-outline-variant)] z-10 sticky top-0">
      <div className="flex items-center gap-[12px] px-[16px] mb-[48px]">
        <div className="w-[32px] h-[32px] rounded-[8px] bg-[var(--color-primary)] flex items-center justify-center">
          <span className="text-white font-bold text-[18px]">F</span>
        </div>
        <h1 className="font-bold text-[20px] text-[var(--color-on-surface)] tracking-[-0.01em]">FocusTask</h1>
      </div>

      <nav className="flex-1 flex flex-col gap-[8px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              to={item.path}
              key={item.label}
              className={({ isActive }) => `flex items-center gap-[12px] px-[16px] py-[12px] rounded-[8px] font-medium text-[14px] transition-colors duration-200 ${
                isActive 
                  ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]' 
                  : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto px-[16px] pt-[24px] border-t border-[var(--color-outline-variant)]">
        <div className="flex items-center gap-[12px]">
          <div className="w-[40px] h-[40px] rounded-full bg-[var(--color-primary-container)] flex items-center justify-center text-[var(--color-on-primary-container)] font-semibold">
            {user.initials}
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[var(--color-on-surface)] leading-[20px]">{user.name}</p>
            <p className="text-[12px] text-[var(--color-on-surface-variant)] leading-[16px]">{user.plan}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
