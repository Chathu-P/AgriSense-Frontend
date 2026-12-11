import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useNotification();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => {
        let bgStyle = 'bg-white border-gray-100 text-gray-800 shadow-xl';
        let icon = <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />;

        if (t.type === 'error') {
          icon = <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />;
        } else if (t.type === 'warning') {
          icon = <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />;
        } else if (t.type === 'info') {
          icon = <Info className="w-5 h-5 text-sky-600 flex-shrink-0" />;
        }

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl border ${bgStyle} transform transition-all duration-300 ease-out animate-in fade-in slide-in-from-bottom-5`}
          >
            <div className="flex items-center gap-3">
              {icon}
              <p className="text-xs sm:text-sm font-semibold text-gray-900">
                {t.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors ml-3"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
