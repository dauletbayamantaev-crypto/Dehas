
import React from 'react';
import { TabType, Language, translations } from '../types';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  lang: Language;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange, lang }) => {
  const t = translations[lang];
  const tabs = [
    { type: TabType.ASOSIY, label: t.tabs[0], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
    )},
    { type: TabType.DAROMAD_HARAJAT, label: t.tabs[1], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    )},
    { type: TabType.JAMG_ARMA, label: t.tabs[2], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 11l7-7 7 7M5 19l7-7 7 7" /></svg>
    )},
    { type: TabType.REJALAR, label: t.tabs[3], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
    )},
    { type: TabType.MONITORING, label: t.tabs[4], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
    )},
    { type: TabType.PROFIL, label: t.tabs[5], icon: (color: string) => (
      <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
    )}
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-4 rounded-[32px] z-50 shadow-2xl border-white/40 w-[95%] max-w-xl">
      <div className="flex justify-between items-center gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.type;
          const color = isActive ? '#05668d' : '#94a3b8';
          return (
            <button
              key={tab.type}
              onClick={() => onTabChange(tab.type)}
              className="flex flex-col items-center gap-1.5 group outline-none flex-1"
            >
              <div className={`transition-all duration-300 p-2 rounded-2xl ${isActive ? 'bg-[#05668d]/10 scale-110' : 'group-hover:scale-110'}`}>
                {tab.icon(color)}
              </div>
              <span className={`text-[7px] font-black uppercase tracking-tighter transition-colors text-center ${isActive ? 'text-[#05668d]' : 'text-slate-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
