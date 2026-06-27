import { useState, useEffect, useMemo, useCallback } from 'react';

// Seeding standard mock data to show immediate richness in visual reports
const INITIAL_TRANSACTIONS = [
  {
    id: 'mock-1',
    title: 'Monthly Salary',
    amount: 4500,
    type: 'income',
    category: 'salary',
    date: new Date(new Date().setDate(new Date().getDate() - 18)).toISOString().split('T')[0],
    notes: 'Primary monthly corporate paycheck'
  },
  {
    id: 'mock-2',
    title: 'App Rent Payment',
    amount: 1200,
    type: 'expense',
    category: 'housing',
    date: new Date(new Date().setDate(new Date().getDate() - 17)).toISOString().split('T')[0],
    notes: 'Apartment monthly rent'
  },
  {
    id: 'mock-3',
    title: 'Organic Groceries',
    amount: 142.50,
    type: 'expense',
    category: 'food',
    date: new Date(new Date().setDate(new Date().getDate() - 14)).toISOString().split('T')[0],
    notes: 'Weekly whole food groceries'
  },
  {
    id: 'mock-4',
    title: 'Electricity & Gas Bills',
    amount: 85.20,
    type: 'expense',
    category: 'utilities',
    date: new Date(new Date().setDate(new Date().getDate() - 12)).toISOString().split('T')[0],
    notes: 'Power company invoice'
  },
  {
    id: 'mock-5',
    title: 'Freelance Frontend Design',
    amount: 750,
    type: 'income',
    category: 'freelance',
    date: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString().split('T')[0],
    notes: 'Landing page UI build'
  },
  {
    id: 'mock-6',
    title: 'Premium Soundbar',
    amount: 220,
    type: 'expense',
    category: 'shopping',
    date: new Date(new Date().setDate(new Date().getDate() - 8)).toISOString().split('T')[0],
    notes: 'Home audio upgrade'
  },
  {
    id: 'mock-7',
    title: 'Gas Refill',
    amount: 48,
    type: 'expense',
    category: 'transport',
    date: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split('T')[0],
    notes: 'Weekly car fuel'
  },
  {
    id: 'mock-8',
    title: 'Dinner at Restaurant',
    amount: 72.80,
    type: 'expense',
    category: 'food',
    date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0],
    notes: 'Weekend meal out'
  },
  {
    id: 'mock-9',
    title: 'Movie Night & Popcorn',
    amount: 32.50,
    type: 'expense',
    category: 'entertainment',
    date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString().split('T')[0],
    notes: 'Cinema tickets with friends'
  },
  {
    id: 'mock-10',
    title: 'Monthly Gym Subscription',
    amount: 55,
    type: 'expense',
    category: 'health',
    date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString().split('T')[0],
    notes: 'Fitness membership renewal'
  },
  // Older historical data to feed the 6-month trends chart beautifully
  {
    id: 'mock-11',
    title: 'Salary (Prev Month)',
    amount: 4500,
    type: 'income',
    category: 'salary',
    date: new Date(new Date().setMonth(new Date().getMonth() - 1, 5)).toISOString().split('T')[0],
    notes: 'Previous salary'
  },
  {
    id: 'mock-12',
    title: 'Rent (Prev Month)',
    amount: 1200,
    type: 'expense',
    category: 'housing',
    date: new Date(new Date().setMonth(new Date().getMonth() - 1, 1)).toISOString().split('T')[0]
  },
  {
    id: 'mock-13',
    title: 'Shopping (Prev Month)',
    amount: 310,
    type: 'expense',
    category: 'shopping',
    date: new Date(new Date().setMonth(new Date().getMonth() - 1, 10)).toISOString().split('T')[0]
  },
  {
    id: 'mock-14',
    title: 'Freelance (Prev Month)',
    amount: 500,
    type: 'income',
    category: 'freelance',
    date: new Date(new Date().setMonth(new Date().getMonth() - 1, 20)).toISOString().split('T')[0]
  },
  {
    id: 'mock-15',
    title: 'Salary (Two Months Ago)',
    amount: 4500,
    type: 'income',
    category: 'salary',
    date: new Date(new Date().setMonth(new Date().getMonth() - 2, 5)).toISOString().split('T')[0]
  },
  {
    id: 'mock-16',
    title: 'Rent (Two Months Ago)',
    amount: 1200,
    type: 'expense',
    category: 'housing',
    date: new Date(new Date().setMonth(new Date().getMonth() - 2, 1)).toISOString().split('T')[0]
  },
  {
    id: 'mock-17',
    title: 'Medical Checkup',
    amount: 150,
    type: 'expense',
    category: 'health',
    date: new Date(new Date().setMonth(new Date().getMonth() - 2, 12)).toISOString().split('T')[0]
  }
];

