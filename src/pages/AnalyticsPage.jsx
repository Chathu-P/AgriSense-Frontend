import React, { useState, useEffect } from 'react';
import {
  Thermometer,
  Droplets,
  Sprout,
  CloudRain,
  ChevronDown,
  BarChart3,
  PieChart as PieIcon,
  Layers
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useFarm } from '../context/FarmContext';
import { analyticsService } from '../services/analyticsService';

import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/common/StatCard';
import ChartCard from '../components/common/ChartCard';
import LoadingState from '../components/common/LoadingState';

export const AnalyticsPage = () => {
  const { farms, selectedFarm } = useFarm();
  const [selectedFarmId, setSelectedFarmId] = useState(selectedFarm?.id || 'all');
  const [timeRange, setTimeRange] = useState('7d');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const res = await analyticsService.getAnalytics(selectedFarmId, timeRange);
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [selectedFarmId, timeRange]);

  const COLORS = ['#0EA5E9', '#F59E0B', '#10B981', '#EF4444'];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="Farm Analytics"
        subtitle="Visualize your farm data, analyze historical nutrient trends, and evaluate environmental risk distributions."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {/* Farm Filter */}
            <div className="relative min-w-[170px]">
              <select
                value={selectedFarmId}
                onChange={(e) => setSelectedFarmId(e.target.value)}
                className="appearance-none w-full bg-white border border-gray-200 rounded-xl px-4 py-2 pr-9 text-xs sm:text-sm font-bold text-gray-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-600"
              >
                <option value="all">All Farm Parcels</option>
                {farms.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {/* Time Range Pills */}
            <div className="flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-xl shadow-xs">
              {[
                { id: '7d', label: 'Last 7 Days' },
                { id: '30d', label: 'Last 30 Days' },
                { id: '3m', label: 'Last 3 Months' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setTimeRange(pill.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    timeRange === pill.id
                      ? 'bg-agri-800 text-white'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {loading || !data ? (
        <LoadingState message="Aggregating farm telemetry metrics..." />
      ) : (
        <>
          {/* Top 4 KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatCard
              icon={Thermometer}
              label="Average Temperature"
              value={data.kpis.avgTemp}
              subtext="Aggregated across chosen interval"
              colorScheme="amber"
            />
            <StatCard
              icon={Droplets}
              label="Average Humidity"
              value={data.kpis.avgHumidity}
              subtext="Atmospheric humidity index"
              colorScheme="blue"
            />
            <StatCard
              icon={Sprout}
              label="Average Soil Moisture"
              value={data.kpis.avgSoilMoisture}
              subtext="Volumetric water retention"
              colorScheme="emerald"
            />
            <StatCard
              icon={CloudRain}
              label="Total Rainfall"
              value={data.kpis.totalRainfall}
              subtext="Cumulative precipitation volume"
              colorScheme="purple"
            />
          </div>

          {/* Charts Row 1: Environmental Trends Multi-Line Chart */}
          <ChartCard
            title="Environmental Trends Telemetry"
            subtitle="Continuous monitoring of ambient temperature, humidity, and soil moisture"
          >
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.trends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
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
                    type="monotone"
                    dataKey="temp"
                    name="Temperature (°C)"
                    stroke="#F59E0B"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="humidity"
                    name="Humidity (%)"
                    stroke="#0284C7"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="soilMoisture"
                    name="Soil Moisture (%)"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* Charts Row 2: Rainfall History & Risk Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Rainfall Bar Chart (7 cols) */}
            <div className="lg:col-span-7">
              <ChartCard
                title="Rainfall History"
                subtitle="Daily and periodic precipitation volumes (mm)"
              >
                <div className="h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.trends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                      <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#ffffff',
                          borderRadius: '1rem',
                          border: '1px solid #E2E8F0'
                        }}
                      />
                      <Bar
                        dataKey="rainfall"
                        name="Precipitation (mm)"
                        fill="#0284C7"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>

            {/* Risk Distribution Pie / Donut Chart (5 cols) */}
            <div className="lg:col-span-5">
              <ChartCard
                title="Risk Category Distribution"
                subtitle="Breakdown of recorded alerts by risk domain"
              >
                <div className="h-72 w-full flex items-center justify-center pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.riskDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="count"
                      >
                        {data.riskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#ffffff',
                          borderRadius: '1rem',
                          border: '1px solid #E2E8F0'
                        }}
                      />
                      <Legend
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>
          </div>

          {/* Charts Row 3: Crop Recommendation History */}
          <ChartCard
            title="Crop Recommendation Evaluation History"
            subtitle="Previous algorithmic suitability assessments across registered farms"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[11px] tracking-wider">
                    <th className="py-3 px-4">Evaluated Crop</th>
                    <th className="py-3 px-4">Suitability Score</th>
                    <th className="py-3 px-4">Evaluation Date</th>
                    <th className="py-3 px-4">Farm Parcel</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.recommendationHistory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-gray-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>{item.crop}</span>
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-emerald-700">
                        {item.score}% Match
                      </td>
                      <td className="py-3.5 px-4 text-gray-500">{item.date}</td>
                      <td className="py-3.5 px-4 text-gray-700 font-medium">{item.farm}</td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          Recommended
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
