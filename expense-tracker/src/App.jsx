import React, { useState, useRef, useCallback } from 'react';
import { useExpenseTracker } from './hooks/useExpenseTracker';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { BudgetSettings } from './components/BudgetSettings';
import { Toast } from './components/Toast';
import {
  Plus,
  Moon,
  Sun,
  Download,
  Upload,
  FileJson,
  FileSpreadsheet,
  Wallet,
  Trash2,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

function App() {
  const tracker = useExpenseTracker();
  const fileInputRef = useRef(null);

  // Theme state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('et_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Modal states
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showBudgetSettings, setShowBudgetSettings] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem('et_theme', next ? 'dark' : 'light');
      return next;
    });
  }, []);

  // Apply dark class to html element
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Handle edit click from transaction list
  const handleEditClick = useCallback((tx) => {
    setEditingTransaction(tx);
    setShowTransactionForm(true);
  }, []);

  // Handle close form
  const handleCloseForm = useCallback(() => {
    setShowTransactionForm(false);
    setEditingTransaction(null);
  }, []);

  // Handle file import
  const handleImportClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      tracker.importFromJSON(event.target.result);
    };
    reader.readAsText(file);

    // Reset input so same file can be selected again
    e.target.value = '';
  }, [tracker]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/20 transition-colors duration-500">
      
      {/* Decorative Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/5 rounded-full blur-3xl animate-pulse-subtle" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '1.5s' }} />
        <div className="absolute -bottom-32 right-1/3 w-72 h-72 bg-pink-400/8 dark:bg-pink-600/5 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '3s' }} />
      </div>

      {/* Header / Top Navigation Bar */}
      <header className="sticky top-0 z-40 glass border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left: Brand */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-800 dark:text-white tracking-tight leading-none">
                  ExpenseFlow
                </h1>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase">
                  Smart Finance Tracker
                </p>
              </div>
            </div>

            {/* Right: Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              {/* Import/Export Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {showExportMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowExportMenu(false)} />
                    <div className="absolute right-0 top-full mt-2 w-52 glass-card rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 py-2 z-20">
                      <button
                        onClick={() => { tracker.exportToJSON(); setShowExportMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <FileJson className="w-4 h-4 text-indigo-500" />
                        Export as JSON
                      </button>
                      <button
                        onClick={() => { tracker.exportToCSV(); setShowExportMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                        Export as CSV
                      </button>
                      <div className="border-t border-slate-100 dark:border-slate-800 my-1" />
                      <button
                        onClick={() => { handleImportClick(); setShowExportMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Upload className="w-4 h-4 text-amber-500" />
                        Import JSON File
                      </button>
                      <div className="border-t border-slate-100 dark:border-slate-800 my-1" />
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to clear all transaction data? This cannot be undone.')) {
                            tracker.clearAllData();
                          }
                          setShowExportMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Clear All Data
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Add Transaction CTA */}
              <button
                onClick={() => { setEditingTransaction(null); setShowTransactionForm(true); }}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Plus className="w-4 h-4" />
                <span>Add Transaction</span>
              </button>
            </div>

            {/* Right: Mobile Hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                aria-label="Toggle menu"
              >
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {showMobileMenu && (
            <div className="md:hidden pb-4 border-t border-slate-100 dark:border-slate-800 pt-3 flex flex-col gap-2">
              <button
                onClick={() => { setEditingTransaction(null); setShowTransactionForm(true); setShowMobileMenu(false); }}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold rounded-xl shadow w-full justify-center"
              >
                <Plus className="w-4 h-4" />
                Add Transaction
              </button>
              <button
                onClick={() => { tracker.exportToJSON(); setShowMobileMenu(false); }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <FileJson className="w-4 h-4 text-indigo-500" />
                Export JSON
              </button>
              <button
                onClick={() => { tracker.exportToCSV(); setShowMobileMenu(false); }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                Export CSV
              </button>
              <button
                onClick={() => { handleImportClick(); setShowMobileMenu(false); }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Upload className="w-4 h-4 text-amber-500" />
                Import JSON
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Clear all data?')) tracker.clearAllData();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Data
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-8">
          
          {/* Dashboard Section */}
          <section>
            <Dashboard
              transactions={tracker.transactions}
              filteredTransactions={tracker.filteredTransactions}
              budget={tracker.budget}
              summary={tracker.summary}
              filterCategory={tracker.filterCategory}
              setFilterCategory={tracker.setFilterCategory}
              onOpenBudgetSettings={() => setShowBudgetSettings(true)}
            />
          </section>

          {/* Transaction History Section */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                  Transaction History
                </h2>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  {tracker.filteredTransactions.length} of {tracker.transactions.length} records displayed
                </p>
              </div>
            </div>

            <TransactionList
              transactions={tracker.transactions}
              filteredTransactions={tracker.filteredTransactions}
              filterType={tracker.filterType}
              setFilterType={tracker.setFilterType}
              filterCategory={tracker.filterCategory}
              setFilterCategory={tracker.setFilterCategory}
              searchQuery={tracker.searchQuery}
              setSearchQuery={tracker.setSearchQuery}
              dateRange={tracker.dateRange}
              setDateRange={tracker.setDateRange}
              onEditClick={handleEditClick}
              onDeleteClick={tracker.deleteTransaction}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-800/60 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
              <Wallet className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              ExpenseFlow
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Built with React, Tailwind CSS & Vite
          </p>
        </div>
      </footer>

      {/* Hidden File Input for Import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Modals */}
      <TransactionForm
        addTransaction={tracker.addTransaction}
        editTransaction={tracker.editTransaction}
        editingTransaction={editingTransaction}
        isOpen={showTransactionForm}
        onClose={handleCloseForm}
      />

      <BudgetSettings
        budget={tracker.budget}
        updateBudget={tracker.updateBudget}
        isOpen={showBudgetSettings}
        onClose={() => setShowBudgetSettings(false)}
      />

      {/* Toast Notifications */}
      <Toast toasts={tracker.toasts} removeToast={tracker.removeToast} />

      {/* Mobile FAB (Floating Action Button) */}
      <button
        onClick={() => { setEditingTransaction(null); setShowTransactionForm(true); }}
        className="md:hidden fixed bottom-6 right-6 z-30 p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all transform hover:scale-110 active:scale-95"
        aria-label="Add new transaction"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;
