import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Filter,
  Check,
  ShieldCheck,
  Calendar,
  Layers,
  Info
} from 'lucide-react';
import { alertService } from '../services/alertService';
import { useNotification } from '../context/NotificationContext';
import PageHeader from '../components/common/PageHeader';
import AlertCard from '../components/common/AlertCard';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';

export const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [loading, setLoading] = useState(true);

  const { showToast } = useNotification();

  const tabs = ['All', 'Disease Risk', 'Weather Risk', 'Soil Risk', 'Crop Risk'];

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const data = await alertService.getAlerts();
      setAlerts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const handleMarkAsRead = async (id) => {
    const updated = await alertService.markAlertAsRead(id);
    setAlerts(updated);
    showToast('Alert marked as read.', 'info');
  };

  const handleMarkAllRead = async () => {
    const updated = await alertService.markAllAlertsAsRead();
    setAlerts(updated);
    showToast('All alerts marked as read.', 'success');
  };

  const filteredAlerts = alerts.filter((a) => {
    if (activeTab === 'All') return true;
    return a.category.toLowerCase() === activeTab.toLowerCase();
  });

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="Risk Alerts"
        subtitle="Stay informed about environmental and biological conditions that may increase crop vulnerability."
        actions={
          unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl shadow-xs transition-colors"
            >
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Mark All as Read ({unreadCount})</span>
            </button>
          )
        }
      />

      {/* Tabs Filter Bar */}
      <div className="bg-white rounded-3xl border border-gray-100 p-2 sm:p-3 shadow-card flex items-center gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const count =
            tab === 'All'
              ? alerts.length
              : alerts.filter((a) => a.category.toLowerCase() === tab.toLowerCase()).length;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === tab
                  ? 'bg-agri-800 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full ${
                  activeTab === tab
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Alerts List */}
      {loading ? (
        <LoadingState message="Checking active sensor telemetry and alerts..." />
      ) : filteredAlerts.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title="No alerts in this category"
          description="Conditions are currently favorable with no immediate risks flagged."
        />
      ) : (
        <div className="space-y-3.5">
          {filteredAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onMarkAsRead={handleMarkAsRead}
              onViewDetails={(a) => setSelectedAlert(a)}
            />
          ))}
        </div>
      )}

      {/* Alert Details Modal */}
      {selectedAlert && (
        <Modal
          isOpen={!!selectedAlert}
          onClose={() => setSelectedAlert(null)}
          title={selectedAlert.title}
          subtitle={`${selectedAlert.category} • ${selectedAlert.farmName}`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-gray-400">Recorded:</span>
              <span className="text-gray-700 font-semibold">{selectedAlert.date}</span>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm text-gray-700 leading-relaxed">
              {selectedAlert.description}
            </div>

            {selectedAlert.recommendation && (
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950 space-y-1.5">
                <span className="font-bold uppercase tracking-wider text-[10px] text-amber-800 block">
                  Agronomic Guidance:
                </span>
                <p className="leading-relaxed">{selectedAlert.recommendation}</p>
              </div>
            )}

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              {!selectedAlert.isRead && (
                <button
                  type="button"
                  onClick={() => {
                    handleMarkAsRead(selectedAlert.id);
                    setSelectedAlert(null);
                  }}
                  className="px-4 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-xl"
                >
                  Mark as Read
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedAlert(null)}
                className="ml-auto px-5 py-2 text-xs font-bold text-white bg-agri-800 hover:bg-agri-900 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AlertsPage;
