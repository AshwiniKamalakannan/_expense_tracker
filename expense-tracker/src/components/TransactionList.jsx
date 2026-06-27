import React, { useState, useMemo } from 'react';
import { getCategoryById } from '../utils/categories';
import * as Icons from 'lucide-react';
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Trash2, 
  Edit3, 
  FilterX,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

export const TransactionList = ({
  transactions,
  filteredTransactions,
  filterType,
  setFilterType,
  filterCategory,
  setFilterCategory,
  searchQuery,
  setSearchQuery,
  dateRange,
  setDateRange,
  onEditClick,
  onDeleteClick
}) => {
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, amount-desc, amount-asc
  const [visibleCount, setVisibleCount] = useState(8);

  // Dynamic Lucide icon helper
  const renderCategoryIcon = (iconName, colorClass) => {
    const IconComp = Icons[iconName] || Icons.Coins;
    return (
      <div className={`p-2 rounded-xl border flex-shrink-0 ${colorClass}`}>
        <IconComp className="w-4 h-4" />
      </div>
    );
  };

  // Sort logic
  const sortedTransactions = useMemo(() => {
    const items = [...filteredTransactions];
    return items.sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      }
      if (sortBy === 'amount-desc') {
        return b.amount - a.amount;
      }
      if (sortBy === 'amount-asc') {
        return a.amount - b.amount;
      }
      return 0;
    });
  }, [filteredTransactions, sortBy]);

  // Paginated/limited transactions
  const paginatedTransactions = useMemo(() => {
    return sortedTransactions.slice(0, visibleCount);
  }, [sortedTransactions, visibleCount]);

  const hasActiveFilters = 
    filterType !== 'all' || 
    filterCategory !== 'all' || 
    searchQuery.trim() !== '' || 
    dateRange !== 'all';

  const resetFilters = () => {
    setFilterType('all');
    setFilterCategory('all');
    setSearchQuery('');
    setDateRange('all');
    setVisibleCount(8);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  // Get list of unique category IDs that exist in the transactions list
  const activeCategories = useMemo(() => {
    const uniqueIds = new Set(transactions.map((t) => t.category));
    return Array.from(uniqueIds).map((id) => getCategoryById(id));
  }, [transactions]);

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Filters Toolbar */}
      <div className="glass-card p-4 rounded-2xl flex flex-col gap-4">
        
        {/* Search and Sort controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, category, notes..."
              className="block w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-medium"
            />
          </div>

          <div className="flex gap-2">
            {/* Sort Dropdown */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer"
              >
                <option value="date-desc">Newest Date</option>
                <option value="date-asc">Oldest Date</option>
                <option value="amount-desc">Highest Amount</option>
                <option value="amount-asc">Lowest Amount</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100/50 dark:hover:bg-rose-950/40 text-sm font-bold transition-all shadow-sm"
              >
                <FilterX className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Categories, Type, Date Filters row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/60">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" />
            Filters:
          </span>

          {/* Type filter buttons */}
          <div className="flex bg-slate-100 dark:bg-slate-900/80 p-0.5 rounded-lg border border-slate-200/20">
            {['all', 'income', 'expense'].map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                  filterType === t
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/50 dark:border-slate-700/50'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-350'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="pl-3 pr-8 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {activeCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none text-slate-400">
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="pl-3 pr-8 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer"
            >
              <option value="all">All Time</option>
              <option value="week">Past Week</option>
              <option value="month">Past Month</option>
              <option value="year">Past Year</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none text-slate-400">
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Output */}
      {paginatedTransactions.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-2xl border border-slate-200/50 dark:border-slate-800/40">
          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-3">
            <FilterX className="w-6 h-6 text-slate-400" />
          </div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No records match filters</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-md mx-auto">
            Try adjusting your search keywords, category types, or click "Reset" to clear active filter metrics.
          </p>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Reset All Filters
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Desktop Table View */}
          <div className="hidden md:block glass-card rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/40">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/30 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800/60">
                  <th className="p-4 pl-6">Transaction Details</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Amount</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40">
                {paginatedTransactions.map((tx) => {
                  const cat = getCategoryById(tx.category);
                  const isIncome = tx.type === 'income';
                  
                  return (
                    <tr 
                      key={tx.id}
                      className="hover:bg-slate-50/30 dark:hover:bg-slate-900/10 group transition-colors"
                    >
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          {renderCategoryIcon(cat.icon, `${cat.bgClass} ${cat.textClass} ${cat.borderClass}`)}
                          <div>
                            <div className="text-sm font-bold text-slate-850 dark:text-slate-100">{tx.title}</div>
                            {tx.notes && (
                              <div className="text-[11px] text-slate-400 dark:text-slate-500 max-w-[240px] truncate">{tx.notes}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${cat.bgClass} ${cat.textClass} border ${cat.borderClass}`}>
                          {cat.label}
                        </span>
                      </td>
                      <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {new Date(tx.date).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td className={`p-4 text-right font-bold text-sm ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-100'}`}>
                        {isIncome ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5 opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => onEditClick(tx)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteClick(tx.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="flex flex-col gap-2.5 md:hidden">
            {paginatedTransactions.map((tx) => {
              const cat = getCategoryById(tx.category);
              const isIncome = tx.type === 'income';

              return (
                <div 
                  key={tx.id}
                  className="glass-card p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between gap-3 shadow-sm hover:shadow transition-shadow"
                >
                  <div className="flex items-center gap-3 truncate">
                    {renderCategoryIcon(cat.icon, `${cat.bgClass} ${cat.textClass} ${cat.borderClass}`)}
                    <div className="truncate">
                      <div className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{tx.title}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                          {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="text-[10px] font-bold text-indigo-500/80 dark:text-indigo-400/80 uppercase truncate max-w-[80px]">
                          {cat.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-extrabold flex-shrink-0 ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-100'}`}>
                      {isIncome ? '+' : '-'}${tx.amount.toFixed(2)}
                    </span>

                    <div className="flex gap-0.5">
                      <button
                        onClick={() => onEditClick(tx)}
                        className="p-1 text-slate-450 hover:text-indigo-600 dark:hover:text-indigo-450 rounded"
                        aria-label="Edit transaction"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteClick(tx.id)}
                        className="p-1 text-slate-450 hover:text-rose-600 dark:hover:text-rose-450 rounded"
                        aria-label="Delete transaction"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lazy Load Button */}
          {sortedTransactions.length > visibleCount && (
            <button
              onClick={handleLoadMore}
              className="flex items-center justify-center gap-1 w-full py-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/5 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-bold transition-all shadow-sm"
            >
              <span>Load More Transactions</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
