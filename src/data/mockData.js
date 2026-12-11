// Mock data for AgriSense - Intelligent Crop Decision Platform

export const initialUser = {
  id: "user-101",
  name: "Chathuri",
  email: "farmer@agrisense.demo",
  phone: "+94 77 123 4567",
  location: "Kandy, Sri Lanka",
  role: "Farmer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
  memberSince: "January 2024",
  farmCount: 3,
  notificationsEnabled: true,
  weatherAlerts: true
};

export const initialFarms = [
  {
    id: "farm-1",
    name: "Green Valley Farm",
    location: "Kandy",
    area: 3,
    areaUnit: "Acres",
    primaryCrop: "Rice",
    soilType: "Loamy",
    status: "Active",
    createdDate: "2024-01-15",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    notes: "Main paddy parcel along the hillside terrace with natural drainage.",
    currentConditions: {
      temperature: 27,
      humidity: 82,
      soilMoisture: 38,
      soilPh: 6.2,
      nitrogen: 90,
      phosphorus: 42,
      potassium: 43,
      rainfall: 120
    },
    healthScore: 87,
    healthStatus: "Excellent",
    healthMessage: "Your crop conditions are currently healthy."
  },
  {
    id: "farm-2",
    name: "Sunny Fields",
    location: "Matale",
    area: 2,
    areaUnit: "Acres",
    primaryCrop: "Tomato",
    soilType: "Clay",
    status: "Active",
    createdDate: "2024-02-10",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    notes: "Vegetable nursery and drip-irrigated tomato field.",
    currentConditions: {
      temperature: 29,
      humidity: 76,
      soilMoisture: 32,
      soilPh: 6.5,
      nitrogen: 80,
      phosphorus: 50,
      potassium: 45,
      rainfall: 85
    },
    healthScore: 82,
    healthStatus: "Good",
    healthMessage: "Soil moisture is slightly declining. Monitor irrigation schedule."
  },
  {
    id: "farm-3",
    name: "River Side Farm",
    location: "Kurunegala",
    area: 5,
    areaUnit: "Acres",
    primaryCrop: "Maize",
    soilType: "Sandy",
    status: "Active",
    createdDate: "2024-03-01",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    notes: "Alluvial riverbank plot with fast drainage and high sun exposure.",
    currentConditions: {
      temperature: 31,
      humidity: 70,
      soilMoisture: 25,
      soilPh: 5.8,
      nitrogen: 70,
      phosphorus: 38,
      potassium: 40,
      rainfall: 65
    },
    healthScore: 78,
    healthStatus: "Moderate",
    healthMessage: "High temperature and low soil moisture observed."
  }
];

export const weatherForecast5Day = [
  { day: "Monday", date: "Oct 6", temp: 29, tempMin: 22, condition: "Sunny", icon: "Sun", rainChance: 10, rainfall: "0 mm" },
  { day: "Tuesday", date: "Oct 7", temp: 30, tempMin: 23, condition: "Partly Cloudy", icon: "CloudSun", rainChance: 25, rainfall: "2 mm" },
  { day: "Wednesday", date: "Oct 8", temp: 27, tempMin: 21, condition: "Rain", icon: "CloudRain", rainChance: 85, rainfall: "18 mm" },
  { day: "Thursday", date: "Oct 9", temp: 26, tempMin: 20, condition: "Rain", icon: "CloudRain", rainChance: 70, rainfall: "12 mm" },
  { day: "Friday", date: "Oct 10", temp: 30, tempMin: 22, condition: "Sunny", icon: "Sun", rainChance: 15, rainfall: "1 mm" }
];

export const currentWeatherDetails = {
  temperature: 27,
  condition: "Partly Cloudy",
  summary: "Gentle breeze with moderate cloud cover",
  humidity: 82,
  windSpeed: 8,
  windDirection: "ENE",
  rainfall: 2,
  pressure: 1012,
  uvIndex: "6 (Moderate)",
  visibility: "10 km",
  dewPoint: "23°C",
  sunrise: "06:02 AM",
  sunset: "06:08 PM",
  hourly: [
    { time: "06:00", temp: 23, condition: "Partly Cloudy", rain: 5 },
    { time: "09:00", temp: 25, condition: "Sunny", rain: 10 },
    { time: "12:00", temp: 29, condition: "Partly Cloudy", rain: 15 },
    { time: "15:00", temp: 28, condition: "Cloudy", rain: 35 },
    { time: "18:00", temp: 26, condition: "Light Rain", rain: 60 },
    { time: "21:00", temp: 24, condition: "Overcast", rain: 40 }
  ]
};

