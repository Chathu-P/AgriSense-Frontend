import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Thermometer,
  Droplets,
  Sprout,
  Activity,
  Plus,
  CloudSun,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFarm } from '../context/FarmContext';
import { useNotification } from '../context/NotificationContext';
import { weatherService } from '../services/weatherService';
import { alertService } from '../services/alertService';

import StatCard from '../components/common/StatCard';
import CircularProgress from '../components/common/CircularProgress';
import ForecastCard from '../components/common/ForecastCard';
import AlertCard from '../components/common/AlertCard';
import RecommendationCard from '../components/common/RecommendationCard';
import AddFarmModal from '../components/farms/AddFarmModal';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { farms, selectedFarm, setSelectedFarm } = useFarm();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isAddFarmOpen, setIsAddFarmOpen] = useState(false);
  const [selectedAlertForModal, setSelectedAlertForModal] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const loc = selectedFarm?.location || 'Kandy';
      const fData = await weatherService.getForecast(loc);
      setForecast(fData);

      const aData = await alertService.getAlerts();
      // Show top 3 recent alerts
      setAlerts(aData.slice(0, 3));
    };
    fetchData();
  }, [selectedFarm]);

  const handleMarkAlertRead = async (id) => {
    const updated = await alertService.markAlertAsRead(id);
    setAlerts(updated.slice(0, 3));
    showToast('Alert marked as read', 'info');
  };

  // Safe conditions fallback
  const conditions = selectedFarm?.currentConditions || {
    temperature: 27,
    humidity: 82,
    soilMoisture: 38,
    soilPh: 6.2
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Header with Greeting and Farm Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Overview Dashboard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display tracking-tight mt-1.5">
            Good morning, {user?.name || 'Chathuri'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Here’s what’s happening across your farms today.
          </p>
        </div>

        {/* Farm Switcher Dropdown */}
        <div className="flex items-center gap-3">
          <label htmlFor="farmSelector" className="text-xs font-bold text-gray-500 hidden sm:block">
            Active Farm:
          </label>
          <div className="relative min-w-[220px]">
            <select
              id="farmSelector"
              value={selectedFarm?.id || ''}
              onChange={(e) => {
                const found = farms.find((f) => f.id === e.target.value);
                if (found) setSelectedFarm(found);
              }}
              className="appearance-none w-full bg-white border border-gray-200 hover:border-gray-300 rounded-2xl px-4 py-2.5 pr-10 text-xs sm:text-sm font-bold text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-600 transition-colors"
            >
              {farms.map((farm) => (
                <option key={farm.id} value={farm.id}>
                  {farm.name} ({farm.location} - {farm.primaryCrop})
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-gray-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Four Telemetry Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          icon={Thermometer}
          label="Temperature"
          value={conditions.temperature}
          unit="°C"
          trend={{ direction: 'up', label: '+1.5°C vs avg' }}
          colorScheme="amber"
        />

        <StatCard
          icon={Droplets}
          label="Humidity"
          value={conditions.humidity}
          unit="%"
          trend={{ direction: 'up', label: 'Elevated (82%)' }}
          colorScheme="blue"
        />

        <StatCard
          icon={Sprout}
          label="Soil Moisture"
          value={conditions.soilMoisture}
          unit="%"
          trend={{ direction: 'neutral', label: 'Balanced root zone' }}
          colorScheme="emerald"
        />

        <StatCard
          icon={Activity}
          label="Soil pH"
          value={conditions.soilPh}
          unit="pH"
          trend={{ direction: 'neutral', label: 'Optimal for Rice' }}
          colorScheme="purple"
        />
      </div>

      {/* 3. Prominent Decision Support Recommendation Card */}
      <RecommendationCard
        title="Delay Irrigation"
        explanation="Rainfall is expected within the next 24 hours, so additional irrigation may be unnecessary."
        farmName={selectedFarm?.name || "Green Valley Farm"}
        confidence="High"
        link="/irrigation"
        statusType="delay"
      />

      {/* 4. Crop Health & Weather Forecast Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Crop Health Card (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-100 p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Crop Health Index
              </span>
              <span className="text-xs font-medium text-gray-400">
                {selectedFarm?.primaryCrop || 'Rice'}
              </span>
            </div>

            <h3 className="text-base font-bold text-gray-900 font-display">
              Overall Parcel Condition
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Calculated from transpiration, soil moisture, and pH.
            </p>
          </div>

          <div className="my-6">
            <CircularProgress
              value={selectedFarm?.healthScore || 87}
              status={selectedFarm?.healthStatus || "Excellent"}
              color="#10B981"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center">
            <p className="text-xs font-semibold text-emerald-900">
              {selectedFarm?.healthMessage || "Your crop conditions are currently healthy."}
            </p>
          </div>
        </div>

        {/* 5-Day Weather Outlook (8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          <ForecastCard forecast={forecast} />

          {/* Quick Actions Bar */}
          <div className="mt-6 bg-white rounded-3xl border border-gray-100 p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900 font-display">
                Quick Actions
              </h3>
              <span className="text-[11px] text-gray-400">
                Common agricultural tasks
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setIsAddFarmOpen(true)}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-agri-50 hover:bg-agri-100 text-agri-800 text-xs font-bold transition-all duration-200 border border-agri-200/50"
              >
                <Plus className="w-4 h-4 text-emerald-600" />
                <span>Add Farm</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/crop-recommendation')}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-xs font-bold transition-all duration-200 border border-gray-100"
              >
                <Sprout className="w-4 h-4 text-emerald-600" />
                <span>Analyze Crop</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/irrigation')}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-gray-50 hover:bg-sky-50 text-gray-700 hover:text-sky-800 text-xs font-bold transition-all duration-200 border border-gray-100"
              >
                <Droplets className="w-4 h-4 text-sky-600" />
                <span>Check Irrigation</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/weather')}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-gray-50 hover:bg-amber-50 text-gray-700 hover:text-amber-800 text-xs font-bold transition-all duration-200 border border-gray-100"
              >
                <CloudSun className="w-4 h-4 text-amber-500" />
                <span>View Weather</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Recent Risk Alerts Section */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">
              Recent Risk Alerts & Advisory
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Live alerts requiring agronomic attention
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/alerts')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-agri-800 hover:text-emerald-700 transition-colors"
          >
            <span>View All Alerts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onMarkAsRead={handleMarkAlertRead}
              onViewDetails={(a) => setSelectedAlertForModal(a)}
            />
          ))}
        </div>
      </div>

      {/* Add Farm Modal */}
      <AddFarmModal
        isOpen={isAddFarmOpen}
        onClose={() => setIsAddFarmOpen(false)}
      />

      {/* Alert Details Modal */}
      {selectedAlertForModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={() => setSelectedAlertForModal(null)}
          />
          <div className="min-h-full flex items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                  {selectedAlertForModal.category}
                </span>
                <span className="text-xs text-gray-400">
                  {selectedAlertForModal.date}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 font-display">
                {selectedAlertForModal.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedAlertForModal.description}
              </p>

              {selectedAlertForModal.recommendation && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 space-y-1">
                  <span className="font-bold block uppercase text-[10px] tracking-wider text-amber-800">
                    Recommended Action:
                  </span>
                  <p>{selectedAlertForModal.recommendation}</p>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedAlertForModal(null)}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-agri-800 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
