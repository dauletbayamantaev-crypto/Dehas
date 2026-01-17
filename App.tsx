
import React, { useState, useEffect } from 'react';
import { TabType, FinancialState, Language, translations, UserProfile, Transaction, Category, SavingGoal, Plan } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import Finance from './components/Finance';
import Monitoring from './components/Monitoring';
import Savings from './components/Savings';
import Plans from './components/Plans';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.ASOSIY);
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('deha_lang');
    return (saved as Language) || 'uz';
  });
  
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('deha_user');
    return saved ? JSON.parse(saved) : {
      name: 'Foydalanuvchi',
      avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIrtOkWFtJaX89w1QlLUOwUaV_2rnvPoHBsOlxcNcCx_9qjLUw=s432-c-no',
      joinDate: new Date().toISOString()
    };
  });
  
  const [financeState, setFinanceState] = useState<FinancialState>(() => {
    const saved = localStorage.getItem('deha_finance_state');
    return saved ? JSON.parse(saved) : {
      totalBalance: 0,
      totalIncome: 0,
      totalExpense: 0,
      totalDebts: 0,
      savings: 0,
      transactions: [],
      categories: [
        { id: 'c1', name: 'Oylik', type: 'daromad' },
        { id: 'c2', name: 'Mukofot', type: 'daromad' },
        { id: 'c3', name: 'Tushlik', type: 'xarajat' },
        { id: 'c4', name: 'Yo\'l kira', type: 'xarajat' },
      ],
      savingGoals: [],
      plans: [],
      notifications: []
    };
  });

  // Ma'lumotlarni avtomatik saqlash
  useEffect(() => {
    localStorage.setItem('deha_finance_state', JSON.stringify(financeState));
  }, [financeState]);

  useEffect(() => {
    localStorage.setItem('deha_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('deha_lang', lang);
  }, [lang]);

  const APP_LOGO_URL = "https://lh3.googleusercontent.com/a/ACg8ocIrtOkWFtJaX89w1QlLUOwUaV_2rnvPoHBsOlxcNcCx_9qjLUw=s432-c-no";

  const handleUpdatePlans = (newPlans: Plan[]) => {
    setFinanceState(prev => ({ ...prev, plans: newPlans }));
  };

  const handleAddTransaction = (newTr: Omit<Transaction, 'id' | 'date'>) => {
    const transaction: Transaction = {
      ...newTr,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    setFinanceState(prev => {
      let balance = prev.totalBalance;
      let income = prev.totalIncome;
      let expense = prev.totalExpense;
      let debts = prev.totalDebts;

      if (transaction.type === 'daromad') { 
        balance += transaction.amount; 
        income += transaction.amount; 
      } else if (transaction.type === 'xarajat') { 
        balance -= transaction.amount; 
        expense += transaction.amount; 
      } else if (transaction.type === 'qarz') {
        if (transaction.debtDirection === 'got') { 
          balance += transaction.amount; 
          debts += transaction.amount; 
        } else { 
          balance -= transaction.amount; 
          // Qarz berilganda balansdan ayiriladi, lekin bu xarajat emas, qaytib keladigan pul
        }
      }
      return { ...prev, transactions: [...prev.transactions, transaction], totalBalance: balance, totalIncome: income, totalExpense: expense, totalDebts: debts };
    });
  };

  const handleAddSavingGoal = (goal: Omit<SavingGoal, 'id' | 'currentAmount'>) => {
    setFinanceState(prev => ({ 
      ...prev, 
      savingGoals: [...prev.savingGoals, { ...goal, id: Math.random().toString(36).substr(2, 9), currentAmount: 0 }] 
    }));
  };

  const handleContributeToGoal = (goalId: string, amount: number) => {
    setFinanceState(prev => {
      if (prev.totalBalance < amount) {
        alert(lang === 'uz' ? "Mablag' yetarli emas!" : "Insufficient funds!");
        return prev;
      }
      const updatedGoals = prev.savingGoals.map(g => g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g);
      return { 
        ...prev, 
        totalBalance: prev.totalBalance - amount, 
        savings: prev.savings + amount, 
        savingGoals: updatedGoals 
      };
    });
  };

  const handleAddCategory = (cat: Omit<Category, 'id'>) => {
    setFinanceState(prev => ({ ...prev, categories: [...prev.categories, { ...cat, id: Math.random().toString(36).substr(2, 9) }] }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case TabType.ASOSIY: return <Dashboard state={financeState} lang={lang} />;
      case TabType.DAROMAD_HARAJAT: return <Finance state={financeState} lang={lang} onAddTransaction={handleAddTransaction} onAddCategory={handleAddCategory} />;
      case TabType.JAMG_ARMA: return <Savings state={financeState} lang={lang} onAddGoal={handleAddSavingGoal} onContribute={handleContributeToGoal} />;
      case TabType.REJALAR: return <Plans state={financeState} lang={lang} onUpdatePlans={handleUpdatePlans} />;
      case TabType.MONITORING: return <Monitoring state={financeState} lang={lang} />;
      case TabType.PROFIL: return <Profile user={user} state={financeState} lang={lang} onUpdateUser={setUser} />;
      default: return <Dashboard state={financeState} lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-32 md:pb-0 bg-transparent text-slate-800">
      <header className="glass px-6 py-4 flex justify-between items-center sticky top-4 z-40 mx-4 mt-4 rounded-3xl shadow-xl border border-white/80">
        <div className="cursor-pointer group flex items-center gap-3" onClick={() => setActiveTab(TabType.ASOSIY)}>
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#05668d] to-[#028090] p-1 shadow-lg group-hover:rotate-6 transition-all duration-300">
              <div className="w-full h-full rounded-xl bg-white/10 backdrop-blur-sm overflow-hidden flex items-center justify-center">
                <img src={APP_LOGO_URL} alt="Logo" className="w-full h-full object-cover filter brightness-110 contrast-125 scale-105" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#00a896] rounded-full border-2 border-white shadow-sm"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-black text-[#05668d] leading-none tracking-tighter">DEHA</h1>
            <span className="text-[8px] font-black text-[#00a896] uppercase tracking-[0.3em] leading-none mt-1">Life Manager</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex bg-white/50 rounded-2xl p-1 border border-white/50">
            {(['uz', 'en', 'ru'] as Language[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`px-3 py-1 rounded-xl text-[10px] font-black transition-all ${lang === l ? 'bg-[#05668d] text-white shadow-lg' : 'text-[#028090] hover:bg-white/50'}`}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button onClick={() => setActiveTab(TabType.PROFIL)} className={`w-11 h-11 rounded-2xl border-2 transition-all overflow-hidden ${activeTab === TabType.PROFIL ? 'border-[#05668d] scale-110' : 'border-white'}`}>
            <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
          </button>
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">{renderContent()}</main>
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />
    </div>
  );
};

export default App;
