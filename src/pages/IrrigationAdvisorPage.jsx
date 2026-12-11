import React, { useState, useEffect } from 'react';
import {
  Droplets,
  Layers,
  Sprout,
  Thermometer,
  CloudRain,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Info,
  Calendar,
  RotateCcw
} from 'lucide-react';
import { useFarm } from '../context/FarmContext';
import { useNotification } from '../context/NotificationContext';
import { recommendationService } from '../services/recommendationService';
import PageHeader from '../components/common/PageHeader';
import FormInput from '../components/common/FormInput';
import SelectInput from '../components/common/SelectInput';
import Badge from '../components/common/Badge';

export const IrrigationAdvisorPage = () => {
  const { farms, selectedFarm } = useFarm();
  const { showToast } = useNotification();

  const [formData, setFormData] = useState({
    farmId: selectedFarm?.id || '',
    crop: selectedFarm?.primaryCrop || 'Rice',
    soilMoisture: 38,
    growthStage: 'Vegetative',
    temperature: 27,
    humidity: 82,
    expectedRainfall: 18,
    rainProbability: 85
  });

  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);

  const growthStages = [
    { value: 'Vegetative', label: 'Vegetative Stage (Active canopy growth)' },
    { value: 'Flowering', label: 'Flowering Stage (Critical water demand)' },
    { value: 'Yield Formation', label: 'Yield Formation / Grain Filling' },
    { value: 'Ripening', label: 'Ripening / Pre-Harvest' },
  ];

  // Update defaults on farm change
  useEffect(() => {
    if (selectedFarm) {
      const cond = selectedFarm.currentConditions || {};
      setFormData((prev) => ({
        ...prev,
        farmId: selectedFarm.id,
        crop: selectedFarm.primaryCrop,
        soilMoisture: cond.soilMoisture || 38,
        temperature: cond.temperature || 27,
        humidity: cond.humidity || 82,
        expectedRainfall: 18,
        rainProbability: 85
      }));
    }
  }, [selectedFarm]);

  // Initial advice calculation
  useEffect(() => {
    const fetchInitial = async () => {
      const initial = await recommendationService.getIrrigationAdvice({
        soilMoisture: 38,
        rainProbability: 85,
        expectedRainfall: 18,
        temperature: 27
      });
      setAdvice(initial);
    };
    fetchInitial();
  }, []);

  const handleFarmSelect = (e) => {
    const fId = e.target.value;
    const found = farms.find((f) => f.id === fId);
    if (found) {
      const cond = found.currentConditions || {};
      setFormData((prev) => ({
        ...prev,
        farmId: found.id,
        crop: found.primaryCrop,
        soilMoisture: cond.soilMoisture || 32,
        temperature: cond.temperature || 28,
        humidity: cond.humidity || 75
      }));
    }
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await recommendationService.getIrrigationAdvice(formData);
      setAdvice(res);
      showToast('Irrigation advisory evaluated successfully.', 'success');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="Irrigation Advisor"
        subtitle="Get smart irrigation guidance based on real-time soil moisture and 24-hour weather precipitation probabilities."
        badge={
          <Badge variant="info" size="sm">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            <span>Water Optimization</span>
          </Badge>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Advisor Inputs (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-card">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-gray-900 font-display">
                Irrigation Parameters
              </h2>
              <p className="text-xs text-gray-500">
                Moisture probe and atmospheric variables
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFormData({
                  farmId: selectedFarm?.id || '',
                  crop: selectedFarm?.primaryCrop || 'Rice',
                  soilMoisture: 38,
                  growthStage: 'Vegetative',
                  temperature: 27,
                  humidity: 82,
                  expectedRainfall: 18,
                  rainProbability: 85
                });
              }}
              title="Reset fields"
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4">
            <SelectInput
              id="farmId"
              label="Farm"
              icon={Layers}
              value={formData.farmId}
              onChange={handleFarmSelect}
              options={farms.map((f) => ({
                value: f.id,
                label: `${f.name} (${f.primaryCrop})`
              }))}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormInput
                id="crop"
                label="Crop Type"
                icon={Sprout}
                value={formData.crop}
                onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                required
              />

              <FormInput
                id="soilMoisture"
                label="Soil Moisture"
                type="number"
                unit="%"
                min="0"
                max="100"
                icon={Droplets}
                value={formData.soilMoisture}
                onChange={(e) => setFormData({ ...formData, soilMoisture: Number(e.target.value) })}
                required
              />
            </div>

            <SelectInput
              id="growthStage"
              label="Growth Stage"
              icon={Calendar}
              value={formData.growthStage}
              onChange={(e) => setFormData({ ...formData, growthStage: e.target.value })}
              options={growthStages}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormInput
                id="temperature"
                label="Temperature"
                type="number"
                unit="°C"
                icon={Thermometer}
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: Number(e.target.value) })}
                required
              />

              <FormInput
                id="humidity"
                label="Humidity"
                type="number"
                unit="%"
                min="0"
                max="100"
                icon={Droplets}
                value={formData.humidity}
                onChange={(e) => setFormData({ ...formData, humidity: Number(e.target.value) })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormInput
                id="expectedRainfall"
                label="Expected Rain"
                type="number"
                unit="mm"
                icon={CloudRain}
                value={formData.expectedRainfall}
                onChange={(e) => setFormData({ ...formData, expectedRainfall: Number(e.target.value) })}
                required
              />

              <FormInput
                id="rainProbability"
                label="Rain Probability"
                type="number"
                unit="%"
                min="0"
                max="100"
                icon={CloudRain}
                value={formData.rainProbability}
                onChange={(e) => setFormData({ ...formData, rainProbability: Number(e.target.value) })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-98 rounded-2xl shadow-md transition-all duration-200 disabled:opacity-70 mt-2"
            >
              {loading ? (
                <span>Evaluating Decision Rules...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Get Recommendation</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Advisory Results (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {advice && (
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-card space-y-6">
              {/* Decision Header */}
              <div
                className={`p-6 rounded-3xl border ${
                  advice.statusType === 'delay'
                    ? 'bg-amber-50/70 border-amber-200/80 text-amber-950'
                    : advice.statusType === 'recommended'
                    ? 'bg-sky-50/70 border-sky-200/80 text-sky-950'
                    : 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant={
                      advice.statusType === 'delay'
                        ? 'warning'
                        : advice.statusType === 'recommended'
                        ? 'info'
                        : 'success'
                    }
                    size="sm"
                  >
                    {advice.headline}
                  </Badge>
                  <span className="text-xs text-gray-500 font-medium">
                    24h Forecast Horizon
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
                  Status: {advice.status}
                </h3>

                <p className="text-sm mt-2 leading-relaxed opacity-90">
                  {advice.explanation}
                </p>
              </div>

              {/* Key Contributing Factors */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 font-display mb-3">
                  Key Influencing Factors
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {advice.keyFactors.map((factor, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 text-center"
                    >
                      <span className="text-[11px] font-bold uppercase text-gray-400 block tracking-wider">
                        {factor.label}
                      </span>
                      <span className="text-lg font-extrabold text-gray-900 font-display block mt-0.5">
                        {factor.value}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${
                          factor.state === 'warning'
                            ? 'bg-amber-100 text-amber-800'
                            : factor.state === 'good'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {factor.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Action Items */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-gray-900 font-display flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Recommended Farmer Action Plan</span>
                </h4>

                <div className="space-y-2">
                  {advice.actionItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F9FAF9] border border-gray-100 text-xs sm:text-sm text-gray-700"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-[11px] text-gray-500 flex items-center gap-2">
                <Info className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span>
                  Decision support estimations are generated based on mathematical crop water stress indices and weather projections.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IrrigationAdvisorPage;
