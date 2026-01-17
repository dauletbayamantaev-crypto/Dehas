
import React, { useState } from 'react';
import { UserProfile, Language, translations, FinancialState } from '../types';

interface ProfileProps {
  user: UserProfile;
  state: FinancialState;
  lang: Language;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, state, lang, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);
  const t = translations[lang];

  const handleSave = () => {
    onUpdateUser({ ...user, name: tempName });
    setIsEditing(false);
  };

  const formatCurrency = (amount: number) => {
    const locale = lang === 'uz' ? 'uz-UZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    return new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency: 'UZS',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const statItems = [
    { 
      label: t.income, 
      val: state.totalIncome, 
      bg: 'bg-gradient-to-br from-[#05668d] to-[#028090]',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    },
    { 
      label: t.expense, 
      val: state.totalExpense, 
      bg: 'bg-gradient-to-br from-[#d90429] to-[#ef233c]',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    },
    { 
      label: t.savings, 
      val: state.savings, 
      bg: 'bg-gradient-to-br from-[#38b000] to-[#70e000]',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    { 
      label: t.debts, 
      val: state.totalDebts, 
      bg: 'bg-gradient-to-br from-[#1b4332] to-[#2d6a4f]',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="glass p-10 rounded-[40px] shadow-xl shadow-slate-200/40 flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-32 h-32 rounded-[32px] border-4 border-white/80 overflow-hidden shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover scale-110" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-[#05668d] text-white p-2.5 rounded-2xl border-4 border-white shadow-xl cursor-pointer hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            </svg>
          </div>
        </div>

        <div className="mt-8 w-full max-w-xs">
          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full px-6 py-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-white focus:outline-none focus:ring-4 focus:ring-[#05668d]/10 text-center font-black text-[#05668d] text-xl"
              />
              <button onClick={handleSave} className="w-full bg-[#05668d] text-white py-4 rounded-2xl font-black shadow-xl shadow-[#05668d]/20 hover:scale-[1.02] transition-transform">
                {t.profile.save}
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-black text-[#05668d] tracking-tight">{user.name}</h2>
              <p className="text-[#00a896] text-xs font-black uppercase tracking-[0.2em] mt-2 opacity-60">DEHA {t.profile.settings}</p>
              <button onClick={() => setIsEditing(true)} className="mt-6 px-6 py-2 bg-white/50 rounded-xl text-[#028090] text-sm font-black hover:bg-white transition-colors border border-white/50 shadow-sm">
                {t.profile.edit}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Contrast Statistics Grid */}
      <div className="glass p-8 rounded-[40px] shadow-xl shadow-slate-200/40">
        <h3 className="text-[#05668d] font-black uppercase tracking-widest mb-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#05668d]/10 rounded-xl flex items-center justify-center text-[#05668d]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          {t.profile.stats}
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {statItems.map((item, i) => (
            <div key={i} className={`${item.bg} p-6 rounded-[32px] text-white shadow-lg transition-transform hover:scale-[1.02] relative overflow-hidden group`}>
              <div className="absolute top-[-10%] right-[-5%] opacity-10 group-hover:scale-125 transition-transform duration-700">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {item.icon}
                </svg>
              </div>
              <div className="relative z-10">
                <p className="text-white/70 text-[10px] uppercase font-black tracking-[0.2em] mb-1">{item.label}</p>
                <p className="text-2xl font-black tracking-tight">{formatCurrency(item.val)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <button className="w-full py-5 text-[#d90429] font-black uppercase tracking-widest bg-white/40 rounded-[32px] hover:bg-[#d90429]/10 transition-all border border-white shadow-sm flex items-center justify-center gap-3">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        {t.profile.logout}
      </button>
    </div>
  );
};

export default Profile;
