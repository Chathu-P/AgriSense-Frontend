import React, { useState, useEffect } from 'react';
import {
  Sprout,
  Cpu,
  Layers,
  Thermometer,
  Droplets,
  CloudRain,
  Activity,
  CheckCircle2,
  BookmarkCheck,
  RotateCcw,
  Sparkles,
  Info,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useFarm } from '../context/FarmContext';
import { useNotification } from '../context/NotificationContext';
import { recommendationService } from '../services/recommendationService';
import PageHeader from '../components/common/PageHeader';
import FormInput from '../components/common/FormInput';
import SelectInput from '../components/common/SelectInput';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';

export const CropRecommendationPage = () => {
  const { farms, selectedFarm } = useFarm();
  const { showToast } = useNotification();

  const [formData, setFormData] = useState({
    farmId: selectedFarm?.id || '',
    farmName: selectedFarm?.name || 'Green Valley Farm',
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    soilPh: 6.2,
    temperature: 27,
    humidity: 82,
    rainfall: 120
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Update defaults when active farm changes
  useEffect(() => {
    if (selectedFarm) {
      const cond = selectedFarm.currentConditions || {};
      setFormData((prev) => ({
        ...prev,
        farmId: selectedFarm.id,
        farmName: selectedFarm.name,
        nitrogen: cond.nitrogen || 90,
        phosphorus: cond.phosphorus || 42,
        potassium: cond.potassium || 43,
        soilPh: cond.soilPh || 6.2,
        temperature: cond.temperature || 27,
        humidity: cond.humidity || 82,
        rainfall: cond.rainfall || 120
      }));
    }
  }, [selectedFarm]);

  // Initial load recommendation
  useEffect(() => {
    const loadInitial = async () => {
      const initial = await recommendationService.analyzeCropRecommendation({
        farmName: selectedFarm?.name || 'Green Valley Farm',
        nitrogen: 90,
        phosphorus: 42,
        potassium: 43,
        soilPh: 6.2,
        temperature: 27,
        humidity: 82,
        rainfall: 120
      });
      setResult(initial);
    };
    loadInitial();
  }, []);

  const handleFarmSelect = (e) => {
    const fId = e.target.value;
    const found = farms.find((f) => f.id === fId);
    if (found) {
      const cond = found.currentConditions || {};
      setFormData({
        farmId: found.id,
        farmName: found.name,
        nitrogen: cond.nitrogen || 80,
        phosphorus: cond.phosphorus || 45,
        potassium: cond.potassium || 40,
        soilPh: cond.soilPh || 6.5,
        temperature: cond.temperature || 28,
        humidity: cond.humidity || 75,
        rainfall: cond.rainfall || 90
      });
    }
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setValidationError('');

    // Validations
    if (formData.nitrogen < 0 || formData.nitrogen > 250) {
      setValidationError('Nitrogen (N) should be between 0 and 250 kg/ha.');
      return;
    }
    if (formData.phosphorus < 0 || formData.phosphorus > 200) {
      setValidationError('Phosphorus (P) should be between 0 and 200 kg/ha.');
      return;
    }
    if (formData.potassium < 0 || formData.potassium > 250) {
      setValidationError('Potassium (K) should be between 0 and 250 kg/ha.');
      return;
    }
    if (formData.soilPh < 3.5 || formData.soilPh > 9.5) {
      setValidationError('Soil pH must be between 3.5 and 9.5.');
      return;
    }
    if (formData.temperature < 5 || formData.temperature > 55) {
      setValidationError('Temperature should be within 5°C - 55°C.');
      return;
    }
    if (formData.humidity < 10 || formData.humidity > 100) {
      setValidationError('Humidity should be between 10% and 100%.');
      return;
    }
    if (formData.rainfall < 0 || formData.rainfall > 600) {
      setValidationError('Rainfall should be within 0 - 600 mm.');
      return;
    }

    try {
      setAnalyzing(true);
      setSavedSuccess(false);
      const res = await recommendationService.analyzeCropRecommendation(formData);
      setResult(res);
      showToast('Analysis completed. Recommendations updated.', 'success');
    } catch (err) {
      setValidationError(err.message || 'Analysis failed.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveRecommendation = () => {
    if (result) {
      recommendationService.saveRecommendation(result);
      setSavedSuccess(true);
      showToast('Recommendation saved successfully.', 'success');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="Crop Recommendation"
        subtitle="Find crops that are best suited to your farm conditions based on soil chemistry, nutrients, and microclimate telemetry."
        badge={
          <Badge variant="primary" size="sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Decision Engine</span>
          </Badge>
        }
      />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Input Form (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-card">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-gray-900 font-display">
                Farm Conditions Input
              </h2>
              <p className="text-xs text-gray-500">
                Provide latest soil test & local climate readings
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFormData({
                  farmId: selectedFarm?.id || '',
                  farmName: selectedFarm?.name || 'Green Valley Farm',
                  nitrogen: 90,
                  phosphorus: 42,
                  potassium: 43,
                  soilPh: 6.2,
                  temperature: 27,
                  humidity: 82,
                  rainfall: 120
                });
              }}
              title="Reset to defaults"
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {validationError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <form onSubmit={handleAnalyze} className="space-y-4">
            {/* Farm Selector */}
            <SelectInput
              id="farmSelector"
              label="Selected Farm"
              icon={Layers}
              value={formData.farmId}
              onChange={handleFarmSelect}
              options={farms.map((f) => ({
                value: f.id,
                label: `${f.name} (${f.location})`
              }))}
            />

            {/* Nutrients: N, P, K */}
            <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100/60 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                Primary Soil Nutrients (NPK)
              </span>

              <div className="grid grid-cols-3 gap-2.5">
                <FormInput
                  id="nitrogen"
                  label="Nitrogen (N)"
                  type="number"
                  min="0"
                  max="250"
                  unit="kg/ha"
                  value={formData.nitrogen}
                  onChange={(e) => setFormData({ ...formData, nitrogen: Number(e.target.value) })}
                  required
                />
                <FormInput
                  id="phosphorus"
                  label="Phosphorus (P)"
                  type="number"
                  min="0"
                  max="200"
                  unit="kg/ha"
                  value={formData.phosphorus}
                  onChange={(e) => setFormData({ ...formData, phosphorus: Number(e.target.value) })}
                  required
                />
                <FormInput
                  id="potassium"
                  label="Potassium (K)"
                  type="number"
                  min="0"
                  max="250"
                  unit="kg/ha"
                  value={formData.potassium}
                  onChange={(e) => setFormData({ ...formData, potassium: Number(e.target.value) })}
                  required
                />
              </div>
            </div>

            {/* Soil pH & Temperature */}
            <div className="grid grid-cols-2 gap-3">
              <FormInput
                id="soilPh"
                label="Soil pH"
                type="number"
                step="0.1"
                min="3.5"
                max="9.5"
                icon={Activity}
                value={formData.soilPh}
                onChange={(e) => setFormData({ ...formData, soilPh: Number(e.target.value) })}
                required
              />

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
            </div>

            {/* Humidity & Rainfall */}
            <div className="grid grid-cols-2 gap-3">
              <FormInput
                id="humidity"
                label="Humidity"
                type="number"
                unit="%"
                icon={Droplets}
                value={formData.humidity}
                onChange={(e) => setFormData({ ...formData, humidity: Number(e.target.value) })}
                required
              />

              <FormInput
                id="rainfall"
                label="Expected Rainfall"
                type="number"
                unit="mm"
                icon={CloudRain}
                value={formData.rainfall}
                onChange={(e) => setFormData({ ...formData, rainfall: Number(e.target.value) })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={analyzing}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-98 rounded-2xl shadow-md transition-all duration-200 disabled:opacity-70 mt-2"
            >
              {analyzing ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>Analyzing Farm Conditions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Analyze Farm Conditions</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Recommendation Results (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {result && (
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-card space-y-6">
              {/* Header with Best Match & Model Confidence */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Recommendation Results
                    </span>
                    <span className="text-xs text-gray-400">
                      Evaluated for {result.farmName}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display">
                    Best Match: <span className="text-emerald-700">{result.bestMatch.crop}</span>
                  </h3>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs font-bold text-gray-500 block">Model Confidence</span>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 inline-block mt-0.5">
                    {result.modelConfidence} Confidence
                  </span>
                </div>
              </div>

              {/* Match Score & Progress Bar */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50/80 via-emerald-50/40 to-white border border-emerald-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-500 block">Suitability Match Score</span>
                      <span className="text-2xl font-extrabold text-gray-900 font-display">
                        {result.bestMatch.score}%
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-emerald-700 bg-white px-3 py-1 rounded-xl shadow-2xs border border-emerald-200">
                    Highest Ranked Crop
                  </span>
                </div>

                <ProgressBar
                  value={result.bestMatch.score}
                  variant="emerald"
                  height="h-3"
                />

                <p className="text-xs sm:text-sm text-gray-600 pt-1">
                  {result.bestMatch.description}
                </p>
              </div>

              {/* Why Rice? (Factors list) */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-gray-900 font-display flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Why {result.bestMatch.crop}?</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {result.bestMatch.why.map((reason, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-[#F9FAF9] border border-gray-100 text-xs text-gray-700 flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crop Specs Highlights */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-gray-50/70 border border-gray-100 text-center text-xs">
                <div>
                  <span className="text-gray-400 block font-medium">Growth Cycle</span>
                  <span className="font-bold text-gray-800 mt-0.5 block">{result.bestMatch.growthCycle}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Water Requirement</span>
                  <span className="font-bold text-gray-800 mt-0.5 block">{result.bestMatch.waterRequirement}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Optimal Soil</span>
                  <span className="font-bold text-gray-800 mt-0.5 block">{result.bestMatch.optimalSoil}</span>
                </div>
              </div>

              {/* Other Suitable Crops */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-gray-900 font-display">
                  Other Suitable Crops
                </h4>

                <div className="space-y-2.5">
                  {result.otherSuitableCrops.map((other) => (
                    <div
                      key={other.crop}
                      className="p-3.5 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5 text-xs">
                        <span className="font-bold text-gray-900">{other.crop}</span>
                        <span className="font-bold text-gray-600">{other.match}% Match</span>
                      </div>
                      <ProgressBar
                        value={other.match}
                        variant={other.match > 70 ? 'emerald' : other.match > 45 ? 'amber' : 'info'}
                        height="h-2"
                      />
                      <p className="text-[11px] text-gray-500 mt-1.5">
                        {other.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action: Save Recommendation */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-[11px] text-gray-400">
                  Decision support estimates • Not a legal harvest guarantee
                </span>

                <button
                  type="button"
                  onClick={handleSaveRecommendation}
                  disabled={savedSuccess}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-agri-800 bg-agri-50 hover:bg-agri-100 active:scale-95 rounded-xl border border-agri-200/60 transition-all duration-200 disabled:opacity-60"
                >
                  <BookmarkCheck className="w-4 h-4 text-emerald-600" />
                  <span>{savedSuccess ? 'Recommendation Saved!' : 'Save Recommendation'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommendationPage;
