import React from 'react';
import { CloudSun, Droplets, Wind, Gauge, Compass, Sun, Eye } from 'lucide-react';

export const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="bg-gradient-to-br from-emerald-800 to-agri-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-semibold border border-white/15 mb-3">
            <CloudSun className="w-3.5 h-3.5" />
            <span>Real-time Agro-Meteorology</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-5xl sm:text-6xl font-extrabold font-display tracking-tight text-white">
              {weather.temperature}°C
            </span>
            <div>
              <p className="text-lg font-bold text-emerald-100">{weather.condition}</p>
              <p className="text-xs text-emerald-200/80">{weather.location || 'Kandy, Sri Lanka'}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/80 mt-3 max-w-md">
            {weather.summary || 'Conditions are favorable for normal agricultural operations.'}
          </p>
        </div>

        {/* Weather Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Droplets className="w-3.5 h-3.5" />
              <span>Humidity</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.humidity}%
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Wind className="w-3.5 h-3.5" />
              <span>Wind Speed</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.windSpeed} km/h
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Gauge className="w-3.5 h-3.5" />
              <span>Pressure</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.pressure} hPa
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Sun className="w-3.5 h-3.5" />
              <span>UV Index</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.uvIndex || '6 (Moderate)'}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Droplets className="w-3.5 h-3.5" />
              <span>Precipitation</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.rainfall} mm
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-left">
            <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-medium">
              <Eye className="w-3.5 h-3.5" />
              <span>Visibility</span>
            </div>
            <div className="text-base font-bold text-white mt-1">
              {weather.visibility || '10 km'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
