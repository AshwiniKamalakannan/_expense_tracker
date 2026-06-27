export const CATEGORIES = {
  // Expense Categories
  food: {
    id: 'food',
    label: 'Food & Dining',
    icon: 'Utensils',
    type: 'expense',
    color: 'emerald',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/30',
    borderClass: 'border-emerald-200 dark:border-emerald-900/50',
    chartColor: '#10b981'
  },
  housing: {
    id: 'housing',
    label: 'Housing & Rent',
    icon: 'Home',
    type: 'expense',
    color: 'blue',
    textClass: 'text-blue-600 dark:text-blue-400',
    bgClass: 'bg-blue-50 dark:bg-blue-950/30',
    borderClass: 'border-blue-200 dark:border-blue-900/50',
    chartColor: '#3b82f6'
  },
  utilities: {
    id: 'utilities',
    label: 'Utilities & Bills',
    icon: 'Zap',
    type: 'expense',
    color: 'amber',
    textClass: 'text-amber-600 dark:text-amber-400',
    bgClass: 'bg-amber-50 dark:bg-amber-950/30',
    borderClass: 'border-amber-200 dark:border-amber-900/50',
    chartColor: '#f59e0b'
  },
  transport: {
    id: 'transport',
    label: 'Transportation',
    icon: 'Car',
    type: 'expense',
    color: 'indigo',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    bgClass: 'bg-indigo-50 dark:bg-indigo-950/30',
    borderClass: 'border-indigo-200 dark:border-indigo-900/50',
    chartColor: '#6366f1'
  },
  entertainment: {
    id: 'entertainment',
    label: 'Entertainment',
    icon: 'Film',
    type: 'expense',
    color: 'pink',
    textClass: 'text-pink-600 dark:text-pink-400',
    bgClass: 'bg-pink-50 dark:bg-pink-950/30',
    borderClass: 'border-pink-200 dark:border-pink-900/50',
    chartColor: '#ec4899'
  },
  health: {
    id: 'health',
    label: 'Health & Wellness',
    icon: 'HeartPulse',
    type: 'expense',
    color: 'red',
    textClass: 'text-red-600 dark:text-red-400',
    bgClass: 'bg-red-50 dark:bg-red-950/30',
    borderClass: 'border-red-200 dark:border-red-900/50',
    chartColor: '#ef4444'
  },
  shopping: {
    id: 'shopping',
    label: 'Shopping',
    icon: 'ShoppingBag',
    type: 'expense',
    color: 'purple',
    textClass: 'text-purple-600 dark:text-purple-400',
    bgClass: 'bg-purple-50 dark:bg-purple-950/30',
    borderClass: 'border-purple-200 dark:border-purple-900/50',
    chartColor: '#a855f7'
  },
  
  // Income Categories
  salary: {
    id: 'salary',
    label: 'Salary',
    icon: 'Briefcase',
    type: 'income',
    color: 'teal',
    textClass: 'text-teal-600 dark:text-teal-400',
    bgClass: 'bg-teal-50 dark:bg-teal-950/30',
    borderClass: 'border-teal-200 dark:border-teal-900/50',
    chartColor: '#0d9488'
  },
  investments: {
    id: 'investments',
    label: 'Investments',
    icon: 'TrendingUp',
    type: 'income',
    color: 'cyan',
    textClass: 'text-cyan-600 dark:text-cyan-400',
    bgClass: 'bg-cyan-50 dark:bg-cyan-950/30',
    borderClass: 'border-cyan-200 dark:border-cyan-900/50',
    chartColor: '#0891b2'
  },
  freelance: {
    id: 'freelance',
    label: 'Freelance & Side Hustles',
    icon: 'Laptop',
    type: 'income',
    color: 'violet',
    textClass: 'text-violet-600 dark:text-violet-400',
    bgClass: 'bg-violet-50 dark:bg-violet-950/30',
    borderClass: 'border-violet-200 dark:border-violet-900/50',
    chartColor: '#7c3aed'
  },
  
  // Generic / Others
  others: {
    id: 'others',
    label: 'Others',
    icon: 'Coins',
    type: 'expense', // default type, but can be used for both
    color: 'slate',
    textClass: 'text-slate-600 dark:text-slate-400',
    bgClass: 'bg-slate-50 dark:bg-slate-900/50',
    borderClass: 'border-slate-200 dark:border-slate-800',
    chartColor: '#64748b'
  }
};

export const getCategoryById = (id) => {
  return CATEGORIES[id] || CATEGORIES.others;
};
