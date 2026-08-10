import React from 'react';
import { UserProfile } from '../types';

interface TopAppBarProps {
  user: UserProfile;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onRoleToggle: () => void;
  unreadAlertsCount?: number;
  onNotificationClick: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  user,
  onTabChange,
  onRoleToggle,
  unreadAlertsCount = 1,
  onNotificationClick,
}) => {
  const isGuardian = user.role === 'guardian';

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fef7ff]/80 backdrop-blur-md shadow-[0_4px_16px_rgba(224,64,160,0.1)] flex justify-between items-center px-4 md:px-8 py-3.5 border-b border-[#dcc8e0]/30">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onTabChange('profile')}
          className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#f080c0] shadow-sm hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
          title="View Profile / Guardian Settings"
        >
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span
              onClick={() => onTabChange('home')}
              className="text-lg md:text-xl font-['DM_Sans'] font-black text-[#e040a0] cursor-pointer hover:opacity-90 transition-opacity tracking-tight"
            >
              {isGuardian ? "Sarah's Wellness 💗" : "NutriGuard AI"}
            </span>

            {/* Role Switcher Badge */}
            <button
              onClick={onRoleToggle}
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-all duration-300 flex items-center gap-1 ${
                isGuardian
                  ? 'bg-[#eedcff] text-[#7c52aa] border border-[#c8a8e8]'
                  : 'bg-[#ffd6ee] text-[#a02070] border border-[#f0a0cc]'
              }`}
              title="Click to switch between Individual and Guardian Mode"
            >
              <span className="material-symbols-outlined text-[14px]">
                {isGuardian ? 'shield_person' : 'person'}
              </span>
              {isGuardian ? 'Guardian Mode' : 'Individual'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Quick Role Switch Button for Desktop */}
        <button
          onClick={onRoleToggle}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#f2e8f2] text-[#7c52aa] hover:bg-[#eedcff] active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-sm">published_with_changes</span>
          Switch to {isGuardian ? 'Individual View' : 'Guardian View'}
        </button>

        {/* Notification Bell */}
        <button
          onClick={onNotificationClick}
          className="relative w-10 h-10 rounded-full flex items-center justify-center bg-[#f8eef8] hover:bg-[#f2e8f2] active:scale-95 transition-all text-[#e040a0]"
          aria-label="Notifications"
        >
          <span
            className="material-symbols-outlined text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            notifications
          </span>
          {unreadAlertsCount > 0 && (
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#e53e3e] rounded-full shadow-[0_0_8px_rgba(229,62,62,0.6)] animate-pulse" />
          )}
        </button>
      </div>
    </header>
  );
};
