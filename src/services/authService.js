import api from './api';
import { initialUser } from '../data/mockData';

const USER_STORAGE_KEY = 'agrisense_user';
const TOKEN_STORAGE_KEY = 'agrisense_token';

const mapBackendUser = (backendUser) => ({
  id: backendUser.id,
  name: backendUser.full_name,
  email: backendUser.email,
  phone: backendUser.phone_number,
  isActive: backendUser.is_active,
  isVerified: backendUser.is_verified,
  createdAt: backendUser.created_at
});

const persistSession = (user, token) => {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const authService = {
  async login(email, password, rememberMe = false) {
    const res = await api.post('/auth/login', {
      email: email.trim(),
      password
    });

    const { access_token: token, user: backendUser } = res.data;
    const user = mapBackendUser(backendUser);
    persistSession(user, token);

    if (rememberMe) {
      localStorage.setItem('agrisense_remember_email', email.trim());
    } else {
      localStorage.removeItem('agrisense_remember_email');
    }

    return { user, token };
  },

  async register(userData) {
    const res = await api.post('/auth/signup', {
      full_name: userData.fullName.trim(),
      email: userData.email.trim(),
      phone_number: userData.phone.trim(),
      password: userData.password
    });

    const { access_token: token, user: backendUser } = res.data;
    const newUser = mapBackendUser(backendUser);

    persistSession(newUser, token);

    return { user: newUser, token };
  },

  /**
   * Get current authenticated user
   */
  getCurrentUser() {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  /**
   * Update profile
   */
  async updateProfile(profileData) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const current = this.getCurrentUser() || initialUser;
    const updated = { ...current, ...profileData };
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  /**
   * Change password
   */
  async changePassword(currentPassword, newPassword) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    return { success: true, message: 'Password updated successfully.' };
  },

  /**
   * Logout
   */
  logout() {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  },

  /**
   * Check if authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem(TOKEN_STORAGE_KEY);
  }
};
