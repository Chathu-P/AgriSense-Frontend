import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialNotifications } from '../data/mockData';

const NotificationContext = createContext(null);
const NOTIFS_STORAGE_KEY = 'agrisense_notifications';

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(NOTIFS_STORAGE_KEY);
    if (stored) {
      try {
        setNotifications(JSON.parse(stored));
        return;
      } catch (e) {
        console.error('Failed to parse notifications', e);
      }
    }
    setNotifications(initialNotifications);
    localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(initialNotifications));
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = (id) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    setNotifications(updated);
    localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(updated));
  };

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
    localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(updated));
    showToast('All notifications marked as read', 'info');
  };

  const showToast = (message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    toasts,
    showToast,
    removeToast
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