export const initialAlerts = [
  {
    id: "alert-1",
    title: "Heavy Rainfall Warning",
    description: "18 mm of rainfall is expected tomorrow. Consider delaying irrigation.",
    recommendation: "Hold off on sprinkler/flood irrigation for the next 24 to 36 hours to prevent waterlogging and fertilizer leaching.",
    severity: "High",
    category: "Weather Risk",
    date: "Today, 08:30 AM",
    farmId: "farm-1",
    farmName: "Green Valley Farm",
    isRead: false
  },
  {
    id: "alert-2",
    title: "Fungal Disease Risk",
    description: "High humidity and warm temperatures may create favorable conditions for fungal disease development.",
    recommendation: "Ensure proper field aeration and inspect lower leaves of Rice for early blast or sheath blight symptoms.",
    severity: "Medium",
    category: "Disease Risk",
    date: "Yesterday, 04:15 PM",
    farmId: "farm-1",
    farmName: "Green Valley Farm",
    isRead: false
  },
  {
    id: "alert-3",
    title: "Heat Warning",
    description: "Temperature may exceed 35°C during the next two days.",
    recommendation: "Consider midday micro-spraying or mulching to mitigate soil moisture evaporation and heat stress.",
    severity: "Medium",
    category: "Weather Risk",
    date: "Yesterday, 11:00 AM",
    farmId: "farm-3",
    farmName: "River Side Farm",
    isRead: true
  },
  {
    id: "alert-4",
    title: "Soil Conditions Good",
    description: "Current soil conditions are suitable for your selected crop.",
    recommendation: "Nutrient levels and pH (6.2) are well aligned for vegetative development.",
    severity: "Low",
    category: "Soil Risk",
    date: "2 days ago",
    farmId: "farm-1",
    farmName: "Green Valley Farm",
    isRead: true
  },
  {
    id: "alert-5",
    title: "Moisture Depletion Warning",
    description: "Soil moisture dropped to 25% in sandy plot.",
    recommendation: "Light irrigation cycle recommended during early morning hours.",
    severity: "Medium",
    category: "Soil Risk",
    date: "3 days ago",
    farmId: "farm-3",
    farmName: "River Side Farm",
    isRead: true
  },
  {
    id: "alert-6",
    title: "Stem Borer Risk Index High",
    description: "Warm weather coupled with recent vegetative growth elevates pest likelihood.",
    recommendation: "Deploy pheromone traps and inspect field borders.",
    severity: "High",
    category: "Crop Risk",
    date: "4 days ago",
    farmId: "farm-2",
    farmName: "Sunny Fields",
    isRead: true
  }
];

export const initialNotifications = [
  {
    id: "notif-1",
    title: "Heavy rainfall expected tomorrow",
    description: "Rainfall forecast for Green Valley Farm (18 mm). Delay irrigation recommended.",
    time: "10 mins ago",
    isRead: false,
    type: "warning",
    link: "/alerts"
  },
  {
    id: "notif-2",
    title: "New crop recommendation available",
    description: "Evaluation completed for Green Valley Farm with 91% match for Rice.",
    time: "1 hour ago",
    isRead: false,
    type: "info",
    link: "/crop-recommendation"
  },
  {
    id: "notif-3",
    title: "Your farm analysis has been completed",
    description: "Soil & climate parameters successfully processed through decision engine.",
    time: "3 hours ago",
    isRead: false,
    type: "success",
    link: "/analytics"
  },
  {
    id: "notif-4",
    title: "High humidity detected",
    description: "Humidity exceeded 82% at Kandy station. Monitor disease vulnerability.",
    time: "Yesterday",
    isRead: true,
    type: "warning",
    link: "/alerts"
  }
];

