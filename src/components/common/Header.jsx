import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search,
  Bell,
  Menu,
  User,
  Settings,
  LogOut,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Info,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export const Header = ({ onOpenMobileMenu }) => {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase();
    if (query.includes('farm')) navigate('/farms');
    else if (query.includes('crop') || query.includes('recom')) navigate('/crop-recommendation');
    else if (query.includes('irrig') || query.includes('water')) navigate('/irrigation');
    else if (query.includes('weath') || query.includes('rain')) navigate('/weather');
    else if (query.includes('alert') || query.includes('risk')) navigate('/alerts');
    else if (query.includes('trend') || query.includes('analyt')) navigate('/analytics');
    else if (query.includes('prof') || query.includes('set')) navigate('/profile');
    else navigate('/dashboard');
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-gray-100 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
      {/* Left: Mobile hamburger & Search bar */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-lg">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search farms, crops, irrigation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              className="w-full bg-gray-50 hover:bg-gray-100/80 focus:bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none transition-all placeholder:text-gray-400 text-gray-800"
            />
          </div>

          {/* Quick Search Suggestions Popover */}
          {searchFocused && searchQuery.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 text-xs">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 py-1.5">
                Quick Jump
              </div>
              <button
                type="button"
                onMouseDown={() => navigate('/crop-recommendation')}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 hover:text-emerald-800 font-semibold text-gray-700 flex items-center justify-between"
              >
                <span>Crop Recommendation Engine</span>
                <span className="text-[10px] text-gray-400">Tool</span>
              </button>
              <button
                type="button"
                onMouseDown={() => navigate('/irrigation')}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 hover:text-emerald-800 font-semibold text-gray-700 flex items-center justify-between"
              >
                <span>Irrigation Advisor</span>
                <span className="text-[10px] text-gray-400">Tool</span>
              </button>
              <button
                type="button"
                onMouseDown={() => navigate('/weather')}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 hover:text-emerald-800 font-semibold text-gray-700 flex items-center justify-between"
              >
                <span>Weather Intelligence</span>
                <span className="text-[10px] text-gray-400">Forecast</span>
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Right: Notifications & User profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Notification Bell Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotificationDropdownOpen(!notificationDropdownOpen)}
            className="p-2.5 rounded-2xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors relative"
            aria-label="View notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] text-[10px] font-bold text-white bg-red-500 rounded-full flex items-center justify-center px-1 border-2 border-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {notificationDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in duration-150">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 font-display">
                    Notifications
                  </h4>
                  <p className="text-xs text-gray-500">
                    {unreadCount} unread alert{unreadCount !== 1 ? 's' : ''}
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                  >
                    Mark All as Read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-gray-400">
                    No notifications
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 transition-colors flex items-start gap-3 hover:bg-gray-50 ${
                        !item.isRead ? 'bg-emerald-50/30' : ''
                      }`}
                    >
                      <div className="mt-0.5">
                        {item.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                        ) : item.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Info className="w-4 h-4 text-sky-500" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-semibold text-gray-900 leading-snug ${!item.isRead ? 'font-bold' : ''}`}>
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="text-[11px] text-gray-500 truncate mt-0.5">
                            {item.description}
                          </p>
                        )}
                        <span className="text-[10px] text-gray-400 mt-1 block">
                          {item.time}
                        </span>
                      </div>

                      {!item.isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                          className="p-1 text-gray-400 hover:text-emerald-700"
                          title="Mark read"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setNotificationDropdownOpen(false);
                    navigate('/alerts');
                  }}
                  className="text-xs font-bold text-agri-800 hover:text-emerald-700 transition-colors"
                >
                  View All Alerts & Warnings →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 rounded-2xl hover:bg-gray-50 transition-colors text-left"
            aria-label="User profile menu"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-emerald-100 border border-emerald-200 flex-shrink-0">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"}
                alt={user?.name || "Farmer"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>

            <div className="hidden sm:block">
              <div className="text-xs font-bold text-gray-900 leading-tight">
                {user?.name || 'Chathuri'}
              </div>
              <div className="text-[11px] font-medium text-emerald-700">
                {user?.role || 'Farmer'}
              </div>
            </div>

            <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in duration-150">
              <div className="px-3 py-2 border-b border-gray-100 mb-1">
                <p className="text-xs font-bold text-gray-900">{user?.name || 'Chathuri'}</p>
                <p className="text-[11px] text-gray-400 truncate">{user?.email || 'farmer@agrisense.demo'}</p>
              </div>

              <Link
                to="/profile"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl transition-colors"
              >
                <User className="w-4 h-4 text-emerald-600" />
                <span>My Profile</span>
              </Link>

              <Link
                to="/profile"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl transition-colors"
              >
                <Settings className="w-4 h-4 text-emerald-600" />
                <span>Account Settings</span>
              </Link>

              <div className="my-1 border-t border-gray-100" />

              <button
                type="button"
                onClick={() => {
                  setProfileDropdownOpen(false);
                  logout();
                  navigate('/login');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left"
              >
                <LogOut className="w-4 h-4 text-red-600" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
