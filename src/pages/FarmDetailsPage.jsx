import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Sprout,
  Droplets,
  Thermometer,
  Activity,
  MapPin,
  Calendar,
  Layers,
  Maximize2,
  Sparkles,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useFarm } from "../context/FarmContext";
import { alertService } from "../services/alertService";
import { weatherService } from "../services/weatherService";

import StatCard from "../components/common/StatCard";
import ChartCard from "../components/common/ChartCard";
import AlertCard from "../components/common/AlertCard";
import EditFarmModal from "../components/farms/EditFarmModal";
import LoadingState from "../components/common/LoadingState";
import FarmImage from "../components/common/FarmImage";

export const FarmDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { farms, setSelectedFarm } = useFarm();

  const [farm, setFarm] = useState(null);
  const [trends, setTrends] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const current = farms.find((f) => f.id === id);
    if (current) {
      setFarm(current);
      setSelectedFarm(current);
    }
  }, [id, farms, setSelectedFarm]);

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const trendData = await weatherService.getWeatherTrends(
          { farmId: id, location: farm.location },
          "7d"
        );
        setTrends(trendData);

        const allAlerts = await alertService.getAlerts();
        const farmAlerts = allAlerts.filter(
          (a) => a.farmId === id || a.farmName === farm?.name,
        );
        setAlerts(farmAlerts.length > 0 ? farmAlerts : allAlerts.slice(0, 2));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    if (farm) {
      loadDetails();
    }
  }, [farm, id]);

  if (loading && !farm) {
    return <LoadingState fullPage message="Loading farm details..." />;
  }

  if (!farm) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Farm Not Found</h2>
        <p className="text-sm text-gray-500">
          The requested farm profile does not exist.
        </p>
        <Link
          to="/farms"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-agri-800 text-white rounded-xl text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Farms</span>
        </Link>
      </div>
    );
  }

  const cond = farm.currentConditions || {
    temperature: 27,
    humidity: 82,
    soilMoisture: 38,
    soilPh: 6.2,
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Navigation & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate("/farms")}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-600 hover:text-agri-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Farms</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl shadow-xs transition-colors"
          >
            <Edit className="w-4 h-4 text-gray-500" />
            <span>Edit Farm</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/crop-recommendation")}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 rounded-xl shadow-xs transition-colors"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Analyze Conditions</span>
          </button>
        </div>
      </div>

      {/* Farm Profile Header Card */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-card">
        <div className="relative h-56 sm:h-64 w-full bg-gray-100">
          <FarmImage
            src={farm.image}
            alt={farm.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/70 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  {farm.status}
                </span>
                <span className="text-xs text-gray-300 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Registered {farm.createdDate}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {farm.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-200 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-emerald-400" />
                {farm.location}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-2xl text-center">
                <span className="text-[10px] text-gray-300 block uppercase font-bold">
                  Health Score
                </span>
                <span className="text-lg font-extrabold text-emerald-300 font-display">
                  {farm.healthScore || 85}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Specs Ribbon */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 bg-gray-50/50">
          <div>
            <span className="text-[11px] font-bold uppercase text-gray-400 block tracking-wider">
              Land Area
            </span>
            <span className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5 mt-0.5">
              <Maximize2 className="w-4 h-4 text-emerald-600" />
              {farm.area} {farm.areaUnit || "Acres"}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase text-gray-400 block tracking-wider">
              Primary Crop
            </span>
            <span className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5 mt-0.5">
              <Sprout className="w-4 h-4 text-emerald-600" />
              {farm.primaryCrop}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase text-gray-400 block tracking-wider">
              Soil Classification
            </span>
            <span className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5 mt-0.5">
              <Layers className="w-4 h-4 text-emerald-600" />
              {farm.soilType || "Loamy"}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase text-gray-400 block tracking-wider">
              Parcel Notes
            </span>
            <span
              className="text-xs text-gray-600 truncate block mt-0.5"
              title={farm.notes}
            >
              {farm.notes || "No extra notes provided."}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Condition Stat Cards */}
      <div>
        <h3 className="text-base font-bold text-gray-900 font-display mb-4">
          Current Agro-Environmental Conditions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Thermometer}
            label="Temperature"
            value={cond.temperature}
            unit="°C"
            subtext="Ambient air temperature"
            colorScheme="amber"
          />
          <StatCard
            icon={Droplets}
            label="Humidity"
            value={cond.humidity}
            unit="%"
            subtext="Relative atmospheric humidity"
            colorScheme="blue"
          />
          <StatCard
            icon={Sprout}
            label="Soil Moisture"
            value={cond.soilMoisture}
            unit="%"
            subtext="Root zone volumetric water content"
            colorScheme="emerald"
          />
          <StatCard
            icon={Activity}
            label="Soil pH"
            value={cond.soilPh}
            unit="pH"
            subtext="Active acidity measurement"
            colorScheme="purple"
          />
        </div>
      </div>

      {/* Environmental Trends Chart */}
      <ChartCard
        title="Environmental Telemetry Trend"
        subtitle="Recent 7-day variation across temperature, humidity, and soil moisture"
      >
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trends}>
              <defs>
                <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis
                dataKey="date"
                stroke="#94A3B8"
                fontSize={11}
                tickLine={false}
              />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "1rem",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="soilMoisture"
                name="Soil Moisture (%)"
                stroke="#10B981"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#moistureGrad)"
              />
              <Area
                type="monotone"
                dataKey="temp"
                name="Temperature (°C)"
                stroke="#F59E0B"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#tempGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      {/* Recent Alerts & Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts for this Farm */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 font-display flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Active Alerts for this Farm</span>
            </h3>
            <Link
              to="/alerts"
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              All Alerts →
            </Link>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>

        {/* Current Agronomic Guidance */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-card flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Decision Support
              </span>
              <span className="text-xs text-gray-400">
                Decision engine v2.4
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 font-display">
              Latest Advisory for {farm.primaryCrop}
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Based on the provided soil pH ({cond.soilPh}) and current humidity
              ({cond.humidity}%), vegetative growth is progressing within target
              parameters. Maintain soil moisture between 35% and 42%.
            </p>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900 space-y-1">
              <span className="font-bold block uppercase text-[10px] tracking-wider text-emerald-800">
                Recommended Action:
              </span>
              <p>
                Consider light nitrogen top dressing in 5 days if dry weather
                holds.
              </p>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
            <Link
              to="/irrigation"
              className="text-xs font-bold text-agri-800 hover:text-emerald-700"
            >
              Check Irrigation Guidance →
            </Link>
            <Link
              to="/crop-recommendation"
              className="px-4 py-2 text-xs font-bold text-white bg-agri-800 rounded-xl"
            >
              Re-Analyze Crop
            </Link>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <EditFarmModal
        isOpen={isEditOpen}
        farm={farm}
        onClose={() => setIsEditOpen(false)}
      />
    </div>
  );
};

export default FarmDetailsPage;
