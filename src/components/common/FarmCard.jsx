import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Maximize2, Sprout, ArrowRight, Edit, Trash2 } from 'lucide-react';
import Badge from './Badge';
import FarmImage from './FarmImage';

export const FarmCard = ({ farm, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col group">
      {/* Farm Image Banner */}
      <div className="relative h-44 w-full overflow-hidden bg-gray-100">
        <FarmImage
          src={farm.image}
          alt={farm.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute top-3.5 left-3.5">
          <Badge variant={farm.status === 'Active' ? 'success' : 'default'} size="sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {farm.status}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <h3 className="text-lg font-bold font-display text-white drop-shadow-sm">
              {farm.name}
            </h3>
            <p className="text-xs text-gray-200 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {farm.location}, Sri Lanka
            </p>
          </div>
        </div>
      </div>

      {/* Farm Specs Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100/80">
            <span className="text-gray-400 font-medium block">Total Area</span>
            <span className="text-sm font-bold text-gray-800 flex items-center gap-1.5 mt-0.5">
              <Maximize2 className="w-3.5 h-3.5 text-emerald-600" />
              {farm.area} {farm.areaUnit || 'Acres'}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100/80">
            <span className="text-gray-400 font-medium block">Primary Crop</span>
            <span className="text-sm font-bold text-gray-800 flex items-center gap-1.5 mt-0.5">
              <Sprout className="w-3.5 h-3.5 text-emerald-600" />
              {farm.primaryCrop}
            </span>
          </div>
        </div>

        {/* Current status snippet */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-1">
          <span>Soil Type: <strong className="text-gray-700">{farm.soilType || 'Loamy'}</strong></span>
          <span>Health: <strong className="text-emerald-700 font-bold">{farm.healthScore || 85}%</strong></span>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate(`/farms/${farm.id}`)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-agri-800 bg-agri-50 hover:bg-agri-100 rounded-xl transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(farm)}
              title="Edit Farm"
              aria-label={`Edit ${farm.name}`}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(farm)}
              title="Delete Farm"
              aria-label={`Delete ${farm.name}`}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmCard;