const INITIAL_BUDGET = {
  total: 2000,
  categories: {
    food: 400,
    housing: 1200,
    utilities: 150,
    transport: 150,
    shopping: 300,
    entertainment: 100,
    health: 100
  }
};

export const useExpenseTracker = () => {
  // Load initial states from LocalStorage or seed defaults
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('et_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('et_budget');
    return saved ? JSON.parse(saved) : INITIAL_BUDGET;
  });

  const [toasts, setToasts] = useState([]);
  const [deletedStack, setDeletedStack] = useState([]);

  // Filters state
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('all'); // all, week, month, year

  // Persist transactions to localStorage on update
  useEffect(() => {
    localStorage.setItem('et_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist budget to localStorage on update
  useEffect(() => {
    localStorage.setItem('et_budget', JSON.stringify(budget));
  }, [budget]);

  // Toast helpers
  const showToast = useCallback((message, type = 'info', duration = 4000, action = null) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, message, type, duration, action }]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Budget validation alerts
  const checkBudgetThresholds = useCallback((updatedTransactions = transactions, currentBudget = budget) => {
    // We check the current month's expenses
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyExpenses = updatedTransactions.filter((t) => {
      if (t.type !== 'expense') return false;
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
    });

    const totalSpentThisMonth = monthlyExpenses.reduce((sum, t) => sum + t.amount, 0);

    // Global budget check
    if (totalSpentThisMonth >= currentBudget.total) {
      showToast(`Warning: You have exceeded your monthly budget cap of $${currentBudget.total}!`, 'error');
    } else if (totalSpentThisMonth >= currentBudget.total * 0.8) {
      showToast(`Caution: You have utilized ${Math.round((totalSpentThisMonth / currentBudget.total) * 100)}% of your $${currentBudget.total} monthly budget.`, 'warning');
    }

    // Category-specific budget checks
    const categoryTotals = monthlyExpenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    Object.keys(currentBudget.categories).forEach((catId) => {
      const spent = categoryTotals[catId] || 0;
      const cap = currentBudget.categories[catId];
      if (cap && spent >= cap) {
        showToast(`Budget Alert: Exceeded monthly cap for category "${catId}" ($${spent}/$${cap})`, 'warning');
      }
    });
  }, [transactions, budget, showToast]);

  // Actions
  const addTransaction = useCallback((transaction) => {
    const newTx = {
      ...transaction,
      id: Date.now().toString()
    };
    setTransactions((prev) => [newTx, ...prev]);
    showToast(`Transaction "${newTx.title}" added successfully`, 'success');
    
    // Check budgets on next tick or directly with updated list
    setTimeout(() => {
      checkBudgetThresholds([newTx, ...transactions], budget);
    }, 100);
  }, [transactions, budget, showToast, checkBudgetThresholds]);

  const editTransaction = useCallback((updatedTx) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
    showToast(`Transaction "${updatedTx.title}" updated`, 'success');
  }, [showToast]);

  const undoDelete = useCallback(() => {
    if (deletedStack.length === 0) return;
    const [restoredTx, ...remainingStack] = deletedStack;
    setTransactions((prev) => [restoredTx, ...prev]);
    setDeletedStack(remainingStack);
    showToast(`Restored "${restoredTx.title}"`, 'success');
  }, [deletedStack, showToast]);

  const deleteTransaction = useCallback((id) => {
    const txToDelete = transactions.find((t) => t.id === id);
    if (!txToDelete) return;

    setTransactions((prev) => prev.filter((t) => t.id !== id));
    setDeletedStack((prev) => [txToDelete, ...prev]);

    showToast(`Deleted "${txToDelete.title}"`, 'info', 6000, {
      label: 'Undo',
      onClick: undoDelete
    });
  }, [transactions, undoDelete, showToast]);

  const updateBudget = useCallback((newBudget) => {
    setBudget(newBudget);
    showToast('Monthly budgets successfully updated', 'success');
    // Check against new limits
    setTimeout(() => {
      checkBudgetThresholds(transactions, newBudget);
    }, 100);
  }, [transactions, showToast, checkBudgetThresholds]);

  const clearAllData = useCallback(() => {
    setTransactions([]);
    showToast('All transaction records cleared', 'warning');
  }, [showToast]);

  // Data Export utilities
  const exportToJSON = useCallback(() => {
    const dataStr = JSON.stringify({ transactions, budget }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `expense_tracker_export_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    showToast('Data exported to JSON file', 'success');
  }, [transactions, budget, showToast]);

  const exportToCSV = useCallback(() => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Date,Title,Type,Category,Amount,Notes\n';
    
    transactions.forEach((t) => {
      const row = [
        t.date,
        `"${t.title.replace(/"/g, '""')}"`,
        t.type,
        t.category,
        t.amount,
        `"${(t.notes || '').replace(/"/g, '""')}"`
      ].join(',');
      csvContent += row + '\n';
    });

    const exportFileDefaultName = `expense_tracker_export_${new Date().toISOString().split('T')[0]}.csv`;
    const encodedUri = encodeURI(csvContent);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', encodedUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    showToast('Data exported to CSV file', 'success');
  }, [transactions, showToast]);

  // Data Import validation & processing
  const importFromJSON = useCallback((jsonData) => {
    try {
      const parsed = JSON.parse(jsonData);
      // Validation check
      if (!parsed || (typeof parsed !== 'object')) {
        throw new Error('Invalid JSON format');
      }

      let importedTransactions = [];
      let importedBudget = budget;

      // Handle simple array export or object container export
      if (Array.isArray(parsed)) {
        importedTransactions = parsed;
      } else if (parsed.transactions && Array.isArray(parsed.transactions)) {
        importedTransactions = parsed.transactions;
        if (parsed.budget && typeof parsed.budget === 'object') {
          importedBudget = { ...budget, ...parsed.budget };
        }
      } else {
        throw new Error('JSON structure must contain a transactions list');
      }

      // Check fields for each transaction
      const sanitized = importedTransactions.map((t, idx) => {
        if (!t.title || !t.amount || !t.type || !t.category || !t.date) {
          throw new Error(`Transaction at row ${idx + 1} is missing mandatory attributes`);
        }
        return {
          id: t.id || `imported-${Date.now()}-${idx}`,
          title: String(t.title),
          amount: parseFloat(t.amount),
          type: t.type === 'income' ? 'income' : 'expense',
          category: String(t.category),
          date: String(t.date),
          notes: String(t.notes || '')
        };
      });

      setTransactions((prev) => [...sanitized, ...prev]);
      setBudget(importedBudget);
      showToast(`Successfully imported ${sanitized.length} transaction entries`, 'success');
      return true;
    } catch (error) {
      showToast(`Import Failed: ${error.message}`, 'error');
      return false;
    }
  }, [budget, showToast]);

  // Calculations & Filtering
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      // Type filter
      if (filterType !== 'all' && t.type !== filterType) return false;
      
      // Category filter
      if (filterCategory !== 'all' && t.category !== filterCategory) return false;
      
      // Search search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = t.title.toLowerCase().includes(query);
        const matchesNotes = t.notes && t.notes.toLowerCase().includes(query);
        const matchesCat = t.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesNotes && !matchesCat) return false;
      }

      // Date Range Filter
      if (dateRange !== 'all') {
        const txDate = new Date(t.date);
        const now = new Date();
        if (dateRange === 'week') {
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(now.getDate() - 7);
          if (txDate < oneWeekAgo) return false;
        } else if (dateRange === 'month') {
          const oneMonthAgo = new Date();
          oneMonthAgo.setMonth(now.getMonth() - 1);
          if (txDate < oneMonthAgo) return false;
        } else if (dateRange === 'year') {
          const oneYearAgo = new Date();
          oneYearAgo.setFullYear(now.getFullYear() - 1);
          if (txDate < oneYearAgo) return false;
        }
      }

      return true;
    });
  }, [transactions, filterType, filterCategory, searchQuery, dateRange]);

  // Summary Metrics
  const summary = useMemo(() => {
    // Current Month Metrics
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    let totalIncome = 0;
    let totalExpense = 0;
    let monthIncome = 0;
    let monthExpense = 0;

    transactions.forEach((t) => {
      const amt = parseFloat(t.amount) || 0;
      const tDate = new Date(t.date);
      const isCurrentMonth = tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;

      if (t.type === 'income') {
        totalIncome += amt;
        if (isCurrentMonth) monthIncome += amt;
      } else {
        totalExpense += amt;
        if (isCurrentMonth) monthExpense += amt;
      }
    });

    const balance = totalIncome - totalExpense;
    const monthBalance = monthIncome - monthExpense;

    // Savings rate calculations: (Income - Expenses) / Income * 100
    const savingsRate = monthIncome > 0 ? ((monthIncome - monthExpense) / monthIncome) * 100 : 0;

    return {
      balance,
      totalIncome,
      totalExpense,
      monthIncome,
      monthExpense,
      monthBalance,
      savingsRate: Math.max(0, Math.min(100, savingsRate)) // clamp to 0-100%
    };
  }, [transactions]);

  return {
    transactions,
    filteredTransactions,
    budget,
    toasts,
    deletedStack,
    filterType,
    filterCategory,
    searchQuery,
    dateRange,
    summary,
    
    // Setters for filters
    setFilterType,
    setFilterCategory,
    setSearchQuery,
    setDateRange,
    
    // Actions
    addTransaction,
    editTransaction,
    deleteTransaction,
    updateBudget,
    clearAllData,
    removeToast,
    undoDelete,
    
    // Exporters
    exportToJSON,
    exportToCSV,
    importFromJSON
  };
};
