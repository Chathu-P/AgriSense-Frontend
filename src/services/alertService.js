import api from './api';
import { initialAlerts } from '../data/mockData';

const ALERTS_STORAGE_KEY = 'agrisense_alerts';

export const alertService = {
  /**
   * Get all risk alerts
   */
  async getAlerts() {
    await new Promise((resolve) => setTimeout(resolve, 250));
    // FastAPI: const res = await api.get('/alerts'); return res.data;

    const stored = localStorage.getItem(ALERTS_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse alerts', e);
      }
    }
    localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(initialAlerts));
    return initialAlerts;
  },

  /**
   * Mark single alert as read
   */
  async markAlertAsRead(id) {
    const alerts = await this.getAlerts();
    const updated = alerts.map((a) => (a.id === id ? { ...a, isRead: true } : a));
    localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  /**
   * Mark all alerts as read
   */
  async markAllAlertsAsRead() {
    const alerts = await this.getAlerts();
    const updated = alerts.map((a) => ({ ...a, isRead: true }));
    localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
};
