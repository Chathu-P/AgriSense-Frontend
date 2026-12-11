import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Save,
  CheckCircle2,
  ShieldCheck,
  Bell,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { authService } from '../services/authService';
import PageHeader from '../components/common/PageHeader';
import FormInput from '../components/common/FormInput';
import Badge from '../components/common/Badge';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotification();

  const [profileData, setProfileData] = useState({
    name: user?.name || 'Chathuri',
    email: user?.email || 'farmer@agrisense.demo',
    phone: user?.phone || '+94 77 123 4567',
    location: user?.location || 'Kandy, Sri Lanka'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const [preferences, setPreferences] = useState({
    weatherAlerts: true,
    diseaseRisks: true,
    irrigationSms: false
  });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      await updateProfile(profileData);
      showToast('Profile information saved successfully.', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update profile.', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (!passwordData.currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    try {
      setSavingPassword(true);
      await authService.changePassword(
        passwordData.currentPassword,
        passwordData.newPassword
      );
      showToast('Password changed successfully.', 'success');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      setPasswordError(err.message || 'Failed to change password.');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="My Profile & Settings"
        subtitle="Manage your personal farmer credentials, notification preferences, and security settings."
      />

      {/* User Header Profile Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-card flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl overflow-hidden bg-emerald-100 border-2 border-emerald-500 shadow-md">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"}
              alt={user?.name || "Farmer"}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-full border-2 border-white text-white">
            <ShieldCheck className="w-4 h-4" />
          </span>
        </div>

        <div className="space-y-1.5 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-2xl font-extrabold text-gray-900 font-display">
              {user?.name || 'Chathuri'}
            </h2>
            <Badge variant="primary" size="sm">
              Verified Farmer
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-gray-500">
            {user?.email || 'farmer@agrisense.demo'} • {user?.location || 'Kandy, Sri Lanka'}
          </p>
          <div className="pt-2 flex items-center justify-center sm:justify-start gap-4 text-xs text-gray-400">
            <span>Role: <strong className="text-gray-700">{user?.role || 'Farmer'}</strong></span>
            <span>•</span>
            <span>Registered: <strong className="text-gray-700">Member</strong></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Information Form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-card space-y-6">
          <div className="pb-4 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-900 font-display">
              General Information
            </h3>
            <p className="text-xs text-gray-500">
              Update your contact details and geographic location
            </p>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <FormInput
              id="name"
              label="Full Name"
              icon={User}
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="email"
                label="Email Address"
                type="email"
                icon={Mail}
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                required
              />

              <FormInput
                id="phone"
                label="Phone Number"
                type="tel"
                icon={Phone}
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                required
              />
            </div>

            <FormInput
              id="location"
              label="Location / Region"
              icon={MapPin}
              value={profileData.location}
              onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
              required
            />

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-95 rounded-xl shadow-xs transition-all duration-200 disabled:opacity-70"
              >
                <Save className="w-4 h-4" />
                <span>{savingProfile ? 'Saving Changes...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>

          {/* Preferences Section */}
          <div className="pt-6 border-t border-gray-100 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900 font-display flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-600" />
                <span>Notification Preferences</span>
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Choose which agricultural alerts trigger instant browser notices
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-gray-700">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-100 cursor-pointer">
                <div>
                  <span className="font-semibold block">Severe Weather & Rainfall Alerts</span>
                  <span className="text-[11px] text-gray-400">Receive warnings for rainfall &gt; 15 mm</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.weatherAlerts}
                  onChange={(e) => setPreferences({ ...preferences, weatherAlerts: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-100 cursor-pointer">
                <div>
                  <span className="font-semibold block">Fungal Spore & Disease Indexes</span>
                  <span className="text-[11px] text-gray-400">Notifies when humidity exceeds disease thresholds</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.diseaseRisks}
                  onChange={(e) => setPreferences({ ...preferences, diseaseRisks: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Change Password Form (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-card space-y-5">
          <div className="pb-4 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-900 font-display">
              Change Password
            </h3>
            <p className="text-xs text-gray-500">
              Maintain account safety with a strong passphrase
            </p>
          </div>

          {passwordError && (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
              {passwordError}
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <FormInput
              id="currentPassword"
              label="Current Password"
              type="password"
              icon={Lock}
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              placeholder="••••••••"
              required
            />

            <FormInput
              id="newPassword"
              label="New Password"
              type="password"
              icon={Lock}
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              placeholder="••••••••"
              helperText="Minimum 6 characters"
              required
            />

            <FormInput
              id="confirmPassword"
              label="Confirm New Password"
              type="password"
              icon={Lock}
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              placeholder="••••••••"
              required
            />

            <button
              type="submit"
              disabled={savingPassword}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-98 rounded-xl shadow-xs transition-all duration-200 disabled:opacity-70 mt-2"
            >
              <Lock className="w-4 h-4" />
              <span>{savingPassword ? 'Updating Password...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
