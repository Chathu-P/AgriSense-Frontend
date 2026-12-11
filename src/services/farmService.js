import api from './api';

const getFarmImage = (primaryCrop = '') => {
  const crop = primaryCrop.toLowerCase();
  if (crop.includes('tomato') || crop.includes('maize') || crop.includes('corn')) {
    return 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80';
  }
  if (crop.includes('tea')) {
    return 'https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=800&q=80';
  }
  return 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80';
};

const mapFarmResponse = (farm) => ({
  id: farm.id,
  name: farm.name,
  location: farm.location,
  latitude: farm.latitude,
  longitude: farm.longitude,
  area: farm.area,
  areaUnit: farm.area_unit === 'hectares' ? 'Hectares' : 'Acres',
  soilType: farm.soil_type,
  primaryCrop: farm.primary_crop,
  notes: farm.notes || 'Recently registered agricultural parcel.',
  status: 'Active',
  createdDate: farm.created_at?.split('T')[0] || new Date().toISOString().split('T')[0],
  image: farm.image_url
    ? `${farm.image_url}?v=${encodeURIComponent(farm.updated_at || farm.created_at || '')}`
    : getFarmImage(farm.primary_crop),
  currentConditions: {
    temperature: 28,
    humidity: 80,
    soilMoisture: 35,
    soilPh: 6.2,
    nitrogen: 85,
    phosphorus: 45,
    potassium: 42,
    rainfall: 100
  },
  healthScore: 85,
  healthStatus: 'Good',
  healthMessage: 'Baseline conditions successfully established.'
});

export const farmService = {
  async getFarms() {
    const response = await api.get('/farms');
    return response.data.map(mapFarmResponse);
  },

  async getFarmById(id) {
    const farms = await this.getFarms();
    const farm = farms.find((f) => f.id === id);
    if (!farm) throw new Error('Farm not found');
    return farm;
  },


  async createFarm(farmData) {
    const formData = new FormData();
    formData.append('name', farmData.name.trim());
    formData.append('location', farmData.location.trim());
    if (farmData.latitude !== null && farmData.latitude !== undefined) {
      formData.append('latitude', String(farmData.latitude));
      formData.append('longitude', String(farmData.longitude));
    }
    formData.append('area', String(Number(farmData.area)));
    formData.append('area_unit', (farmData.areaUnit || 'Acres').toLowerCase());
    formData.append('soil_type', farmData.soilType);
    formData.append('primary_crop', farmData.primaryCrop);
    if (farmData.notes) {
      formData.append('notes', farmData.notes);
    }
    if (farmData.image) {
      formData.append('image', farmData.image);
    }

    const response = await api.post('/farms/addfarm-with-image', formData);
    return mapFarmResponse(response.data);
  },

 
  async updateFarm(id, farmData) {
    const formData = new FormData();
    formData.append('name', farmData.name.trim());
    formData.append('location', farmData.location.trim());
    if (farmData.latitude !== null && farmData.latitude !== undefined) {
      formData.append('latitude', String(farmData.latitude));
      formData.append('longitude', String(farmData.longitude));
    }
    formData.append('area', String(Number(farmData.area)));
    formData.append('area_unit', (farmData.areaUnit || 'Acres').toLowerCase());
    formData.append('soil_type', farmData.soilType);
    formData.append('primary_crop', farmData.primaryCrop);
    formData.append('notes', farmData.notes || '');
    if (farmData.image) {
      formData.append('image', farmData.image);
    }

    const response = await api.put(`/farms/${id}`, formData);
    return mapFarmResponse(response.data);
  },


  async deleteFarm(id) {
    await api.delete(`/farms/${id}`);
    return true;
  }
};
