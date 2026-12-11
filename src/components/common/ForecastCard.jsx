import React from 'react';
import { Sun, CloudSun, CloudRain, Cloud, CloudLightning } from 'lucide-react';

export const ForecastCard = ({ forecast = [], location = 'Selected location' }) => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-5 h-5 text-amber-500" />;
      case 'CloudSun':
        return <CloudSun className="w-5 h-5 text-amber-500" />;
      case 'CloudRain':
        return <CloudRain className="w-5 h-5 text-sky-500" />;
      case 'CloudLightning':
        return <CloudLightning className="w-5 h-5 text-purple-500" />;
      default:
        return <Cloud className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-gray-900 font-display">
            5-Day Weather Outlook
          </h3>
          <p className="text-xs text-gray-500">
            Localized forecasts for farming operations
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100">
          {location}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {forecast.map((item, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-2xl flex flex-col items-center text-center transition-all duration-200 border ${
              idx === 0
                ? 'bg-emerald-50/50 border-emerald-200/60 shadow-sm'
                : 'bg-gray-50/70 border-gray-100 hover:bg-gray-50'
            }`}
          >
            <span className="text-xs font-bold text-gray-800">
              {idx === 0 ? 'Today' : item.day.slice(0, 3)}
            </span>
            <span className="text-[11px] text-gray-400 mb-2">
              {item.date}
            </span>

            <div className="my-1 p-2 rounded-xl bg-white shadow-sm border border-gray-100">
              {getIcon(item.icon)}
            </div>

            <div className="mt-2 text-sm font-extrabold text-gray-900 font-display">
              {item.temp}°C
            </div>
            <div className="text-[11px] font-medium text-gray-500">
              {item.tempMin ? `${item.tempMin}°` : ''} • {item.condition}
            </div>

            <div className="mt-2 pt-2 border-t border-gray-200/50 w-full flex items-center justify-center gap-1 text-[11px] font-semibold text-sky-600">
              <CloudRain className="w-3 h-3" />
              <span>{item.rainChance}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;
