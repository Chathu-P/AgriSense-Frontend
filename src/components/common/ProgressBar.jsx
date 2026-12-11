import React from 'react';

export const ProgressBar = ({
  value = 0,
  max = 100,
  variant = 'emerald',
  showLabel = false,
  label = '',
  height = 'h-2.5',
  className = ''
}) => {
  const percentage = Math.min(Math.max(Math.round((value / max) * 100), 0), 100);

  const variantStyles = {
    emerald: 'bg-emerald-500',
    primary: 'bg-agri-700',
    amber: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-sky-500',
    gradient: 'bg-gradient-to-r from-emerald-500 to-teal-500',
  };

  return (
    <div className={`w-full ${className}`}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center text-xs font-medium text-gray-600 mb-1.5">
          <span>{label}</span>
          <span className="font-semibold text-gray-900">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${height}`}>
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            variantStyles[variant] || variantStyles.emerald
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
