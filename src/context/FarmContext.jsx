import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';
import { farmService } from '../services/farmService';
import { useAuth } from './AuthContext';

const FarmContext = createContext(null);

export const FarmProvider = ({ children }) => {
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const [farms, setFarms] = useState([]);
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const requestVersion = useRef(0);

  const loadFarms = useCallback(async () => {
    const currentRequest = ++requestVersion.current;
    if (!isAuthenticated) {
      setFarms([]);
      setSelectedFarm(null);
      setLoadError('');
      setIsLoading(false);
      return [];
    }

    try {
      setIsLoading(true);
      setLoadError('');
      const data = await farmService.getFarms();
      if (currentRequest !== requestVersion.current) return data;

      setFarms(data);
      setSelectedFarm((current) =>
        data.find((farm) => farm.id === current?.id) || data[0] || null
      );
      return data;
    } catch (error) {
      if (currentRequest !== requestVersion.current) return [];
      console.error('Failed to load farms', error);
      setLoadError('Could not load farms. Please try again.');
      setFarms([]);
      setSelectedFarm(null);
      return [];
    } finally {
      if (currentRequest === requestVersion.current) {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthLoading) return;

    setFarms([]);
    setSelectedFarm(null);
    loadFarms();
  }, [isAuthLoading, loadFarms, user?.id]);

  const selectFarmById = (id) => {
    const found = farms.find((f) => f.id === id);
    if (found) {
      setSelectedFarm(found);
    }
  };

  const addFarm = async (farmData) => {
    const newFarm = await farmService.createFarm(farmData);
    requestVersion.current += 1;
    setLoadError('');
    setIsLoading(false);
    setFarms((prev) => [newFarm, ...prev.filter((farm) => farm.id !== newFarm.id)]);
    setSelectedFarm(newFarm);
    return newFarm;
  };

  const updateFarm = async (id, farmData) => {
    const updated = await farmService.updateFarm(id, farmData);
    setFarms((prev) => prev.map((f) => (f.id === id ? updated : f)));
    if (selectedFarm?.id === id) {
      setSelectedFarm(updated);
    }
    return updated;
  };

  const deleteFarm = async (id) => {
    await farmService.deleteFarm(id);
    requestVersion.current += 1;
    setIsLoading(false);
    setFarms((prev) => {
      const remaining = prev.filter((f) => f.id !== id);
      if (selectedFarm?.id === id) {
        setSelectedFarm(remaining[0] || null);
      }
      return remaining;
    });
    return true;
  };

  const value = {
    farms,
    selectedFarm,
    setSelectedFarm,
    selectFarmById,
    isLoading,
    loadError,
    addFarm,
    updateFarm,
    deleteFarm,
    refreshFarms: loadFarms
  };

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
};
