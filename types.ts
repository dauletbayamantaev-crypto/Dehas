
export enum TabType {
  ASOSIY = 'Asosiy',
  DAROMAD_HARAJAT = 'Moliya',
  JAMG_ARMA = 'Jamg\'arma',
  REJALAR = 'Rejalar',
  MONITORING = 'Monitoring',
  PROFIL = 'Profil'
}

export type TransactionType = 'daromad' | 'xarajat' | 'qarz' | 'jamgarma';
export type DebtDirection = 'got' | 'gave';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  note: string;
  date: string;
  dueDate?: string;
  debtDirection?: DebtDirection;
}

export interface SavingGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
}

export interface Plan {
  id: string;
  text: string;
  completed: boolean;
  type: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startTime?: string; // HH:mm formatida
  endTime?: string;   // HH:mm formatida
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
}

export interface Notification {
  id: string;
  text: string;
  type: 'urgent' | 'info' | 'success';
}

export type Language = 'uz' | 'en' | 'ru';

export interface UserProfile {
  name: string;
  avatar: string;
  joinDate: string;
}

export interface FinancialState {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  totalDebts: number;
  savings: number;
  transactions: Transaction[];
  notifications: Notification[];
  categories: Category[];
  savingGoals: SavingGoal[];
  plans: Plan[];
}

