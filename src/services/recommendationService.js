import api from './api';
import { defaultCropRecommendation, defaultIrrigationAdvisor } from '../data/mockData';

const SAVED_RECS_KEY = 'agrisense_saved_recommendations';

export const recommendationService = {
  /**
   * Run Crop Recommendation ML Model (Simulated)
   * Evaluates N, P, K, pH, Temperature, Humidity, Rainfall
   */
  async analyzeCropRecommendation(inputs) {
    // 1 second ML processing simulation
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // FastAPI: const res = await api.post('/recommendations/crop', inputs); return res.data;

    const N = Number(inputs.nitrogen) || 90;
    const P = Number(inputs.phosphorus) || 42;
    const K = Number(inputs.potassium) || 43;
    const pH = Number(inputs.soilPh) || 6.2;
    const temp = Number(inputs.temperature) || 27;
    const humidity = Number(inputs.humidity) || 82;
    const rainfall = Number(inputs.rainfall) || 120;

    // Decision support logic based on agro-climatic clusters
    let bestCrop = "Rice";
    let score = 91;
    let otherCrops = [
      { crop: "Banana", match: 74, reason: "Tolerates high moisture; requires moderate potassium enrichment." },
      { crop: "Maize", match: 48, reason: "Requires lower soil moisture; risk of root saturation if prolonged rain persists." },
      { crop: "Cotton", match: 32, reason: "Rainfall level is excessively high for optimal boll development." }
    ];

    if (rainfall < 80 && humidity < 75 && temp >= 28) {
      bestCrop = "Maize";
      score = 88;
      otherCrops = [
        { crop: "Sorghum", match: 81, reason: "Excellent drought resilience under moderate rainfall." },
        { crop: "Tomato", match: 72, reason: "Requires structured irrigation and well-drained soil." },
        { crop: "Rice", match: 41, reason: "Insufficient natural precipitation for flood conditions." }
      ];
    } else if (pH >= 6.0 && pH <= 6.8 && temp <= 30 && rainfall >= 70 && rainfall <= 110) {
      bestCrop = "Tomato";
      score = 89;
      otherCrops = [
        { crop: "Chili Pepper", match: 83, reason: "Similar temperature tolerance and nutrient profile." },
        { crop: "Eggplant", match: 76, reason: "Thrives in loamy to sandy clay with steady moisture." },
        { crop: "Rice", match: 62, reason: "Moisture profile acceptable but drainage preference differs." }
      ];
    } else if (temp > 30 && rainfall < 60) {
      bestCrop = "Chickpea";
      score = 86;
      otherCrops = [
        { crop: "Mungbean", match: 80, reason: "Short maturity cycle well suited for dry spells." },
        { crop: "Maize", match: 65, reason: "Requires supplementary irrigation during flowering." },
        { crop: "Rice", match: 28, reason: "High risk of water deficit without irrigation." }
      ];
    }

    const whyFactors = [
      `Suitable soil pH level (${pH.toFixed(1)} is within the recommended threshold)`,
      `Favorable humidity profile (${humidity}% promotes balanced transpiration)`,
      `Appropriate precipitation level (~${rainfall} mm aligns with crop water requirements)`,
      `Balanced NPK nutrient ratio (N: ${N}, P: ${P}, K: ${K} kg/ha)`
    ];

    return {
      id: `rec-${Date.now()}`,
      bestMatch: {
        crop: bestCrop,
        score,
        confidence: "High",
        description: `Recommended based on local soil pH (${pH}), ambient temperature (${temp}°C), and moisture parameters.`,
        why: whyFactors,
        growthCycle: "110 - 130 days",
        waterRequirement: rainfall > 100 ? "High (Sufficiently met by precipitation)" : "Moderate",
        optimalSoil: pH > 6.5 ? "Loamy to Sandy" : "Loamy to Clay"
      },
      otherSuitableCrops: otherCrops,
      modelConfidence: "High",
      timestamp: new Date().toISOString(),
      farmName: inputs.farmName || "Selected Farm",
      inputs
    };
  },

  /**
   * Run Irrigation Advisory Decision Engine
   */
  async getIrrigationAdvice(inputs) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    // FastAPI: const res = await api.post('/recommendations/irrigation', inputs); return res.data;

    const moisture = Number(inputs.soilMoisture) || 38;
    const rainProb = Number(inputs.rainProbability) || 85;
    const rainfall = Number(inputs.expectedRainfall) || 18;
    const temp = Number(inputs.temperature) || 27;

    // Decision Logic
    if (rainfall >= 12 || rainProb >= 65 || moisture >= 45) {
      return {
        status: "Delay Irrigation",
        statusType: "delay",
        badgeColor: "amber",
        headline: "Delay Irrigation Recommended",
        explanation: `Significant rainfall (~${rainfall} mm with ${rainProb}% likelihood) is anticipated within the next 24 to 36 hours. Current soil moisture is at ${moisture}%, which remains within the safe root zone threshold.`,
        keyFactors: [
          { label: "Soil Moisture", value: `${moisture}%`, status: moisture > 40 ? "Optimal / Moist" : "Adequate", state: "good" },
          { label: "Rain Probability", value: `${rainProb}%`, status: "High Chance", state: "warning" },
          { label: "Temperature", value: `${temp}°C`, status: temp > 30 ? "High" : "Moderate", state: "neutral" },
          { label: "Expected Rainfall", value: `${rainfall} mm`, status: "Substantial", state: "info" }
        ],
        actionItems: [
          "Pause scheduled drip/sprinkler runs for the next 24 hours.",
          "Check field outlets and drain channels to prevent localized waterlogging.",
          "Perform a visual soil probe test 24 hours following the precipitation event."
        ]
      };
    } else if (moisture <= 30 && rainProb < 40) {
      return {
        status: "Irrigation Recommended",
        statusType: "recommended",
        badgeColor: "blue",
        headline: "Irrigation Recommended",
        explanation: `Soil moisture (${moisture}%) has dropped below the preferred target threshold for the vegetative/fruiting stage. With only ${rainProb}% rain probability and ${rainfall} mm expected precipitation, natural recharge is insufficient.`,
        keyFactors: [
          { label: "Soil Moisture", value: `${moisture}%`, status: "Low", state: "warning" },
          { label: "Rain Probability", value: `${rainProb}%`, status: "Low Chance", state: "neutral" },
          { label: "Temperature", value: `${temp}°C`, status: temp > 30 ? "Elevated" : "Moderate", state: "neutral" },
          { label: "Expected Rainfall", value: `${rainfall} mm`, status: "Negligible", state: "info" }
        ],
        actionItems: [
          "Initiate deep root-zone irrigation of approximately 15 - 20 mm.",
          "Target early morning (05:30 - 08:00 AM) or dusk to minimize evaporation losses.",
          "Monitor tensiometer / soil probe after 6 hours to confirm adequate penetration."
        ]
      };
    } else {
      return {
        status: "Normal Schedule",
        statusType: "normal",
        badgeColor: "emerald",
        headline: "Maintain Regular Cycle",
        explanation: `Soil moisture (${moisture}%) is balanced. Weather conditions remain stable with ${temp}°C and low immediate moisture stress.`,
        keyFactors: [
          { label: "Soil Moisture", value: `${moisture}%`, status: "Balanced", state: "good" },
          { label: "Rain Probability", value: `${rainProb}%`, status: "Moderate", state: "neutral" },
          { label: "Temperature", value: `${temp}°C`, status: "Normal", state: "neutral" },
          { label: "Expected Rainfall", value: `${rainfall} mm`, status: "Light", state: "info" }
        ],
        actionItems: [
          "Continue standard moisture monitoring protocol.",
          "Check soil moisture levels again in 24 hours.",
          "Inspect drip emitters for uniform water delivery."
        ]
      };
    }
  },

  /**
   * Save a generated recommendation to localStorage
   */
  saveRecommendation(rec) {
    const raw = localStorage.getItem(SAVED_RECS_KEY);
    let list = [];
    if (raw) {
      try { list = JSON.parse(raw); } catch (e) { list = []; }
    }
    const updated = [rec, ...list];
    localStorage.setItem(SAVED_RECS_KEY, JSON.stringify(updated));
    return true;
  },

  /**
   * Get all saved recommendations
   */
  getSavedRecommendations() {
    const raw = localStorage.getItem(SAVED_RECS_KEY);
    if (!raw) return [defaultCropRecommendation];
    try {
      return JSON.parse(raw);
    } catch {
      return [defaultCropRecommendation];
    }
  }
};
