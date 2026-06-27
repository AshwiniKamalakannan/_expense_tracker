import React, { useState, useEffect } from 'react';
import { CATEGORIES } from '../utils/categories';
import { X, DollarSign, Target, Settings2 } from 'lucide-react';

export const BudgetSettings = ({ budget, updateBudget, isOpen, onClose }) => {
  const [total, setTotal] = useState(budget.total);
  const [categories, setCategories] = useState({ ...budget.categories });

  // Sync state when budget changes or modal is opened
  useEffect(() => {
    if (isOpen) {
      setTotal(budget.total);
      setCategories({ ...budget.categories });
    }
  }, [isOpen, budget]);

  if (!isOpen) return null;

  const handleCategoryChange = (catId, value) => {
    const val = value === '' ? '' : Math.max(0, parseFloat(value) || 0);
    setCategories((prev) => ({
      ...prev,
      [catId]: val
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Ensure all numeric inputs are sanitized
    const sanitizedCategories = {};
    Object.keys(categories).forEach((key) => {
      sanitizedCategories[key] = categories[key] === '' ? 0 : Number(categories[key]);
    });

    updateBudget({
      total: total === '' ? 0 : Number(total),
      categories: sanitizedCategories
    });
    
    onClose();
  };

  // Get all expense categories to let users set budgets on them
  const expenseCategories = Object.values(CATEGORIES).filter((c) => c.type === 'expense');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div className="relative glass-card w-full max-w-lg rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200 z-10 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400">
              <Settings2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Budget Limits</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Configure your spending thresholds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Total Monthly Limit */}
          <div className="bg-indigo-50/30 dark:bg-indigo-950/10 p-4 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
            <label 
              htmlFor="totalBudgetInput"
              className="flex items-center gap-1.5 text-sm font-bold text-indigo-950 dark:text-indigo-300 mb-2"
            >
              <Target className="w-4 h-4 text-indigo-500" />
              Total Monthly Budget Limit
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 h-5 text-indigo-500" />
              </div>
              <input
                id="totalBudgetInput"
                type="number"
                value={total}
                onChange={(e) => setTotal(e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value) || 0))}
                className="block w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg font-bold"
                placeholder="2000"
                min="0"
                step="any"
                required
              />
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">
              This triggers warnings once your total cumulative expenses exceed 80% and 100% of this amount.
            </p>
          </div>

          {/* Category Limits Header */}
          <div>
            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">Category-Specific Caps</h4>
            
            {/* Grid of Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {expenseCategories.map((cat) => {
                return (
                  <div 
                    key={cat.id}
                    className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-950/20 flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: cat.chartColor }} />
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{cat.label}</span>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                        <span className="text-xs text-slate-400">$</span>
                      </div>
                      <input
                        type="number"
                        value={categories[cat.id] ?? ''}
                        onChange={(e) => handleCategoryChange(cat.id, e.target.value)}
                        className="block w-full pl-6 pr-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Unlimited"
                        min="0"
                        step="any"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Actions Footer inside scroll body to ensure accessible fields */}
          <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-6 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-sm font-semibold text-white hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-md hover:shadow-lg transition-all"
            >
              Save Budget Limits
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
