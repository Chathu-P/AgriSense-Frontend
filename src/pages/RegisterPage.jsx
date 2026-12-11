import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, User, Mail, Phone, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import FormInput from '../components/common/FormInput';

export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const validate = () => {
    const err = {};
    if (!formData.fullName.trim()) err.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      err.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = 'Enter a valid email address';
    }
    if (!formData.phone.trim()) err.phone = 'Phone number is required';
    if (!formData.password) {
      err.password = 'Password is required';
    } else if (formData.password.length < 8) {
      err.password = 'Password must be at least 8 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      err.confirmPassword = 'Passwords do not match';
    }
    if (!formData.agreeTerms) {
      err.agreeTerms = 'You must accept the terms and conditions';
    }
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      await register(formData);
      showToast('Account created successfully! Welcome to AgriSense.', 'success');
      navigate('/dashboard');
    } catch (err) {
      const detail = err.response?.data?.detail;
      const message = Array.isArray(detail)
        ? detail.map((item) => item.msg).join(', ')
        : detail || err.message || 'Registration failed';
      setErrors({ global: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex">
      {/* Left Column: Register Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-16 xl:px-24 py-12">
        <div className="max-w-md w-full mx-auto space-y-8">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-agri-800 flex items-center justify-center text-white shadow-md">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-gray-900 font-display tracking-tight leading-none block">
                AgriSense
              </span>
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block mt-0.5">
                Intelligent Crop Platform
              </span>
            </div>
          </Link>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display tracking-tight">
              Create your account
            </h1>
            <p className="text-sm text-gray-500 mt-1.5">
              Start making data-driven agricultural decisions across your farms today.
            </p>
          </div>

          {errors.global && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {errors.global}
            </div>
          )}

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => showToast('Google sign-up will be connected in the next step.', 'info')}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-xl shadow-sm transition-colors"
            >
              <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.02 46.98 31.84 46.98 24.55Z" />
                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
              </svg>
              <span>Sign up with Google</span>
            </button>

            <div className="flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-400">OR CONTINUE WITH EMAIL</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              id="fullName"
              label="Full Name"
              icon={User}
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. Chathuri Perera"
              error={errors.fullName}
              required
            />

            <FormInput
              id="email"
              label="Email Address"
              type="email"
              icon={Mail}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. chathuri@example.com"
              error={errors.email}
              required
            />

            <FormInput
              id="phone"
              label="Phone Number"
              type="tel"
              icon={Phone}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+94 77 123 4567"
              error={errors.phone}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="password"
                label="Password"
                type="password"
                icon={Lock}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                error={errors.password}
                required
              />

              <FormInput
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                icon={Lock}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                error={errors.confirmPassword}
                required
              />
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-gray-600 select-none">
                <input
                  type="checkbox"
                  checked={formData.agreeTerms}
                  onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                  className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 mt-0.5"
                />
                <span>
                  I agree to the <span className="text-emerald-700 font-bold hover:underline">Terms & Conditions</span> and <span className="text-emerald-700 font-bold hover:underline">Privacy Policy</span>.
                </span>
              </label>
              {errors.agreeTerms && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.agreeTerms}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-98 rounded-xl shadow-md transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Free Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs sm:text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-emerald-700 hover:text-emerald-800 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Right Column: Visual */}
      <div className="hidden lg:block relative flex-1 bg-gradient-to-br from-agri-900 to-emerald-950 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80"
          alt="Agriculture Field"
          className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-agri-950 via-agri-900/60 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end p-12 text-white max-w-lg space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold border border-white/15">
            <ShieldCheck className="w-4 h-4" />
            <span>Sustainable Agriculture</span>
          </div>

          <h2 className="text-3xl font-extrabold font-display text-white">
            Transform soil test values into real agricultural yields.
          </h2>

          <p className="text-xs text-emerald-100">
            Join hundreds of growers who manage their parcels, predict irrigation necessities, and diagnose disease risks before they impact harvest.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
