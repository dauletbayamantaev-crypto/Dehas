
import React, { useState } from 'react';
import { FinancialState, Language, translations, Plan } from '../types';

interface PlansProps {
  state: FinancialState;
  lang: Language;
  onUpdatePlans: (plans: Plan[]) => void;
}

const Plans: React.FC<PlansProps> = ({ state, lang, onUpdatePlans }) => {
  const [activePlanType, setActivePlanType] = useState<Plan['type']>('daily');
  const [newPlanText, setNewPlanText] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  const t = translations[lang];

  const weekDays = lang === 'uz' 
    ? ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba']
    : lang === 'ru' 
    ? ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']
    : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const months = lang === 'uz'
    ? ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr']
    : lang === 'ru'
    ? ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Fix: Defined togglePlan to handle completion state
  const togglePlan = (id: string) => {
    const updatedPlans = state.plans.map(p => 
      p.id === id ? { ...p, completed: !p.completed } : p
    );
    onUpdatePlans(updatedPlans);
  };

  // Fix: Defined deletePlan to remove plan from state
  const deletePlan = (id: string) => {
    const updatedPlans = state.plans.filter(p => p.id !== id);
    onUpdatePlans(updatedPlans);
  };

  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanText.trim()) return;
    
    const newPlan: Plan = {
      id: Math.random().toString(36).substr(2, 9),
      text: newPlanText.trim(),
      completed: false,
      type: activePlanType,
      startTime: startTime || undefined,
      endTime: endTime || undefined
    };
    
    onUpdatePlans([...state.plans, newPlan]);
    setNewPlanText('');
    setStartTime('');
    setEndTime('');
    setShowAddForm(false);
  };

  const calculateDuration = (start: string, end: string, type: Plan['type']) => {
    if (!start || !end) return null;

    if (type === 'daily') {
      const [h1, m1] = start.split(':').map(Number);
      const [h2, m2] = end.split(':').map(Number);
      let diff = (h2 * 60 + m2) - (h1 * 60 + m1);
      if (diff < 0) diff += 24 * 60;
      const hours = Math.floor(diff / 60);
      const mins = diff % 60;
      return lang === 'uz' ? `${hours}s ${mins}m` : `${hours}h ${mins}m`;
    }

    if (type === 'weekly') {
      const d1 = weekDays.indexOf(start);
      const d2 = weekDays.indexOf(end);
      let diff = d2 - d1 + 1;
      if (diff <= 0) diff += 7;
      return lang === 'uz' ? `${diff} kun` : lang === 'ru' ? `${diff} дн` : `${diff} days`;
    }

    if (type === 'monthly') {
      const diff = Math.abs(Number(end) - Number(start)) + 1;
      return lang === 'uz' ? `${diff} kun` : lang === 'ru' ? `${diff} дн` : `${diff} days`;
    }

    if (type === 'yearly') {
      const m1 = months.indexOf(start);
      const m2 = months.indexOf(end);
      let diff = m2 - m1 + 1;
      if (diff <= 0) diff += 12;
      return lang === 'uz' ? `${diff} oy` : lang === 'ru' ? `${diff} мес` : `${diff} months`;
    }
    
    return null;
  };

  const filteredPlans = state.plans.filter(p => p.type === activePlanType);
  const completedCount = filteredPlans.filter(p => p.completed).length;
  const progress = filteredPlans.length > 0 ? (completedCount / filteredPlans.length) * 100 : 0;

  const dynamicTitle = lang === 'uz' 
    ? `Mening ${t.plans[activePlanType].toLowerCase()} rejalarim`
    : lang === 'ru'
    ? `Мои ${t.plans[activePlanType].toLowerCase()} планы`
    : `My ${t.plans[activePlanType].toLowerCase()} plans`;

  const renderTimeFields = () => {
    switch(activePlanType) {
      case 'daily':
        return (
          <>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none" />
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none" />
          </>
        );
      case 'weekly':
        return (
          <>
            <select value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.startTime}</option>
              {weekDays.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.endTime}</option>
              {weekDays.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </>
        );
      case 'monthly':
        return (
          <>
            <select value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.startTime}</option>
              {[...Array(31)].map((_, i) => <option key={i+1} value={i+1}>{i+1}-sana</option>)}
            </select>
            <select value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.endTime}</option>
              {[...Array(31)].map((_, i) => <option key={i+1} value={i+1}>{i+1}-sana</option>)}
            </select>
          </>
        );
      case 'yearly':
        return (
          <>
            <select value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.startTime}</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full glass px-4 py-3 rounded-xl font-bold text-[#05668d] outline-none">
              <option value="">{t.plans.endTime}</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass p-2 rounded-[28px] flex gap-1 overflow-x-auto no-scrollbar">
        {(['daily', 'weekly', 'monthly', 'yearly'] as Plan['type'][]).map((type) => (
          <button
            key={type}
            onClick={() => { setActivePlanType(type); setStartTime(''); setEndTime(''); }}
            className={`flex-1 min-w-[70px] py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all ${
              activePlanType === type ? 'bg-[#05668d] text-white shadow-lg scale-[1.05]' : 'text-slate-400'
            }`}
          >
            {t.plans[type]}
          </button>
        ))}
      </div>

      <div className="glass p-8 rounded-[40px] shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-end mb-4 relative z-10">
          <div className="max-w-[70%]">
            <h3 className="text-[#05668d] text-xl font-black leading-tight capitalize">{dynamicTitle}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.plans.progress}</p>
          </div>
          <p className="text-3xl font-black text-[#00a896]">{Math.round(progress)}%</p>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-2">
          <div className="h-full bg-gradient-to-r from-[#00a896] to-[#05668d] transition-all duration-700" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {!showAddForm ? (
        <button onClick={() => setShowAddForm(true)} className="w-full glass py-5 rounded-[24px] border-dashed border-2 border-[#05668d]/20 text-[#05668d] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all">
          <div className="w-8 h-8 bg-[#05668d] text-white rounded-xl flex items-center justify-center shadow-lg"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg></div>
          {t.plans.add}
        </button>
      ) : (
        <div className="glass p-6 rounded-[32px] shadow-xl animate-in zoom-in-95 duration-300">
          <form onSubmit={handleAddPlan} className="space-y-4">
            <input type="text" required autoFocus value={newPlanText} onChange={(e) => setNewPlanText(e.target.value)} placeholder={t.plans.placeholder} className="w-full glass px-6 py-4 rounded-[20px] font-bold text-[#05668d] focus:ring-4 focus:ring-[#05668d]/10 outline-none" />
            <div className="grid grid-cols-2 gap-4">
              {renderTimeFields()}
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-4 text-slate-400 font-black uppercase text-[10px] tracking-widest rounded-2xl">{t.finance.cancel}</button>
              <button type="submit" className="flex-[2] bg-[#05668d] text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg hover:scale-[1.02] transition-transform">{t.plans.add}</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {filteredPlans.length === 0 ? (
          <div className="text-center py-20 opacity-20 italic font-medium">{t.plans.noPlans}</div>
        ) : (
          filteredPlans.map((plan) => (
            <div key={plan.id} className={`glass p-5 rounded-[24px] flex items-center justify-between group transition-all ${plan.completed ? 'opacity-50' : ''}`}>
              <div className="flex items-center gap-4 flex-1">
                <button onClick={() => togglePlan(plan.id)} className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${plan.completed ? 'bg-[#00a896] border-[#00a896] text-white shadow-md' : 'border-[#05668d]/20 hover:border-[#05668d]'}`}>
                  {plan.completed && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                </button>
                <div className="flex flex-col">
                  <span className={`font-bold text-[#05668d] text-sm ${plan.completed ? 'line-through opacity-70' : ''}`}>{plan.text}</span>
                  {(plan.startTime || plan.endTime) && (
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-[#05668d]/5 rounded-lg text-[8px] font-black text-[#05668d] uppercase">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {plan.type === 'monthly' ? (plan.startTime ? `${plan.startTime}-sana` : '??') : plan.startTime || '??'} — {plan.type === 'monthly' ? (plan.endTime ? `${plan.endTime}-sana` : '??') : plan.endTime || '??'}
                      </div>
                      {plan.startTime && plan.endTime && (
                        <span className="text-[8px] font-black text-[#00a896] uppercase opacity-70">
                          ({calculateDuration(plan.startTime, plan.endTime, plan.type)})
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <button onClick={() => deletePlan(plan.id)} className="opacity-0 group-hover:opacity-100 p-2 text-rose-400 hover:text-rose-600 transition-all ml-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Plans;
