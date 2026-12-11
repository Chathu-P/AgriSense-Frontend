import React from 'react';
import { ChevronDown } from 'lucide-react';

export const SelectInput = ({
  id,
  label,
  value,
  onChange,
  options = [], // [{ value: '...', label: '...' }]
  required = false,
  error = '',
  helperText = '',
  icon: Icon = null,
  disabled = false,
  className = ''
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs sm:text-sm font-semibold text-gray-700"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative rounded-xl shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        )}

        <select
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`appearance-none block w-full rounded-xl border text-sm sm:text-base transition-colors duration-200 py-2.5 sm:py-3 pr-10 text-gray-900 bg-white
            ${Icon ? 'pl-11' : 'pl-3.5'}
            ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 focus:outline-none'
                : 'border-gray-200 hover:border-gray-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none'
            }
            ${disabled ? 'bg-gray-50 text-gray-400 cursor-not-allowed' : ''}
          `}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-gray-400">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      {error ? (
        <p className="text-xs text-red-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-gray-500">{helperText}</p>
      ) : null}
    </div>
  );
};

export default SelectInput;
