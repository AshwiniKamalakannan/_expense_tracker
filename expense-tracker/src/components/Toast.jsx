import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

const ToastItem = ({ toast, onRemove }) => {
  const { id, message, type, duration, action } = toast;

  useEffect(() => {
    if (duration && duration > 0) {
      const timer = setTimeout(() => {
        onRemove(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onRemove]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <XCircle className="w-5 h-5 text-rose-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-indigo-500" />
  };

  const borders = {
    success: 'border-emerald-500/20 dark:border-emerald-500/30',
    error: 'border-rose-500/20 dark:border-rose-500/30',
    warning: 'border-amber-500/20 dark:border-amber-500/30',
    info: 'border-indigo-500/20 dark:border-indigo-500/30'
  };

  const backgroundGradients = {
    success: 'from-emerald-500/5 to-transparent',
    error: 'from-rose-500/5 to-transparent',
    warning: 'from-amber-500/5 to-transparent',
    info: 'from-indigo-500/5 to-transparent'
  };

  return (
    <div
      role="alert"
      className={`glass-card flex items-center gap-3 p-4 rounded-xl border ${borders[type]} bg-gradient-to-r ${backgroundGradients[type]} shadow-lg transition-all duration-300 transform translate-y-0 scale-100 animate-in slide-in-from-right-5 fade-in max-w-sm w-full`}
    >
      <div className="flex-shrink-0">{icons[type] || icons.info}</div>
      <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
        {message}
      </div>
      
      {action && (
        <button
          onClick={() => {
            action.onClick();
            onRemove(id);
          }}
          className="flex-shrink-0 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors ml-2 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 rounded"
        >
          {action.label}
        </button>
      )}

      <button
        onClick={() => onRemove(id)}
        className="flex-shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors ml-1 p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export const Toast = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-xs md:max-w-sm pointer-events-none">
      <div className="flex flex-col gap-3 pointer-events-auto">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </div>
  );
};