export const defaultCropRecommendation = {
  bestMatch: {
    crop: "Rice",
    score: 91,
    confidence: "High",
    icon: "Wheat",
    description: "Recommended based on high soil moisture retention, sub-tropical temperature range, and consistent precipitation patterns.",
    why: [
      "Suitable soil pH level (6.2 falls within the ideal 5.5 - 6.5 bracket)",
      "High humidity compatibility (82% creates optimal transpiration balance)",
      "Appropriate rainfall level (120 mm provides favorable seasonal base)",
      "Good NPK nutrient balance (Nitrogen 90, Phosphorus 42, Potassium 43 kg/ha)"
    ],
    growthCycle: "115 - 130 days",
    waterRequirement: "High (Flooded / Intermittent)",
    optimalSoil: "Loamy to Clayey"
  },
  otherSuitableCrops: [
    { crop: "Banana", match: 74, reason: "Tolerates high moisture; requires moderate potassium enrichment." },
    { crop: "Maize", match: 48, reason: "Requires lower soil moisture; risk of root saturation if prolonged rain persists." },
    { crop: "Cotton", match: 32, reason: "Rainfall level is excessively high for optimal boll development." }
  ],
  timestamp: "2024-10-05T10:30:00Z"
};

export const defaultIrrigationAdvisor = {
  status: "Delay Irrigation",
  statusType: "delay", // delay, recommended, warning
  badgeColor: "amber",
  headline: "Delay Irrigation Recommended",
  explanation: "Significant rainfall (approx. 18 mm) is expected within the next 24 to 36 hours. Current soil moisture is at 38%, which remains within the safe threshold.",
  keyFactors: [
    { label: "Soil Moisture", value: "38%", status: "Sufficient", state: "good" },
    { label: "Rain Probability", value: "85%", status: "High Chance", state: "warning" },
    { label: "Temperature", value: "27°C", status: "Moderate", state: "neutral" },
    { label: "Expected Rainfall", value: "18 mm", status: "Substantial", state: "info" }
  ],
  actionItems: [
    "Pause planned sprinkler/furrow irrigation for the next 24 hours.",
    "Verify farm drainage channels to prevent water accumulation in lower furrows.",
    "Re-evaluate soil moisture in 48 hours post-rainfall."
  ]
};

export const analyticsTrends = {
  last7Days: [
    { date: "Mon", temp: 28, humidity: 79, soilMoisture: 35, rainfall: 4 },
    { date: "Tue", temp: 29, humidity: 77, soilMoisture: 33, rainfall: 0 },
    { date: "Wed", temp: 27, humidity: 84, soilMoisture: 42, rainfall: 22 },
    { date: "Thu", temp: 26, humidity: 82, soilMoisture: 40, rainfall: 15 },
    { date: "Fri", temp: 28, humidity: 80, soilMoisture: 38, rainfall: 8 },
    { date: "Sat", temp: 29, humidity: 78, soilMoisture: 36, rainfall: 2 },
    { date: "Sun", temp: 27, humidity: 82, soilMoisture: 38, rainfall: 12 }
  ],
  last30Days: [
    { date: "Week 1", temp: 27.5, humidity: 81, soilMoisture: 36, rainfall: 42 },
    { date: "Week 2", temp: 28.2, humidity: 78, soilMoisture: 34, rainfall: 18 },
    { date: "Week 3", temp: 29.1, humidity: 75, soilMoisture: 31, rainfall: 12 },
    { date: "Week 4", temp: 27.1, humidity: 82, soilMoisture: 39, rainfall: 48 }
  ],
  last3Months: [
    { date: "Month 1 (Aug)", temp: 28.5, humidity: 74, soilMoisture: 32, rainfall: 85 },
    { date: "Month 2 (Sep)", temp: 27.8, humidity: 79, soilMoisture: 37, rainfall: 145 },
    { date: "Month 3 (Oct)", temp: 27.2, humidity: 82, soilMoisture: 38, rainfall: 120 }
  ],
  riskDistribution: [
    { name: "Weather Risk", count: 8, color: "#0EA5E9" },
    { name: "Disease Risk", count: 5, color: "#F59E0B" },
    { name: "Soil Risk", count: 4, color: "#10B981" },
    { name: "Crop Pest Risk", count: 3, color: "#EF4444" }
  ],
  recommendationHistory: [
    { crop: "Rice", score: 91, date: "Oct 2024", farm: "Green Valley Farm" },
    { crop: "Tomato", score: 86, date: "Sep 2024", farm: "Sunny Fields" },
    { crop: "Maize", score: 82, date: "Aug 2024", farm: "River Side Farm" },
    { crop: "Chili Pepper", score: 78, date: "Jul 2024", farm: "Sunny Fields" },
    { crop: "Banana", score: 74, date: "Jun 2024", farm: "Green Valley Farm" }
  ]
};