export const translations = {
  uz: {
    title: 'DEHA',
    slogan: 'Rejali hayot sari',
    today: 'Bugungi sana',
    balance: 'Umumiy Balans',
    income: 'Oylik Daromad',
    expense: 'Xarajatlar',
    allocation: 'Mablag\'lar Taqsimoti',
    savings: 'Jamg\'arma',
    debts: 'Qarzlar',
    debtWarning: 'Qarz to\'lash vaqti',
    debtCollect: 'Qarzni qaytarib olish',
    soon: 'Tez orada ma\'lumotlar paydo bo\'ladi',
    tabs: ['Asosiy', 'Moliya', 'Jamg\'arma', 'Rejalar', 'Monitoring', 'Profil'],
    plans: {
      title: 'Mening Rejalarim',
      add: 'Qo\'shish',
      placeholder: 'Nima reja qildingiz?',
      daily: 'Kunlik',
      weekly: 'Haftalik',
      monthly: 'Oylik',
      yearly: 'Yillik',
      progress: 'Bajarilish darajasi',
      noPlans: 'Hozircha rejalar yo\'q',
      startTime: 'Boshlash',
      endTime: 'Tugash',
      duration: 'Davomiyligi'
    },
    savings_page: {
      title: 'Mening Maqsadlarim',
      addGoal: 'Yangi maqsad',
      goalTitle: 'Maqsad nomi',
      targetAmount: 'Kerakli summa',
      currentAmount: 'Hozirgi summa',
      deadline: 'Muddat',
      contribute: 'Pul qo\'shish',
      goalPlaceholder: 'Masalan: Yangi telefon',
      stats: 'Umumiy jamg\'arma',
      completed: 'Maqsadga erishildi!',
      transferFromBalance: 'Balansdan o\'tkazish'
    },
    monitoring: {
      title: 'Moliyaviy Monitoring',
      day: 'Kun',
      week: 'Hafta',
      month: 'Oy',
      year: 'Yil',
      summary: 'Umumiy Hisobot',
      topCategories: 'Eng ko\'p xarajatlar',
      noData: 'Bu vaqt oralig\'ida ma\'lumotlar yo\'q'
    },
    finance: {
      add: 'Qo\'shish',
      addCategory: 'Kategoriya qo\'shish',
      amount: 'Miqdor',
      category: 'Kategoriya tanlang',
      categoryPlaceholder: 'Yangi kategoriya nomi',
      note: 'Izoh',
      dueDate: 'Qaytarish muddati',
      history: 'Amallar tarixi',
      noTransactions: 'Hozircha amallar yo\'q',
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      debtGot: 'Qarz oldim (+)',
      debtGave: 'Qarz berdim (-)',
      debtType: 'Qarz turi'
    },
    profile: {
      settings: 'Profil sozlamalari',
      nameLabel: 'Sizning ismingiz',
      stats: 'Umumiy statistika',
      edit: 'Tahrirlash',
      save: 'Saqlash',
      logout: 'Chiqish'
    }
  },
  en: {
    title: 'DEHA',
    slogan: 'Towards a planned life',
    today: 'Today\'s Date',
    balance: 'Total Balance',
    income: 'Monthly Income',
    expense: 'Expenses',
    allocation: 'Funds Allocation',
    savings: 'Savings',
    debts: 'Debts',
    debtWarning: 'Debt payment due',
    debtCollect: 'Collect debt',
    soon: 'Data will appear soon',
    tabs: ['Home', 'Finance', 'Savings', 'Plans', 'Monitoring', 'Profile'],
    plans: {
      title: 'My Plans',
      add: 'Add',
      placeholder: 'What is your plan?',
      daily: 'Daily',
      weekly: 'Weekly',
      monthly: 'Monthly',
      yearly: 'Yearly',
      progress: 'Completion progress',
      noPlans: 'No plans yet',
      startTime: 'Start',
      endTime: 'End',
      duration: 'Duration'
    },
    savings_page: {
      title: 'My Goals',
      addGoal: 'New Goal',
      goalTitle: 'Goal Title',
      targetAmount: 'Target Amount',
      currentAmount: 'Current Amount',
      deadline: 'Deadline',
      contribute: 'Add Funds',
      goalPlaceholder: 'E.g., New Phone',
      stats: 'Total Savings',
      completed: 'Goal Achieved!',
      transferFromBalance: 'Transfer from Balance'
    },
    monitoring: {
      title: 'Financial Monitoring',
      day: 'Day',
      week: 'Week',
      month: 'Month',
      year: 'Year',
      summary: 'Summary Report',
      topCategories: 'Top Expenses',
      noData: 'No data for this period'
    },
    finance: {
      add: 'Add',
      addCategory: 'Add Category',
      amount: 'Amount',
      category: 'Select Category',
      categoryPlaceholder: 'New category name',
      note: 'Note',
      dueDate: 'Due Date',
      history: 'Transaction History',
      noTransactions: 'No transactions yet',
      save: 'Save',
      cancel: 'Cancel',
      debtGot: 'Borrowed (+)',
      debtGave: 'Lent (-)',
      debtType: 'Debt Type'
    },
    profile: {
      settings: 'Profile Settings',
      nameLabel: 'Your Name',
      stats: 'Overall Statistics',
      edit: 'Edit',
      save: 'Save',
      logout: 'Logout'
    }
  },
  ru: {
    title: 'DEHA',
    slogan: 'К планируемой жизни',
    today: 'Сегодняшняя дата',
    balance: 'Общий Баланс',
    income: 'Месячный Доход',
    expense: 'Расходы',
    allocation: 'Распределение средств',
    savings: 'Сбережения',
    debts: 'Долги',
    debtWarning: 'Срок выплаты долга',
    debtCollect: 'Забрать долг',
    soon: 'Данные появятся скоро',
    tabs: ['Главная', 'Финансы', 'Сбережения', 'Планы', 'Мониторинг', 'Профиль'],
    plans: {
      title: 'Мои Планы',
      add: 'Добавить',
      placeholder: 'Что вы планируете?',
      daily: 'Ежедневно',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      yearly: 'Ежегодно',
      progress: 'Прогресс выполнения',
      noPlans: 'Планов пока нет',
      startTime: 'Начало',
      endTime: 'Конец',
      duration: 'Длительность'
    },
    savings_page: {
      title: 'Мои цели',
      addGoal: 'Новая цель',
      goalTitle: 'Название цели',
      targetAmount: 'Целевая сумма',
      currentAmount: 'Текущая сумма',
      deadline: 'Срок',
      contribute: 'Пополнить',
      goalPlaceholder: 'Напр: Новый телефон',
      stats: 'Общие накопления',
      completed: 'Цель достигнута!',
      transferFromBalance: 'Перевод с баланса'
    },
    monitoring: {
      title: 'Финансовый мониторинг',
      day: 'День',
      week: 'Неделя',
      month: 'Месяц',
      year: 'Год',
      summary: 'Общий отчет',
      topCategories: 'Топ расходов',
      noData: 'Нет данных за этот период'
    },
    finance: {
      add: 'Добавить',
      addCategory: 'Добавить категорию',
      amount: 'Сумма',
      category: 'Выберите категорию',
      categoryPlaceholder: 'Название категории',
      note: 'Заметка',
      dueDate: 'Срок возврата',
      history: 'История операций',
      noTransactions: 'Операций пока нет',
      save: 'Сохранить',
      cancel: 'Отмена',
      debtGot: 'Взял в долг (+)',
      debtGave: 'Дал в долг (-)',
      debtType: 'Тип долга'
    },
    profile: {
      settings: 'Настройки профиля',
      nameLabel: 'Ваше имя',
      stats: 'Общая статистика',
      edit: 'Изменить',
      save: 'Сохранить',
      logout: 'Выйти'
    }
  }
};
