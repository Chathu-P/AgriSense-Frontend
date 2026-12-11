import React, { useEffect, useState } from 'react';
import { LocateFixed, MapPin } from 'lucide-react';
import { weatherService } from '../../services/weatherService';

const formatLocation = (place) =>
  [place.name, place.admin1, place.country].filter(Boolean).join(', ');

export const FarmLocationInput = ({
  id,
  value,
  onChange,
  onSelect,
  required = false
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [matches, setMatches] = useState([]);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    if (!isFocused || value.trim().length < 2) {
      setMatches([]);
      setSearchError('');
      setIsSearching(false);
      return undefined;
    }

    let isCurrent = true;
    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      setSearchError('');
      try {
        const results = await weatherService.searchLocations(value.trim());
        if (isCurrent) setMatches(results);
      } catch (error) {
        console.error('Failed to search locations', error);
        if (isCurrent) setSearchError('Could not search locations. Try again.');
      } finally {
        if (isCurrent) setIsSearching(false);
      }
    }, 300);

    return () => {
      isCurrent = false;
      window.clearTimeout(timer);
    };
  }, [isFocused, value]);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Your browser does not support location access.');
      return;
    }

    setLocationError('');
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        onSelect({
          location: `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
          latitude: coords.latitude,
          longitude: coords.longitude
        });
        setIsLocating(false);
      },
      (error) => {
        console.error('Could not access farm location', error);
        setLocationError('Could not access location. Check browser permissions.');
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="relative space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs sm:text-sm font-semibold text-gray-700"
      >
        Location {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          id={id}
          type="text"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 150)}
          placeholder="Search for a town, city, or place"
          required={required}
          autoComplete="off"
          className="block w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-11 pr-3.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
      </div>
      {isFocused && (matches.length > 0 || searchError || isSearching) && (
        <div
          role="listbox"
          className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white py-1 shadow-lg"
        >
          {isSearching && (
            <p className="px-3 py-2 text-xs text-gray-500">Searching locations...</p>
          )}
          {searchError && (
            <p role="alert" className="px-3 py-2 text-xs text-red-600">
              {searchError}
            </p>
          )}
          {matches.map((place) => (
            <button
              key={`${place.latitude}-${place.longitude}-${place.name}`}
              type="button"
              role="option"
              aria-selected="false"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setIsFocused(false);
                setMatches([]);
                onSelect({
                  location: formatLocation(place),
                  latitude: place.latitude,
                  longitude: place.longitude
                });
              }}
              className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-emerald-50"
            >
              {formatLocation(place)}
            </button>
          ))}
        </div>
      )}
      <p className="text-xs text-gray-500">
        Select a search result or use your device location to save farm coordinates.
      </p>
      <button
        type="button"
        onClick={useCurrentLocation}
        disabled={isLocating}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 disabled:cursor-wait disabled:opacity-60"
      >
        <LocateFixed className="h-3.5 w-3.5" />
        {isLocating ? 'Finding location...' : 'Use device location'}
      </button>
      {locationError && (
        <p role="alert" className="text-xs text-red-600">
          {locationError}
        </p>
      )}
    </div>
  );
};

export default FarmLocationInput;
