import React from 'react';

export const ChartCard = ({
  title,
  subtitle,
  actions = null,
  children,
  className = ''
}) => {
  return (
    <div className={`bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-card ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      <div className="w-full">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
