import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-agri-900 text-gray-300 pt-16 pb-12 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-extrabold text-white font-display tracking-tight">
                AgriSense
              </span>
            </Link>

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              AgriSense is an intelligent crop decision-support platform designed to help farmers optimize yield, conserve water, and manage environmental risks using data-driven insights.
            </p>

            <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Smarter Farming for a Healthier Tomorrow</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Features</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About</a>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/crop-recommendation" className="hover:text-white transition-colors">
                  Crop Advisor
                </Link>
              </li>
              <li>
                <Link to="/irrigation" className="hover:text-white transition-colors">
                  Irrigation Advisor
                </Link>
              </li>
              <li>
                <Link to="/weather" className="hover:text-white transition-colors">
                  Weather Intelligence
                </Link>
              </li>
              <li>
                <Link to="/alerts" className="hover:text-white transition-colors">
                  Risk Alerts
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-white transition-colors">
                  Farm Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Legal & Support
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors">Terms & Conditions</a>
              </li>
              <li className="pt-2 text-xs text-gray-500">
                Support: info@agrisense.io
              </li>
              <li className="text-xs text-gray-500">
                AgriTech Innovation Hub, Kandy
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 AgriSense. All rights reserved.</p>
          <p className="text-center sm:text-right text-gray-400">
            Intelligent Crop Decision-Support System • Built for modern sustainable agriculture
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
