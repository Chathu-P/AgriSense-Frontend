import api from './api';

const getTargetParams = (target) => {
  if (target.farmId) {
    return { farm_id: target.farmId };
  }

  if (target.latitude !== undefined && target.longitude !== undefined) {
    return {
      latitude: target.latitude,
      longitude: target.longitude,
      location_label: target.locationLabel
    };
  }

  return { location: target.location };
};

const getForecastIcon = (weatherCode) => {
  if (weatherCode === 0) return 'Sun';
  if (weatherCode === 1 || weatherCode === 2) return 'CloudSun';
  if (weatherCode >= 95) return 'CloudLightning';
  if (weatherCode >= 51) return 'CloudRain';
  return 'Cloud';
};

export const weatherService = {
  async searchLocations(query) {
    const response = await api.get('/weather/geocode', {
      params: { query }
    });
    return response.data.results;
  },

  async getCurrentWeather(target) {
    const response = await api.get('/weather/current', {
      params: getTargetParams(target)
    });
    const weather = response.data;

    return {
      ...weather,
      windSpeed: weather.wind_speed,
      uvIndex: null,
      summary: 'Weather conditions reported by Open-Meteo.'
    };
  },

  async getForecast(target) {
    const response = await api.get('/weather/forecast', {
      params: getTargetParams(target)
    });

    return response.data.forecast.map((day) => ({
      ...day,
      day: new Date(`${day.date}T00:00:00`).toLocaleDateString('en-US', {
        weekday: 'long'
      }),
      temp: Math.round(day.temperature_max),
      tempMin: Math.round(day.temperature_min),
      rainChance: day.precipitation_probability ?? 0,
      icon: getForecastIcon(day.weather_code)
    }));
  },

  async getWeatherTrends(target, timeframe = '7d') {
    const response = await api.get('/weather/trends', {
      params: {
        ...getTargetParams(target),
        period: timeframe
      }
    });

    return response.data.data.map((point) => ({
      ...point,
      temp: point.temperature
    }));
  }
};
