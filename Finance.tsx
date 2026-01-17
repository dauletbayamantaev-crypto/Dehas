
import React, { useState } from 'react';
import { FinancialState, Language, translations, Transaction, TransactionType, DebtDirection, Category } from '../types';

interface FinanceProps {
  state: FinancialState;
  lang: Language;
  onAddTransaction: (t: Omit<Transaction, 'id' | 'date'>) => void;
  onAddCategory: (c: Omit<Category, 'id'>) => void;
}

const Finance: React.FC<FinanceProps> = ({ state, lang, onAddTransaction, onAddCategory }) => {
  const [activeSubTab, setActiveSubTab] = useState<TransactionType>('daromad');
  const [showModal, setShowModal] = useState(false);
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  
  const [formData, setFormData] = useState({ 
    amount: '', 
    category: '', 
    note: '', 
    debtDirection: 'got' as DebtDirection,
    dueDate: ''
  });
  const t = translations[lang];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(lang === 'uz' ? 'uz-UZ' : 'en-US', { 
      style: 'currency', 
      currency: 'UZS',
      minimumFractionDigits: 0 
    }).format(amount);
  };

  const formatFullDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const locale = lang === 'uz' ? 'uz-UZ' : 'en-US';
    return `${date.toLocaleDateString(locale, {day: '2-digit', month: '2-digit', year: 'numeric'})}, ${date.toLocaleTimeString(locale, {hour: '2-digit', minute: '2-digit'})}`;
  };

  // Byudjet ulushini hisoblash
  const totalAmountForType = state.transactions
    .filter(tr => tr.type === activeSubTab)
    .reduce((sum, tr) => sum + tr.amount, 0);

  const categoryStats = state.categories
    .filter(c => c.type === activeSubTab)
    .map(cat => {
      const amount = state.transactions
        .filter(tr => tr.type === activeSubTab && tr.category === cat.name)
        .reduce((sum, tr) => sum + tr.amount, 0);
      const percent = totalAmountForType > 0 ? (amount / totalAmountForType) * 100 : 0;
      return { ...cat, amount, percent };
    })
    .sort((a, b) => b.amount - a.amount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) return;
    
    onAddTransaction({
      type: activeSubTab,
      amount: Number(formData.amount),
      category: formData.category,
      note: formData.note,
      debtDirection: activeSubTab === 'qarz' ? formData.debtDirection : undefined,
      dueDate: activeSubTab === 'qarz' ? formData.dueDate : undefined
    });
    
    setFormData({ amount: '', category: '', note: '', debtDirection: 'got', dueDate: '' });
    setShowModal(false);
  };

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddCategory({ name: newCatName.trim(), type: activeSubTab });
    setNewCatName('');
    setShowCatModal(false);
  };

  const filteredTransactions = state.transactions
    .filter(tr => tr.type === activeSubTab)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const subTabs = [
    { id: 'daromad', label: t.income, color: '#05668d' },
    { id: 'xarajat', label: t.expense, color: '#d90429' },
    { id: 'qarz', label: t.debts, color: '#1b4332' }
  ];

  return (
    <div className="space-y-6">
      <div className="glass p-2 rounded-[28px] flex gap-2">
        {subTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as TransactionType)}
            className={`flex-1 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
              activeSubTab === tab.id 
                ? 'bg-[#05668d] text-white shadow-md scale-[1.02]' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Budget Breakdown Analysis */}
      {activeSubTab !== 'qarz' && categoryStats.length > 0 && (
        <div className="glass p-6 rounded-[32px] border-white/50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[#05668d] text-[10px] font-black uppercase tracking-widest">{activeSubTab === 'xarajat' ? 'Xarajatlar tahlili' : 'Daromadlar tahlili'} (%)</h3>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{formatCurrency(totalAmountForType)}</span>
          </div>
          <div className="space-y-4">
            {categoryStats.filter(c => c.amount > 0).map(cat => (
              <div key={cat.id} className="space-y-1">
                <div className="flex justify-between text-[11px] font-black text-slate-700">
                  <span>{cat.name}</span>
                  <span className={activeSubTab === 'xarajat' ? 'text-rose-600' : 'text-emerald-600'}>{cat.percent.toFixed(1)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${activeSubTab === 'xarajat' ? 'bg-rose-400' : 'bg-emerald-400'}`}
                    style={{ width: `${cat.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <button 
          onClick={() => setShowModal(true)}
          className="flex-[2] glass py-6 rounded-[32px] border-dashed border-2 border-[#05668d]/20 text-[#05668d] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white/80 transition-all"
        >
          <div className="w-10 h-10 bg-[#05668d] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#05668d]/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          </div>
          {t.finance.add}
        </button>

        {activeSubTab !== 'qarz' && (
          <button 
            onClick={() => setShowCatModal(true)}
            className="flex-1 glass py-6 rounded-[32px] border-dashed border-2 border-[#00a896]/20 text-[#00a896] font-black uppercase tracking-tight flex flex-col items-center justify-center gap-1 hover:bg-white/80 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
            <span className="text-[9px]">{t.finance.addCategory}</span>
          </button>
        )}
      </div>

      <div className="glass p-8 rounded-[40px] shadow-sm border-white/50">
        <h3 className="text-[#05668d] font-black uppercase tracking-widest mb-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#05668d]/10 rounded-xl flex items-center justify-center text-[#05668d]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          {t.finance.history}
        </h3>

        <div className="space-y-4">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-10 opacity-30 italic font-medium">
              {t.finance.noTransactions}
            </div>
          ) : (
            filteredTransactions.map(tr => {
              const isPositive = tr.type === 'daromad' || (tr.type === 'qarz' && tr.debtDirection === 'got');
              return (
                <div key={tr.id} className="bg-white/40 p-5 rounded-3xl border border-white/60 flex justify-between items-center group hover:bg-white transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isPositive ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isPositive ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />}
                      </svg>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-black text-[#05668d] tracking-tight">{tr.category}</p>
                        {tr.type === 'qarz' && (
                          <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold uppercase ${tr.debtDirection === 'got' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                            {tr.debtDirection === 'got' ? t.finance.debtGot : t.finance.debtGave}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        {tr.note || '...'} {tr.dueDate && ` | Muddati: ${tr.dueDate}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-lg ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isPositive ? '+' : '-'}{formatCurrency(tr.amount)}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold">{formatFullDate(tr.date)}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Transaction Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#05668d]/10 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-md p-8 rounded-[40px] shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-2xl font-black text-[#05668d] mb-6 flex items-center gap-3 capitalize">
              {activeSubTab === 'qarz' ? t.debts : activeSubTab} {t.finance.add}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {activeSubTab === 'qarz' && (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.debtType}</label>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-white/50 rounded-2xl border border-white">
                      <button type="button" onClick={() => setFormData({...formData, debtDirection: 'got'})} className={`py-3 rounded-xl text-[10px] font-black uppercase transition-all ${formData.debtDirection === 'got' ? 'bg-[#05668d] text-white shadow-md' : 'text-slate-400'}`}>
                        {t.finance.debtGot}
                      </button>
                      <button type="button" onClick={() => setFormData({...formData, debtDirection: 'gave'})} className={`py-3 rounded-xl text-[10px] font-black uppercase transition-all ${formData.debtDirection === 'gave' ? 'bg-[#d90429] text-white shadow-md' : 'text-slate-400'}`}>
                        {t.finance.debtGave}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.dueDate}</label>
                    <input type="date" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#05668d]/10 font-bold" />
                  </div>
                </>
              )}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.amount}</label>
                <input type="number" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#05668d]/10 font-black text-xl text-[#05668d]" placeholder="0.00" />
              </div>
              
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.category}</label>
                {activeSubTab === 'qarz' ? (
                  <input type="text" required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#05668d]/10 font-bold" placeholder="Ism..." />
                ) : (
                  <select 
                    required 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#05668d]/10 font-bold appearance-none"
                  >
                    <option value="">{t.finance.category}</option>
                    {state.categories.filter(c => c.type === activeSubTab).map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.note}</label>
                <textarea value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#05668d]/10 font-medium" rows={2} />
              </div>
              
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-black uppercase tracking-widest text-slate-400 bg-white/50 rounded-2xl hover:bg-white">{t.finance.cancel}</button>
                <button type="submit" className="flex-1 py-4 font-black uppercase tracking-widest text-white bg-[#05668d] rounded-2xl shadow-lg hover:scale-[1.02] transition-transform">{t.finance.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {showCatModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#00a896]/10 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-sm p-8 rounded-[40px] shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-xl font-black text-[#00a896] mb-6 flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
              {t.finance.addCategory}
            </h2>
            <form onSubmit={handleAddCategorySubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t.finance.categoryPlaceholder}</label>
                <input 
                  type="text" 
                  autoFocus
                  required 
                  value={newCatName} 
                  onChange={e => setNewCatName(e.target.value)} 
                  className="w-full bg-white/50 border border-white p-4 rounded-2xl outline-none focus:ring-4 focus:ring-[#00a896]/10 font-bold" 
                  placeholder="..." 
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCatModal(false)} className="flex-1 py-4 font-black uppercase tracking-widest text-slate-400 bg-white/50 rounded-2xl hover:bg-white">{t.finance.cancel}</button>
                <button type="submit" className="flex-1 py-4 font-black uppercase tracking-widest text-white bg-[#00a896] rounded-2xl shadow-lg hover:scale-[1.02] transition-transform">{t.finance.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finance;
