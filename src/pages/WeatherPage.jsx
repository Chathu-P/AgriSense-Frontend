import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  Layers,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Sun,
  Compass,
  Search,
  MapPin
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useFarm } from '../context/FarmContext';
import { weatherService } from '../services/weatherService';

import PageHeader from '../components/common/PageHeader';
import WeatherCard from '../components/common/WeatherCard';
import ForecastCard from '../components/common/ForecastCard';
import ChartCard from '../components/common/ChartCard';
import LoadingState from '../components/common/LoadingState';

export const WeatherPage = () => {
  const { farms, selectedFarm } = useFarm();
  const [weatherTarget, setWeatherTarget] = useState(() =>
    selectedFarm
      ? { farmId: selectedFarm.id, label: selectedFarm.name }
      : { location: 'Kandy', label: 'Kandy' }
  );
  const [locationQuery, setLocationQuery] = useState('');
  const [locationResults, setLocationResults] = useState([]);
  const [isSearchingLocations, setIsSearchingLocations] = useState(false);
  const [locationSearchError, setLocationSearchError] = useState('');
  const [error, setError] = useState('');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [timeframe, setTimeframe] = useState('7d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedFarm) {
      setWeatherTarget({ farmId: selectedFarm.id, label: selectedFarm.name });
    }
  }, [selectedFarm]);

  useEffect(() => {
    if (locationQuery.trim().length < 2) {
      setLocationResults([]);
      setIsSearchingLocations(false);
      setLocationSearchError('');
      return undefined;
    }

    let isCurrent = true;
    setLocationResults([]);
    const timer = window.setTimeout(async () => {
      setIsSearchingLocations(true);
      setLocationSearchError('');
      try {
        const results = await weatherService.searchLocations(locationQuery.trim());
        if (isCurrent) setLocationResults(results);
      } catch (searchError) {
        console.error('Failed to search weather locations', searchError);
        if (isCurrent) {
          setLocationSearchError('Could not search locations. Please try again.');
        }
      } finally {
        if (isCurrent) setIsSearchingLocations(false);
      }
    }, 300);

    return () => {
      isCurrent = false;
      window.clearTimeout(timer);
    };
  }, [locationQuery]);

  useEffect(() => {
    let isCurrent = true;
    const fetchWeatherData = async () => {
      setLoading(true);
      setError('');
      try {
        const [curr, fore, trends] = await Promise.all([
          weatherService.getCurrentWeather(weatherTarget),
          weatherService.getForecast(weatherTarget),
          weatherService.getWeatherTrends(weatherTarget, timeframe)
        ]);
        if (!isCurrent) return;
        setCurrentWeather(curr);
        setForecast(fore);
        setTrendData(trends);
      } catch (weatherError) {
        console.error('Failed to load weather data', weatherError);
        if (isCurrent) {
          setError(
            weatherError.response?.data?.detail ||
              'Could not load weather data. Please try again.'
          );
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    };
    fetchWeatherData();
    return () => {
      isCurrent = false;
    };
  }, [weatherTarget, timeframe]);

  const selectPlace = (place) => {
    const label = [place.name, place.admin1, place.country]
      .filter(Boolean)
      .join(', ');
    setWeatherTarget({
      latitude: place.latitude,
      longitude: place.longitude,
      locationLabel: label,
      label
    });
    setLocationQuery('');
    setLocationResults([]);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Your browser does not support location access.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setWeatherTarget({
          latitude: coords.latitude,
          longitude: coords.longitude,
          locationLabel: 'Current location',
          label: 'Current location'
        });
        setLocationQuery('');
        setLocationResults([]);
      },
      (locationError) => {
        console.error('Could not access browser location', locationError);
        setError('Could not access your current location. Check browser permissions.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="Weather Forecast"
        subtitle="Current agro-meteorological observations and upcoming conditions for your farm location."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {farms.length > 0 && (
              <select
                value={weatherTarget.farmId || ''}
                onChange={(event) => {
                  const farm = farms.find((item) => item.id === event.target.value);
                  if (farm) {
                    setWeatherTarget({ farmId: farm.id, label: farm.name });
                  }
                }}
                aria-label="Select one of your farms"
                className="min-w-[180px] rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-800 shadow-xs focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              >
                <option value="" disabled>Select a farm</option>
                {farms.map((farm) => (
                  <option key={farm.id} value={farm.id}>{farm.name}</option>
                ))}
              </select>
            )}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
                placeholder="Search any location"
                aria-label="Search any location"
                autoComplete="off"
                className="w-48 rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs font-semibold text-gray-800 shadow-xs focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
              {locationQuery.trim().length >= 2 && (
                <div className="absolute right-0 top-full z-30 mt-1 max-h-56 w-72 overflow-y-auto rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                  {locationSearchError && (
                    <p role="alert" className="px-3 py-2 text-xs text-red-600">
                      {locationSearchError}
                    </p>
                  )}
                  {locationResults.map((place) => (
                    <button
                      key={`${place.latitude}-${place.longitude}-${place.name}`}
                      type="button"
                      onClick={() => selectPlace(place)}
                      className="flex w-full items-start gap-2 px-3 py-2 text-left text-xs text-gray-700 hover:bg-emerald-50"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span>
                        {[place.name, place.admin1, place.country].filter(Boolean).join(', ')}
                      </span>
                    </button>
                  ))}
                  {!locationSearchError && isSearchingLocations && (
                    <p className="px-3 py-2 text-xs text-gray-500">
                      Searching locations...
                    </p>
                  )}
                  {!locationSearchError &&
                    !isSearchingLocations &&
                    locationResults.length === 0 && (
                      <p className="px-3 py-2 text-xs text-gray-500">
                        No matching locations found.
                      </p>
                    )}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={useCurrentLocation}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-50"
            >
              <Compass className="h-4 w-4" />
              Current location
            </button>
            {weatherTarget.label && (
              <span className="text-xs font-semibold text-gray-500">
                Weather for {weatherTarget.label}
              </span>
            )}
          </div>
        }
      />

      {error && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingState message="Loading weather stations data..." />
      ) : (
        <>
          {/* Main Weather Hero Card */}
          <WeatherCard weather={currentWeather} />

          {/* 5-Day Outlook */}
          <ForecastCard forecast={forecast} location={currentWeather?.location} />

          {/* Recharts Chart: Temperature, Humidity, and Rainfall */}
          <ChartCard
            title="Meteorological Trends"
            subtitle="Historical and projected variation in temperature, humidity, and rainfall"
            actions={
              <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl">
                {['7d', '30d', '3m'].map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                      timeframe === tf
                        ? 'bg-white text-agri-800 shadow-2xs'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {tf === '7d' ? '7 Days' : tf === '30d' ? '30 Days' : '3 Months'}
                  </button>
                ))}
              </div>
            }
          >
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="left" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#94A3B8"
                    fontSize={11}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '1rem',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="temp"
                    name="Temperature (°C)"
                    stroke="#F59E0B"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="humidity"
                    name="Humidity (%)"
                    stroke="#0284C7"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="rainfall"
                    name="Rainfall (mm)"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    strokeDasharray="4 4"
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </>
      )}
    </div>
  );
};

export default WeatherPage;
