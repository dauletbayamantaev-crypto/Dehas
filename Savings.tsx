
import React, { useState } from 'react';
import { FinancialState, Language, translations, SavingGoal } from '../types';

interface SavingsProps {
  state: FinancialState;
  lang: Language;
  onAddGoal: (goal: Omit<SavingGoal, 'id' | 'currentAmount'>) => void;
  onContribute: (goalId: string, amount: number) => void;
}

const Savings: React.FC<SavingsProps> = ({ state, lang, onAddGoal, onContribute }) => {
  const [showModal, setShowModal] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState<string | null>(null);
  const [moneyAmount, setMoneyAmount] = useState('');
  const [newGoal, setNewGoal] = useState({ title: '', targetAmount: '', deadline: '', icon: '🎯' });
  const t = translations[lang];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(lang === 'uz' ? 'uz-UZ' : 'en-US', { 
      style: 'currency', currency: 'UZS', minimumFractionDigits: 0 
    }).format(amount);
  };

  const handleSubmitGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.title || !newGoal.targetAmount) return;
    onAddGoal({
      title: newGoal.title,
      targetAmount: Number(newGoal.targetAmount),
      deadline: newGoal.deadline,
      icon: newGoal.icon
    });
    setNewGoal({ title: '', targetAmount: '', deadline: '', icon: '🎯' });
    setShowModal(false);
  };

  const handleContribute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moneyAmount || !showAddMoneyModal) return;
    onContribute(showAddMoneyModal, Number(moneyAmount));
    setMoneyAmount('');
    setShowAddMoneyModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Total Savings Header */}
      <div className="bg-gradient-to-br from-[#00a896] to-[#028090] p-8 rounded-[40px] text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">{t.savings_page.stats}</p>
          <p className="text-4xl font-black">{formatCurrency(state.savings)}</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="relative z-10 bg-white/20 backdrop-blur-md hover:bg-white/30 p-4 rounded-3xl transition-all shadow-lg"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </button>
        <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <h2 className="text-[#05668d] font-black uppercase tracking-widest pl-2">{t.savings_page.title}</h2>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.savingGoals.length === 0 ? (
          <div className="md:col-span-2 glass p-16 rounded-[40px] text-center opacity-40 italic">
            {t.soon}
          </div>
        ) : (
          state.savingGoals.map(goal => {
            const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
            const isCompleted = progress === 100;
            return (
              <div key={goal.id} className="glass p-6 rounded-[32px] shadow-sm border-white/50 relative group hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                    {goal.icon}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.savings_page.deadline}</p>
                    <p className="text-xs font-bold text-[#05668d]">{goal.deadline || '—'}</p>
                  </div>
                </div>
                
                <h3 className="font-black text-lg text-slate-800 mb-1">{goal.title}</h3>
                <p className="text-xs font-bold text-slate-400 mb-6">
                  {formatCurrency(goal.currentAmount)} / <span className="text-[#028090]">{formatCurrency(goal.targetAmount)}</span>
                </p>

                <div className="relative h-4 bg-slate-100 rounded-full mb-6 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out rounded-full ${isCompleted ? 'bg-emerald-500 animate-pulse' : 'bg-[#00a896]'}`}
                    style={{ width: `${progress}%` }}
                  ></div>
                  {isCompleted && (
                    <div className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-white uppercase">
                      {t.savings_page.completed}
                    </div>
                  )}
                </div>

                {!isCompleted && (
                  <button 
                    onClick={() => setShowAddMoneyModal(goal.id)}
                    className="w-full py-3 bg-[#05668d]/5 hover:bg-[#05668d] hover:text-white text-[#05668d] font-black text-[10px] uppercase tracking-widest rounded-2xl transition-all"
                  >
                    {t.savings_page.contribute}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Goal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#00a896]/10 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-md p-8 rounded-[40px] shadow-2xl animate-in zoom-in-95">
            <h2 className="text-2xl font-black text-[#00a896] mb-6">{t.savings_page.addGoal}</h2>
            <form onSubmit={handleSubmitGoal} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">{t.savings_page.goalTitle}</label>
                <input required type="text" value={newGoal.title} onChange={e => setNewGoal({...newGoal, title: e.target.value})} className="w-full p-4 bg-white/50 rounded-2xl border border-white font-bold" placeholder={t.savings_page.goalPlaceholder} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">{t.savings_page.targetAmount}</label>
                  <input required type="number" value={newGoal.targetAmount} onChange={e => setNewGoal({...newGoal, targetAmount: e.target.value})} className="w-full p-4 bg-white/50 rounded-2xl border border-white font-bold" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">{t.savings_page.deadline}</label>
                  <input type="date" value={newGoal.deadline} onChange={e => setNewGoal({...newGoal, deadline: e.target.value})} className="w-full p-4 bg-white/50 rounded-2xl border border-white font-bold text-xs" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-black uppercase text-slate-400 bg-white/50 rounded-2xl">{t.finance.cancel}</button>
                <button type="submit" className="flex-1 py-4 font-black uppercase text-white bg-[#00a896] rounded-2xl shadow-lg">{t.finance.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Money Modal */}
      {showAddMoneyModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#05668d]/10 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-sm p-8 rounded-[40px] shadow-2xl animate-in zoom-in-95">
            <h2 className="text-xl font-black text-[#05668d] mb-4">{t.savings_page.contribute}</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-6">{t.savings_page.transferFromBalance}</p>
            <form onSubmit={handleContribute} className="space-y-6">
              <input 
                autoFocus 
                required 
                type="number" 
                value={moneyAmount} 
                onChange={e => setMoneyAmount(e.target.value)} 
                className="w-full p-6 bg-white/50 rounded-3xl border border-white font-black text-2xl text-center text-[#05668d]" 
                placeholder="0"
              />
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowAddMoneyModal(null)} className="flex-1 py-4 font-black uppercase text-slate-400 bg-white/50 rounded-2xl">{t.finance.cancel}</button>
                <button type="submit" className="flex-1 py-4 font-black uppercase text-white bg-[#05668d] rounded-2xl shadow-lg">{t.finance.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Savings;
