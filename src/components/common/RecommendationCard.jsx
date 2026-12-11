import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import Badge from './Badge';

export const RecommendationCard = ({
  title = "Delay Irrigation",
  explanation = "Rainfall is expected within the next 24 hours, so additional irrigation may be unnecessary.",
  farmName = "Green Valley Farm",
  badgeText = "Decision Support",
  confidence = "High",
  link = "/irrigation",
  statusType = "delay" // delay, recommended, neutral
}) => {
  const navigate = useNavigate();

  const statusStyles = {
    delay: {
      cardBg: 'bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-white',
      border: 'border-amber-200/80',
      iconBg: 'bg-amber-100 text-amber-700',
      badgeVariant: 'warning',
    },
    recommended: {
      cardBg: 'bg-gradient-to-r from-sky-500/10 via-sky-500/5 to-white',
      border: 'border-sky-200/80',
      iconBg: 'bg-sky-100 text-sky-700',
      badgeVariant: 'info',
    },
    neutral: {
      cardBg: 'bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-white',
      border: 'border-emerald-200/80',
      iconBg: 'bg-emerald-100 text-emerald-700',
      badgeVariant: 'success',
    }
  };

  const style = statusStyles[statusType] || statusStyles.delay;

  return (
    <div
      className={`rounded-3xl border ${style.border} ${style.cardBg} p-6 sm:p-7 shadow-card hover:shadow-card-hover transition-all duration-300 relative overflow-hidden`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`p-3.5 rounded-2xl ${style.iconBg} shadow-sm flex-shrink-0 mt-0.5`}>
            <Droplet className="w-6 h-6" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={style.badgeVariant} size="sm">
                {badgeText}
              </Badge>
              <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Active recommendation for {farmName}
              </span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                Confidence: {confidence}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 font-display">
              {title}
            </h3>

            <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
              {explanation}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(link)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-95 rounded-2xl shadow-sm transition-all duration-200 flex-shrink-0"
        >
          <span>View Recommendation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default RecommendationCard;
