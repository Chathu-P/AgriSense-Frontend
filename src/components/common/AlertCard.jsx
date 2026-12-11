import React from 'react';
import { AlertTriangle, CloudRain, Bug, ShieldCheck, Check, Info } from 'lucide-react';
import Badge from './Badge';

export const AlertCard = ({
  alert,
  onViewDetails,
  onMarkAsRead
}) => {
  const getSeverityBadge = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return <Badge variant="danger" size="sm">High Severity</Badge>;
      case 'medium':
        return <Badge variant="warning" size="sm">Medium Severity</Badge>;
      case 'low':
      case 'positive':
        return <Badge variant="success" size="sm">Low / Favorable</Badge>;
      default:
        return <Badge variant="info" size="sm">Informational</Badge>;
    }
  };

  const getAlertIcon = (category, severity) => {
    if (category === 'Weather Risk') return <CloudRain className="w-5 h-5 text-sky-600" />;
    if (category === 'Crop Risk') return <Bug className="w-5 h-5 text-red-600" />;
    if (severity?.toLowerCase() === 'low') return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
    return <AlertTriangle className="w-5 h-5 text-amber-600" />;
  };

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 transition-all duration-200 ${
        alert.isRead
          ? 'bg-white border-gray-100 opacity-80'
          : 'bg-white border-gray-200 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 flex-shrink-0 mt-0.5">
            {getAlertIcon(alert.category, alert.severity)}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-bold text-gray-900 font-display">
                {alert.title}
              </h4>
              {getSeverityBadge(alert.severity)}
              {!alert.isRead && (
                <span className="w-2 h-2 rounded-full bg-emerald-500" title="Unread alert" />
              )}
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {alert.description}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs text-gray-400">
              <span>{alert.date}</span>
              <span>•</span>
              <span className="font-medium text-gray-600">{alert.farmName}</span>
              <span>•</span>
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">
                {alert.category}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          {!alert.isRead && onMarkAsRead && (
            <button
              type="button"
              onClick={() => onMarkAsRead(alert.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-emerald-700 bg-gray-50 hover:bg-emerald-50 border border-gray-200 rounded-xl transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark Read</span>
            </button>
          )}

          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(alert)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-agri-800 bg-agri-50 hover:bg-agri-100 rounded-xl transition-colors"
            >
              <Info className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertCard;
