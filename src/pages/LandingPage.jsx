import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Droplets,
  CloudSun,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Shield,
  Layers,
  BarChart3,
  Cpu,
  Sparkles
} from 'lucide-react';
import Badge from '../components/common/Badge';

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Crop Recommendation',
      description: 'Discover crops that best match your soil, climate, and environmental conditions.',
      icon: Sprout,
      color: 'bg-emerald-500',
      lightBg: 'bg-emerald-50',
      border: 'border-emerald-100',
      badge: 'ML Classification',
      link: '/crop-recommendation'
    },
    {
      title: 'Smart Irrigation Advisor',
      description: 'Receive irrigation recommendations based on soil conditions and weather forecasts.',
      icon: Droplets,
      color: 'bg-sky-500',
      lightBg: 'bg-sky-50',
      border: 'border-sky-100',
      badge: 'Water Conservation',
      link: '/irrigation'
    },
    {
      title: 'Weather Intelligence',
      description: 'Monitor current conditions and upcoming weather patterns affecting your farm.',
      icon: CloudSun,
      color: 'bg-amber-500',
      lightBg: 'bg-amber-50',
      border: 'border-amber-100',
      badge: '5-Day Forecast',
      link: '/weather'
    },
    {
      title: 'Agricultural Risk Alerts',
      description: 'Stay informed about environmental conditions that may increase crop risks.',
      icon: AlertTriangle,
      color: 'bg-red-500',
      lightBg: 'bg-red-50',
      border: 'border-red-100',
      badge: 'Early Warning',
      link: '/alerts'
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Your Farm',
      desc: 'Set up your farm profile with location, acreage, soil classification, and primary crop.'
    },
    {
      number: '02',
      title: 'Enter Farm Conditions',
      desc: 'Input nitrogen, phosphorus, potassium, soil pH, moisture, and local climate readings.'
    },
    {
      number: '03',
      title: 'AgriSense Analyzes the Data',
      desc: 'Our intelligent algorithms cross-reference soil features against agro-climatic decision models.'
    },
    {
      number: '04',
      title: 'Receive Smart Recommendations',
      desc: 'Obtain actionable crop choices, optimized irrigation timing, and early disease risk warnings.'
    },
  ];

  const benefits = [
    {
      title: 'Better Crop Selection',
      desc: 'Target crops scientifically matched to your soil chemistry and local rain patterns.',
      stat: '91% Match Rate',
      icon: Sprout
    },
    {
      title: 'Smarter Water Usage',
      desc: 'Avoid over-irrigation when rainfall is imminent, conserving precious water resources.',
      stat: '30% Water Saved',
      icon: Droplets
    },
    {
      title: 'Early Risk Awareness',
      desc: 'Anticipate fungal spore surges, heat waves, and moisture depletion before stress shows.',
      stat: '48h Early Warning',
      icon: AlertTriangle
    },
    {
      title: 'Data-Driven Farming',
      desc: 'Replace guesswork with empirical soil nutrients and environmental trend telemetry.',
      stat: 'Historical Trends',
      icon: BarChart3
    },
    {
      title: 'Easy Farm Monitoring',
      desc: 'Manage multiple plots, zones, and parcels through a unified dashboard.',
      stat: 'Multi-Parcel View',
      icon: Layers
    },
    {
      title: 'Simple Decision Support',
      desc: 'Clear, human-readable recommendations without confusing scientific jargon.',
      stat: 'Actionable Advice',
      icon: Shield
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
        {/* Soft background glow spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-emerald-100/60 to-agri-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs sm:text-sm font-bold shadow-sm">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>AI-Powered Agricultural Decision Support</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 font-display tracking-tight leading-[1.12]">
                Smarter Farming for a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-agri-800 via-emerald-600 to-teal-600">
                  Healthier Tomorrow
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Make confident farming decisions with intelligent crop recommendations, weather-driven irrigation guidance, environmental risk alerts, and easy-to-understand farm analytics.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-95 rounded-2xl shadow-lg shadow-agri-800/15 transition-all duration-200"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#features"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-2xl shadow-sm transition-all duration-200"
                >
                  Explore Features
                </a>
              </div>

              {/* Trust stats badge */}
              <div className="pt-6 border-t border-gray-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-2xl font-extrabold text-gray-900 font-display">90%+</div>
                  <div className="text-xs text-gray-500 font-medium">Model Precision</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-gray-900 font-display">24/7</div>
                  <div className="text-xs text-gray-500 font-medium">Weather Tracking</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-gray-900 font-display">30%</div>
                  <div className="text-xs text-gray-500 font-medium">Irrigation Saved</div>
                </div>
              </div>
            </div>

            {/* Right Hero: Visual Showcase with Floating Cards */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Visual Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
                    alt="Green Valley Agriculture"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Live Telemetry • Kandy Parcel
                    </span>
                    <h3 className="text-xl font-bold font-display text-white mt-1">
                      Green Valley Paddy Parcel
                    </h3>
                    <p className="text-xs text-gray-200 mt-1">
                      Optimal soil conditions for Rice (Oryza sativa)
                    </p>
                  </div>
                </div>

                {/* Floating Card 1: Crop Suitability */}
                <div className="absolute -top-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-subtle-pulse">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Crop Suitability
                    </span>
                    <div className="text-sm font-extrabold text-gray-900 font-display flex items-center gap-1.5">
                      <span>Rice</span>
                      <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-md">91%</span>
                    </div>
                  </div>
                </div>

                {/* Floating Card 2: Rain Expected */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100">
                    <CloudSun className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Rain Expected
                    </span>
                    <div className="text-sm font-extrabold text-gray-900 font-display">
                      18 mm (85% Prob)
                    </div>
                  </div>
                </div>

                {/* Floating Card 3: Irrigation Delay */}
                <div className="absolute -top-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Irrigation
                    </span>
                    <div className="text-xs font-extrabold text-amber-700 font-display">
                      Delay Recommended
                    </div>
                  </div>
                </div>

                {/* Floating Card 4: Crop Health */}
                <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Crop Health
                    </span>
                    <div className="text-sm font-extrabold text-emerald-700 font-display">
                      87% • Excellent
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-display tracking-tight mt-3">
              Everything You Need to Make Smarter Farm Decisions
            </h2>
            <p className="mt-3 text-base text-gray-600">
              AgriSense integrates soil nutrients, microclimate observations, and predictive models into actionable recommendations for farmers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`bg-[#FBFDFB] rounded-3xl p-6 border ${feat.border} hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-2xl ${feat.lightBg} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}>
                        <Icon className="w-6 h-6 text-gray-800" />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-500 bg-white px-2.5 py-1 rounded-full border border-gray-100">
                        {feat.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 font-display group-hover:text-emerald-800 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-100">
                    <Link
                      to={feat.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-agri-800 group-hover:text-emerald-600 transition-colors"
                    >
                      <span>Explore Module</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-24 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-display tracking-tight mt-3">
              How AgriSense Delivers Value
            </h2>
            <p className="mt-3 text-base text-gray-600">
              From soil testing to precision decision-support, our workflow is simple, fast, and transparent.
            </p>
          </div>

          {/* Connected Steps */}
          <div className="relative">
            {/* Desktop connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200 -translate-y-8 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((st, idx) => (
                <div
                  key={st.number}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col text-center items-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-agri-800 to-emerald-700 text-white font-extrabold font-display text-lg flex items-center justify-center shadow-md shadow-emerald-900/10 mb-4">
                    {st.number}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 font-display mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section id="benefits" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Side Visual */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Measurable Impact
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-display tracking-tight">
                Designed to Modernize Smallholder & Commercial Agriculture
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                By bridging agronomy science with intelligent software algorithms, AgriSense enables farmers to boost productivity while adopting sustainable, resource-efficient practices.
              </p>

              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80"
                  alt="Farmer inspecting crop health"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

            {/* Right Side 6 Benefits Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className="p-5 rounded-2xl bg-[#F9FBF9] border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-white border border-gray-100 shadow-sm text-emerald-700">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        {b.stat}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 font-display">
                      {b.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section id="about" className="py-20 bg-[#F8FAF9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agri-50 border border-agri-200/60 text-agri-800 text-xs font-bold">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <span>Agronomic Architecture</span>
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 font-display tracking-tight">
            Built on Rigorous Agricultural Science
          </h2>

          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AgriSense combines farm telemetry, soil nutrient ratios (N, P, K), soil pH levels, and meteorological observations into structured decision rules. All predictions are tailored for decision support to assist growers in making educated, context-sensitive agricultural interventions.
          </p>

          <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm max-w-3xl mx-auto text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-gray-900 font-display">
                Try with our Pre-Loaded Demo Farm
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                Explore Green Valley Farm (Rice, Kandy) with sample telemetry ready to run.
              </div>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-agri-800 hover:bg-agri-900 rounded-xl transition-all duration-200 flex-shrink-0"
            >
              <span>Instant Demo Login</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION SECTION */}
      <section className="py-20 bg-gradient-to-br from-agri-900 via-agri-800 to-emerald-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto text-emerald-300">
            <Sprout className="w-6 h-6" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white">
            Ready to Make Smarter Farming Decisions?
          </h2>

          <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
            Join forward-thinking farmers leveraging predictive decision support to protect their crops, optimize irrigation, and boost farm yield.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-agri-900 bg-emerald-400 hover:bg-emerald-300 rounded-2xl shadow-xl transition-all duration-200 active:scale-95"
            >
              <span>Create Your Free Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl backdrop-blur-md transition-all duration-200"
            >
              <span>Demo Login</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
