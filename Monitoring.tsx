
import React, { useState, useMemo } from 'react';
import { FinancialState, Language, translations, Transaction } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MonitoringProps {
  state: FinancialState;
  lang: Language;
}

type Period = 'day' | 'week' | 'month' | 'year';

const Monitoring: React.FC<MonitoringProps> = ({ state, lang }) => {
  const [period, setPeriod] = useState<Period>('month');
  const t = translations[lang];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(lang === 'uz' ? 'uz-UZ' : 'en-US', { 
      style: 'currency', 
      currency: 'UZS',
      minimumFractionDigits: 0 
    }).format(amount);
  };

  const filteredData = useMemo(() => {
    const now = new Date();
    const startOfPeriod = new Date();

    if (period === 'day') {
      startOfPeriod.setHours(0, 0, 0, 0);
    } else if (period === 'week') {
      startOfPeriod.setDate(now.getDate() - 7);
    } else if (period === 'month') {
      startOfPeriod.setMonth(now.getMonth() - 1);
    } else if (period === 'year') {
      startOfPeriod.setFullYear(now.getFullYear() - 1);
    }

    const filtered = state.transactions.filter(tr => new Date(tr.date) >= startOfPeriod);
    
    const income = filtered.filter(tr => tr.type === 'daromad' || (tr.type === 'qarz' && tr.debtDirection === 'got'))
      .reduce((sum, tr) => sum + tr.amount, 0);
    
    const expense = filtered.filter(tr => tr.type === 'xarajat' || (tr.type === 'qarz' && tr.debtDirection === 'gave'))
      .reduce((sum, tr) => sum + tr.amount, 0);

    // Kategoriya bo'yicha saralash
    const catMap: Record<string, number> = {};
    filtered.filter(tr => tr.type === 'xarajat').forEach(tr => {
      catMap[tr.category] = (catMap[tr.category] || 0) + tr.amount;
    });

    const categories = Object.entries(catMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    return { income, expense, categories, raw: filtered };
  }, [state.transactions, period]);

  const chartData = [
    { name: t.income, value: filteredData.income, color: '#00a896' },
    { name: t.expense, value: filteredData.expense, color: '#d90429' }
  ];

  return (
    <div className="space-y-6">
      <div className="glass p-2 rounded-[28px] flex gap-2">
        {(['day', 'week', 'month', 'year'] as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`flex-1 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
              period === p 
                ? 'bg-white shadow-md text-[#05668d] scale-[1.05]' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {t.monitoring[p]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-8 rounded-[40px] shadow-sm">
          <h3 className="text-[#05668d] text-[10px] font-black uppercase tracking-widest mb-6">{t.monitoring.summary}</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 800, fontSize: 10}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}}
                  formatter={(val: number) => [formatCurrency(val), '']}
                />
                <Bar dataKey="value" radius={[12, 12, 12, 12]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-4">
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase">{t.income}</p>
              <p className="text-emerald-600 font-black">{formatCurrency(filteredData.income)}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase">{t.expense}</p>
              <p className="text-rose-600 font-black">{formatCurrency(filteredData.expense)}</p>
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-[40px] shadow-sm">
          <h3 className="text-[#05668d] text-[10px] font-black uppercase tracking-widest mb-6">{t.monitoring.topCategories}</h3>
          <div className="space-y-4">
            {filteredData.categories.length === 0 ? (
              <div className="text-center py-20 opacity-20 italic text-sm">{t.monitoring.noData}</div>
            ) : (
              filteredData.categories.map((cat, i) => (
                <div key={cat.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-black text-slate-700">{cat.name}</span>
                    <span className="text-xs font-bold text-slate-400">{formatCurrency(cat.value)}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#028090] rounded-full" 
                      style={{ width: `${(cat.value / filteredData.expense) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="glass p-8 rounded-[40px] overflow-hidden">
         <h3 className="text-[#05668d] text-[10px] font-black uppercase tracking-widest mb-6">{t.finance.history}</h3>
         <div className="max-h-60 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            {filteredData.raw.length === 0 ? (
               <div className="text-center py-10 opacity-20 italic">{t.monitoring.noData}</div>
            ) : (
              filteredData.raw.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(tr => (
                <div key={tr.id} className="flex justify-between items-center p-3 hover:bg-white/50 rounded-2xl transition-colors">
                  <div>
                    <p className="text-xs font-black text-slate-800">{tr.category}</p>
                    <p className="text-[10px] text-slate-400">{new Date(tr.date).toLocaleDateString()}</p>
                  </div>
                  <p className={`text-xs font-black ${tr.type === 'daromad' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {tr.type === 'daromad' ? '+' : '-'}{formatCurrency(tr.amount)}
                  </p>
                </div>
              ))
            )}
         </div>
      </div>
    </div>
  );
};

export default Monitoring;
