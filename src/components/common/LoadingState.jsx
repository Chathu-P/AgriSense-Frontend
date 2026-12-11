import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({
  message = 'Loading farm information...',
  subtext = 'Processing agricultural telemetry data',
  fullPage = false,
  className = ''
}) => {
  const content = (
    <div className={`flex flex-col items-center justify-center p-8 text-center ${className}`}>
      <div className="relative">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4 animate-pulse">
          <Loader2 className="w-7 h-7 animate-spin" />
        </div>
      </div>
      <h4 className="text-base font-bold text-gray-900 font-display">
        {message}
      </h4>
      {subtext && (
        <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-sm">
          {subtext}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default LoadingState;
