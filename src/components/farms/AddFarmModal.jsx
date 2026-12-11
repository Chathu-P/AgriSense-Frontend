import React, { useEffect, useRef, useState } from 'react';
import Modal from '../common/Modal';
import FormInput from '../common/FormInput';
import SelectInput from '../common/SelectInput';
import { useFarm } from '../../context/FarmContext';
import { useNotification } from '../../context/NotificationContext';
import FarmLocationInput from './FarmLocationInput';
import { Maximize2, Sprout, Layers, ImagePlus, X } from 'lucide-react';

export const AddFarmModal = ({ isOpen, onClose }) => {
  const { addFarm } = useFarm();
  const { showToast } = useNotification();

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    latitude: null,
    longitude: null,
    area: '3',
    areaUnit: 'Acres',
    soilType: 'Loamy',
    primaryCrop: 'Rice',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview('');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  const soilOptions = [
    { value: 'Loamy', label: 'Loamy (Balanced, optimal retention)' },
    { value: 'Clay', label: 'Clay (High moisture holding)' },
    { value: 'Sandy', label: 'Sandy (Fast draining)' },
    { value: 'Silt', label: 'Silt (Smooth, nutrient dense)' },
    { value: 'Peaty', label: 'Peaty (Organic rich)' },
    { value: 'Chalky', label: 'Chalky (Alkaline, stony)' },
  ];

  const unitOptions = [
    { value: 'Acres', label: 'Acres' },
    { value: 'Hectares', label: 'Hectares' },
  ];

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImageFile(null);
      setError('Choose a JPEG, PNG, or WebP image.');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageFile(null);
      setError('Farm images must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }

    setError('');
    setImageFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Farm name is required.');
      return;
    }
    if (!formData.location.trim()) {
      setError('Location is required.');
      return;
    }
    if (formData.latitude === null || formData.longitude === null) {
      setError('Select a location search result to save its coordinates.');
      return;
    }
    if (!formData.area || Number(formData.area) <= 0) {
      setError('Please provide a valid area size.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await addFarm({ ...formData, image: imageFile });
      showToast('Farm created successfully.', 'success');
      // Reset form
      setFormData({
        name: '',
        location: '',
        latitude: null,
        longitude: null,
        area: '3',
        areaUnit: 'Acres',
        soilType: 'Loamy',
        primaryCrop: 'Rice',
        notes: ''
      });
      setImageFile(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = '';
      }
      onClose();
    } catch (err) {
      const detail = err.response?.data?.detail;
      if (typeof detail === 'string') {
        setError(detail);
      } else if (Array.isArray(detail)) {
        setError(detail.map((issue) => issue.msg).join(' '));
      } else {
        setError(err.message || 'Failed to create farm');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Farm"
      subtitle="Register an agricultural parcel to start tracking microclimate & soil health"
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
            {error}
          </div>
        )}

        <FormInput
          id="farmName"
          label="Farm Name"
          placeholder="e.g. Green Valley Farm"
          icon={Sprout}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FarmLocationInput
            id="location"
            value={formData.location}
            onChange={(event) =>
              setFormData({
                ...formData,
                location: event.target.value,
                latitude: null,
                longitude: null
              })
            }
            onSelect={(place) => setFormData({ ...formData, ...place })}
            required
          />

          <div className="flex gap-2">
            <div className="flex-1">
              <FormInput
                id="area"
                label="Farm Size"
                type="number"
                step="0.1"
                min="0.1"
                placeholder="3"
                icon={Maximize2}
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                required
              />
            </div>
            <div className="w-32">
              <SelectInput
                id="areaUnit"
                label="Unit"
                value={formData.areaUnit}
                onChange={(e) => setFormData({ ...formData, areaUnit: e.target.value })}
                options={unitOptions}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            id="soilType"
            label="Soil Type"
            icon={Layers}
            value={formData.soilType}
            onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
            options={soilOptions}
          />

          <FormInput
            id="primaryCrop"
            label="Primary Crop"
            placeholder="e.g. Rice, Tomato, Maize"
            icon={Sprout}
            value={formData.primaryCrop}
            onChange={(e) => setFormData({ ...formData, primaryCrop: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="farmImage" className="block text-xs sm:text-sm font-semibold text-gray-700">
            Farm Image <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <div className="flex items-center gap-4">
            {imagePreview ? (
              <div className="relative h-20 w-20 shrink-0">
                <img
                  src={imagePreview}
                  alt="Farm preview"
                  className="h-full w-full rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    if (imageInputRef.current) {
                      imageInputRef.current.value = '';
                    }
                  }}
                  aria-label="Remove farm image"
                  className="absolute -right-2 -top-2 rounded-full bg-white p-1 text-gray-600 shadow"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}
            <label
              htmlFor="farmImage"
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-xs font-semibold text-gray-600 hover:border-emerald-600 hover:text-emerald-700"
            >
              <ImagePlus className="h-4 w-4" />
              {imagePreview ? 'Change image' : 'Choose an image'}
            </label>
            <input
              ref={imageInputRef}
              id="farmImage"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="sr-only"
            />
            <span className="text-xs text-gray-400">JPEG, PNG, or WebP; up to 5 MB</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="notes" className="block text-xs sm:text-sm font-semibold text-gray-700">
            Optional Notes
          </label>
          <div className="relative">
            <textarea
              id="notes"
              rows={3}
              placeholder="e.g. Terraced slope with gravity fed canal irrigation..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="block w-full rounded-xl border border-gray-200 p-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-95 rounded-xl shadow-sm transition-all duration-200 disabled:opacity-70"
          >
            {loading ? 'Creating Farm...' : 'Create Farm'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddFarmModal;
