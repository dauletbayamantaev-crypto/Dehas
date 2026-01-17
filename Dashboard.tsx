
import React, { useEffect, useState } from 'react';
import { FinancialState, Language, translations } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardProps {
  state: FinancialState;
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ state, lang }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const t = translations[lang];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCurrency = (amount: number) => {
    const locale = lang === 'uz' ? 'uz-UZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    return new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency: 'UZS',
      minimumFractionDigits: 0 
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    const day = date.getDate();
    const monthIdx = date.getMonth();
    const weekdayIdx = date.getDay();

    const monthsDict = {
      uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktyabr', 'noyabr', 'dekabr'],
      ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    };

    const daysDict = {
      uz: ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'],
      ru: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
      en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    };

    if (lang === 'uz') {
      return `${day}-${monthsDict.uz[monthIdx]}, ${daysDict.uz[weekdayIdx]}`;
    } else if (lang === 'ru') {
      return `${day} ${monthsDict.ru[monthIdx]}, ${daysDict.ru[weekdayIdx]}`;
    } else {
      return `${monthsDict.en[monthIdx]} ${day}, ${daysDict.en[weekdayIdx]}`;
    }
  };

  const totalValue = state.savings + state.totalExpense + state.totalDebts;
  const chartData = [
    { name: t.savings, value: state.savings, color: '#00a896' },
    { name: t.expense, value: state.totalExpense, color: '#d90429' },
    { name: t.debts, value: state.totalDebts, color: '#05668d' },
  ];

  return (
    <div className="space-y-6">
      {/* CLOCK & DATE BLOCK - REFINED VISUALS */}
      <div className="glass p-8 rounded-[40px] shadow-sm flex flex-row justify-between items-center gap-4 border-white/60">
        <div className="flex flex-col">
          <p className="text-[42px] font-[900] text-[#028090] tracking-tighter leading-none">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
          </p>
          <span className="text-[11px] font-[800] text-[#00a896] uppercase tracking-[0.25em] mt-2.5 leading-none opacity-90">
            {lang === 'uz' ? 'JONLI VAQT' : lang === 'ru' ? 'ЖИВОЕ ВРЕМЯ' : 'LIVE TIME'}
          </span>
        </div>
        <div className="text-right flex flex-col items-end">
          <h2 className="text-[#3a8da8] text-[11px] font-[800] uppercase tracking-[0.18em] mb-2.5 leading-none">
            {lang === 'uz' ? 'BUGUNGI SANA' : lang === 'ru' ? 'СЕГОДНЯШНЯЯ ДАТА' : "TODAY'S DATE"}
          </h2>
          <p className="text-[26px] md:text-[28px] font-[800] text-[#1e293b] tracking-tight leading-none">
            {formatDate(currentTime)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#05668d] to-[#028090] p-8 rounded-[40px] shadow-xl text-white relative overflow-hidden group">
          <h3 className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">{t.balance}</h3>
          <p className="text-4xl font-black mb-6 tracking-tight">{formatCurrency(state.totalBalance)}</p>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-white/50 text-[9px] font-black uppercase mb-1">{t.income}</p>
              <p className="text-lg font-black">{formatCurrency(state.totalIncome)}</p>
            </div>
            <div>
              <p className="text-white/50 text-[9px] font-black uppercase mb-1">{t.expense}</p>
              <p className="text-lg font-black text-rose-200">-{formatCurrency(state.totalExpense)}</p>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-[40px] shadow-sm flex flex-col items-center justify-center relative border-white/50">
          <h3 className="text-[#05668d] text-[10px] font-black uppercase tracking-widest mb-2">{t.allocation} (%)</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => {
                    const percent = totalValue > 0 ? ((value / totalValue) * 100).toFixed(1) : 0;
                    return [`${formatCurrency(value)} (${percent}%)`, ''];
                  }}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2">
            {chartData.map(item => (
              <div key={item.name} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                <span className="text-[8px] font-black uppercase text-slate-400">
                  {totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(0) : 0}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
