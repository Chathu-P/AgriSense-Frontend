import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export const StatCard = ({
  icon: Icon,
  label,
  value,
  unit = '',
  trend = null, // { direction: 'up' | 'down' | 'neutral', label: '+2% vs yesterday' }
  colorScheme = 'emerald', // emerald, blue, amber, green, purple
  subtext = '',
  className = ''
}) => {
  const schemes = {
    emerald: {
      bgIcon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      badge: 'bg-emerald-50 text-emerald-700',
      highlight: 'text-emerald-600',
    },
    blue: {
      bgIcon: 'bg-sky-50 text-sky-600 border-sky-100',
      badge: 'bg-sky-50 text-sky-700',
      highlight: 'text-sky-600',
    },
    amber: {
      bgIcon: 'bg-amber-50 text-amber-600 border-amber-100',
      badge: 'bg-amber-50 text-amber-700',
      highlight: 'text-amber-600',
    },
    green: {
      bgIcon: 'bg-agri-50 text-agri-800 border-agri-200/50',
      badge: 'bg-agri-50 text-agri-800',
      highlight: 'text-agri-700',
    },
    purple: {
      bgIcon: 'bg-purple-50 text-purple-600 border-purple-100',
      badge: 'bg-purple-50 text-purple-700',
      highlight: 'text-purple-600',
    }
  };

  const scheme = schemes[colorScheme] || schemes.emerald;

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 p-5 shadow-card hover:shadow-card-hover transition-all duration-300 group ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
            {label}
          </p>
          <div className="flex items-baseline gap-1.5 pt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display tracking-tight">
              {value}
            </span>
            {unit && <span className="text-sm font-semibold text-gray-500">{unit}</span>}
          </div>
        </div>

        {Icon && (
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${scheme.bgIcon}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(trend || subtext) && (
        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
          {trend ? (
            <div className="flex items-center gap-1 font-medium">
              {trend.direction === 'up' && (
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
              )}
              {trend.direction === 'down' && (
                <ArrowDownRight className="w-3.5 h-3.5 text-amber-600" />
              )}
              {trend.direction === 'neutral' && (
                <Minus className="w-3.5 h-3.5 text-gray-400" />
              )}
              <span
                className={
                  trend.direction === 'up'
                    ? 'text-emerald-700 font-semibold'
                    : trend.direction === 'down'
                    ? 'text-amber-700 font-semibold'
                    : 'text-gray-600'
                }
              >
                {trend.label}
              </span>
            </div>
          ) : (
            <span>{subtext}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatCard;
