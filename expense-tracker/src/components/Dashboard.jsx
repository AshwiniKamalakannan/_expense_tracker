import React, { useMemo } from 'react';
import { DonutChart, TrendsChart } from './Charts';
import { getCategoryById } from '../utils/categories';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PiggyBank, 
  Target, 
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const Dashboard = ({
  transactions,
  filteredTransactions,
  budget,
  summary,
  filterCategory,
  setFilterCategory,
  onOpenBudgetSettings
}) => {
  const {
    balance,
    totalIncome,
    totalExpense,
    monthIncome,
    monthExpense,
    monthBalance,
    savingsRate
  } = summary;

  // Calculate current month's expenses grouped by category for budget analysis
  const currentMonthCategoryExpenses = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const result = {};

    transactions.forEach((t) => {
      if (t.type !== 'expense') return;
      const tDate = new Date(t.date);
      if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
        result[t.category] = (result[t.category] || 0) + parseFloat(t.amount);
      }
    });

    return result;
  }, [transactions]);

  // Compute budget utilization stats
  const budgetUtilization = budget.total > 0 ? (monthExpense / budget.total) * 100 : 0;
  
  const budgetStatus = useMemo(() => {
    if (budgetUtilization >= 100) {
      return {
        color: 'text-rose-600 dark:text-rose-400',
        bgClass: 'bg-rose-500',
        bgContainer: 'bg-rose-50 dark:bg-rose-950/20',
        borderClass: 'border-rose-200 dark:border-rose-900/50',
        label: 'Budget Overdraft',
        icon: <AlertCircle className="w-5 h-5 text-rose-500" />,
        tip: 'Caution: Monthly spending exceeds your budget cap. Pause non-essential purchases.'
      };
    }
    if (budgetUtilization >= 80) {
      return {
        color: 'text-amber-600 dark:text-amber-400',
        bgClass: 'bg-amber-500',
        bgContainer: 'bg-amber-50 dark:bg-amber-950/20',
        borderClass: 'border-amber-200 dark:border-amber-900/50',
        label: 'Approaching Limit',
        icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
        tip: 'Attention: You have utilized over 80% of your budget. Review category spending.'
      };
    }
    return {
      color: 'text-emerald-600 dark:text-emerald-400',
      bgClass: 'bg-emerald-500',
      bgContainer: 'bg-emerald-50 dark:bg-emerald-950/20',
      borderClass: 'border-emerald-200 dark:border-emerald-900/50',
      label: 'Budget Healthy',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
      tip: 'Great job! Your current month spending is safely within your established budget cap.'
    };
  }, [budgetUtilization]);

  // Savings rate message helper
  const savingsMessage = useMemo(() => {
    if (savingsRate >= 40) return 'Exceptional! A strong saving rate boosts your financial freedom.';
    if (savingsRate >= 20) return 'Good saving habit! You are tracking well against standard targets.';
    if (savingsRate > 0) return 'Saved some cash! Focus on trimming minor expenses to hit 20%.';
    return 'Zero savings. Review budget caps to redirect flows toward savings.';
  }, [savingsRate]);

  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* 4 Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Net Balance Card */}
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent border-indigo-500/10 shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Net Portfolio Balance</span>
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className={`text-2xl font-extrabold tracking-tight mt-2 ${balance >= 0 ? 'text-slate-800 dark:text-slate-100' : 'text-rose-600 dark:text-rose-400'}`}>
              {balance >= 0 ? '' : '-'}${Math.abs(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-1">Lifetime aggregate metrics</p>
          </div>
        </div>

        {/* Monthly Income Card */}
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent border-emerald-500/10 shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Income This Month</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 mt-2">
              ${monthIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-emerald-650 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Earnings logged</span>
            </div>
          </div>
        </div>

        {/* Monthly Expense Card */}
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden bg-gradient-to-br from-pink-500/10 via-transparent to-transparent border-pink-500/10 shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Expenses This Month</span>
            <div className="p-2 bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 rounded-xl">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 mt-2">
              ${monthExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-pink-650 dark:text-pink-400">
              <span>{Math.round(budgetUtilization)}% of budget utilized</span>
            </div>
          </div>
        </div>

        {/* Savings Rate Card */}
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden bg-gradient-to-br from-purple-500/10 via-transparent to-transparent border-purple-500/10 shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Savings Rate</span>
            <div className="p-2 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 rounded-xl">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 mt-2">
              {Math.round(savingsRate)}%
            </h2>
            <div className="w-full bg-slate-100 dark:bg-slate-850 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div 
                className="bg-purple-500 h-full transition-all duration-500" 
                style={{ width: `${savingsRate}%` }} 
              />
            </div>
          </div>
        </div>

      </div>

      {/* Main Budget Progress and Visualizations Segment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Donut breakdown & Monthly trends charts */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Trends Dual Chart */}
          <div className="glass-card p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Income vs. Expenses Trend</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Comparative monthly overview</p>
              </div>
              <Calendar className="w-4 h-4 text-slate-400" />
            </div>
            <TrendsChart transactions={transactions} />
          </div>

          {/* Expense Category Donut */}
          <div className="glass-card p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Expense Category Breakdown</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Hover slices to see details. Click to filter transactions list.</p>
            </div>
            <DonutChart 
              transactions={transactions} 
              activeCategory={filterCategory} 
              onCategorySelect={setFilterCategory} 
            />
          </div>
        </div>

        {/* Right 1 Column: Budget limits and thresholds */}
        <div className="glass-card p-6 rounded-2xl shadow-sm flex flex-col gap-5 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4.5 h-4.5 text-indigo-500" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Monthly Budget Status</h3>
            </div>
            <button
              onClick={onOpenBudgetSettings}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-bold transition-all"
            >
              Adjust Limit
            </button>
          </div>

          {/* Budget Status Meter */}
          <div className={`p-4 rounded-xl border ${budgetStatus.borderClass} ${budgetStatus.bgContainer} flex flex-col gap-3`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {budgetStatus.icon}
                <span className={`text-xs font-bold ${budgetStatus.color}`}>{budgetStatus.label}</span>
              </div>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-350">
                ${monthExpense.toFixed(0)} / ${budget.total}
              </span>
            </div>

            {/* Global Budget Meter */}
            <div className="w-full bg-slate-200/60 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full ${budgetStatus.bgClass} transition-all duration-500`}
                style={{ width: `${Math.min(100, budgetUtilization)}%` }}
              />
            </div>

            <p className="text-[11px] font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {budgetStatus.tip}
            </p>
          </div>

          {/* Category Budgets List */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Category Budgets
            </h4>
            
            <div className="flex flex-col gap-3.5 max-h-72 overflow-y-auto pr-1">
              {Object.keys(budget.categories).map((catId) => {
                const limit = budget.categories[catId];
                if (!limit) return null; // skip category if no cap set

                const cat = getCategoryById(catId);
                const spent = currentMonthCategoryExpenses[catId] || 0;
                const percent = Math.min(100, (spent / limit) * 100);

                let barColor = 'bg-indigo-500';
                if (percent >= 100) {
                  barColor = 'bg-rose-500';
                } else if (percent >= 80) {
                  barColor = 'bg-amber-500';
                }

                return (
                  <div key={catId} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <button
                        onClick={() => setFilterCategory(catId === filterCategory ? 'all' : catId)}
                        className={`hover:underline flex items-center gap-1.5 truncate text-left focus:outline-none ${
                          filterCategory === catId ? 'font-bold text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.chartColor }} />
                        <span className="truncate">{cat.label}</span>
                      </button>
                      <span className="text-slate-500 dark:text-slate-450 flex-shrink-0">
                        ${spent.toFixed(0)} / <span className="font-semibold text-slate-650 dark:text-slate-400">${limit}</span>
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 dark:bg-slate-850 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${barColor} transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              
              {/* Show hint if no categories are configured */}
              {Object.values(budget.categories).filter(Boolean).length === 0 && (
                <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-4 border border-dashed rounded-lg">
                  No individual category limits configured. Set caps using "Adjust Limit".
                </p>
              )}
            </div>
          </div>

          {/* Monthly Savings Message */}
          <div className="border-t border-slate-100 dark:border-slate-850 pt-4 mt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <PiggyBank className="w-4 h-4 text-purple-500" />
              <span>Savings Review:</span>
            </div>
            <p className="text-[11px] text-slate-450 dark:text-slate-500 leading-relaxed mt-1">
              {savingsMessage}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
