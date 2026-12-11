import api from './api';
import { analyticsTrends } from '../data/mockData';

export const analyticsService = {
  /**
   * Get analytics data based on time range (7d, 30d, 3m) and farmId
   */
  async getAnalytics(farmId = 'all', timeRange = '7d') {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // FastAPI: const res = await api.get(`/analytics?farm_id=${farmId}&range=${timeRange}`); return res.data;

    let trends = analyticsTrends.last7Days;
    let avgTemp = "28°C";
    let avgHumidity = "78%";
    let avgSoilMoisture = "36%";
    let totalRainfall = "120 mm";

    if (timeRange === '30d') {
      trends = analyticsTrends.last30Days;
      avgTemp = "28.0°C";
      avgHumidity = "79%";
      avgSoilMoisture = "35%";
      totalRainfall = "120 mm";
    } else if (timeRange === '3m') {
      trends = analyticsTrends.last3Months;
      avgTemp = "27.8°C";
      avgHumidity = "78%";
      avgSoilMoisture = "36%";
      totalRainfall = "350 mm";
    }

    return {
      trends,
      kpis: {
        avgTemp,
        avgHumidity,
        avgSoilMoisture,
        totalRainfall
      },
      riskDistribution: analyticsTrends.riskDistribution,
      recommendationHistory: analyticsTrends.recommendationHistory
    };
  }
};
