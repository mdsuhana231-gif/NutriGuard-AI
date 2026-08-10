import React from 'react';

interface BottomNavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isGuardianMode?: boolean;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabChange,
  isGuardianMode = false,
}) => {
  const tabs = [
    { id: 'home', label: isGuardianMode ? 'Overview' : 'Home', icon: isGuardianMode ? 'dashboard' : 'home' },
    { id: 'supps', label: 'Supps', icon: 'pill' },
    { id: 'cycle', label: 'Cycle', icon: 'cycle' },
    { id: 'insights', label: 'Insights', icon: 'analytics' },
    { id: 'profile', label: isGuardianMode ? 'Guardian' : 'Profile', icon: isGuardianMode ? 'shield_person' : 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 rounded-t-2xl bg-[#ffffff]/95 backdrop-blur-lg shadow-[0_-4px_20px_rgba(124,82,170,0.15)] border-t border-[#dcc8e0]/40 flex justify-around items-center px-2 py-2 md:py-3 max-w-md md:max-w-xl mx-auto left-0 right-0">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ease-out active:scale-90 ${
              isActive
                ? 'bg-[#ffd6ee] text-[#3d0028] rounded-full px-4 py-1.5 shadow-sm font-bold'
                : 'text-[#604868] hover:text-[#e040a0] hover:bg-[#f2e8f2]/50 p-2 rounded-xl'
            }`}
          >
            <span
              className={`material-symbols-outlined text-2xl transition-transform ${
                isActive ? 'scale-110' : ''
              }`}
              style={{
                fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
              }}
            >
              {tab.icon}
            </span>
            <span className="text-[11px] font-['DM_Sans'] tracking-tight mt-0.5">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
