# 🌱 AgriSense – Intelligent Crop Decision Platform

> **"Smarter Farming for a Healthier Tomorrow"**  
> An AI-powered agricultural decision-support web platform that empowers farmers and agronomists to optimize crop selection, schedule precision irrigation, monitor microclimates, and anticipate environmental hazards through integrated telemetry and predictive decision rules.

---

## 🚀 Live Demo & Presentation Highlights

- **Aesthetic Direction:** Modern Agricultural SaaS design featuring deep forest green (`#1B4332`), emerald accents (`#10B981`), soft off-white surfaces (`#F8FAF9`), glassmorphism, and responsive card layouts.
- **Decision Support Tone:** Adheres strictly to advisory terminology (*"Recommended"*, *"Estimated"*, *"Potential Risk"*, *"Conditions may indicate..."*).
- **Target Audience:** Portfolio showcase for LinkedIn, GitHub, internships, university projects, and Agritech research.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework & Tooling** | [React.js](https://react.dev/) + [Vite](https://vitejs.dev/) |
| **Styling & Design System** | [Tailwind CSS](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| **Routing** | [React Router v6](https://reactrouter.com/) (Public + Protected Routes) |
| **Visualizations & Charts** | [Recharts](https://recharts.org/) (Multi-line telemetry, rainfall bar charts, risk donuts) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Data & HTTP Client** | [Axios](https://axios-http.com/) (configured with JWT interceptors for FastAPI) |
| **State Management** | React Context API (`AuthContext`, `FarmContext`, `NotificationContext`) + `localStorage` |

---

## 📁 Project Architecture & Folder Structure

```
AgriSense/
├── public/
├── src/
│   ├── assets/                 # Brand assets & illustrations
│   ├── components/
│   │   ├── common/             # 20+ Reusable UI elements
│   │   │   ├── AlertCard.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── ChartCard.jsx
│   │   │   ├── CircularProgress.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FarmCard.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ForecastCard.jsx
│   │   │   ├── FormInput.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── RecommendationCard.jsx
│   │   │   ├── SelectInput.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── WeatherCard.jsx
│   │   ├── farms/              # Domain modals
│   │   │   ├── AddFarmModal.jsx
│   │   │   └── EditFarmModal.jsx
│   │   └── ProtectedRoute.jsx  # Route guard with session verification
│   ├── context/
│   │   ├── AuthContext.jsx     # Authentication & demo session management
│   │   ├── FarmContext.jsx     # Active farm context, CRUD & state
│   │   └── NotificationContext.jsx # Toast notices & unread alerts
│   ├── data/
│   │   └── mockData.js         # Realistic agro-climatic dataset (Kandy, Matale, Kurunegala)
│   ├── layouts/
│   │   ├── DashboardLayout.jsx # Authenticated frame (Sidebar + Topbar + Toast)
│   │   └── PublicLayout.jsx    # Public landing page frame (Navbar + Footer)
│   ├── pages/
│   │   ├── LandingPage.jsx     # Hero, Features, 4-Step Process, Benefits, CTA
│   │   ├── LoginPage.jsx       # Split-screen auth with 1-click demo fill
│   │   ├── RegisterPage.jsx    # Validation & onboarding
│   │   ├── DashboardPage.jsx   # Overview, Crop health dial, 5-day forecast, advice
│   │   ├── FarmsPage.jsx       # Farm grid, search, crop filtering, CRUD
│   │   ├── FarmDetailsPage.jsx # Individual parcel telemetry & trend graphs
│   │   ├── CropRecommendationPage.jsx # 2-col ML analysis engine (N, P, K, pH)
│   │   ├── IrrigationAdvisorPage.jsx  # Moisture vs Rain Probability decision rules
│   │   ├── WeatherPage.jsx     # Real-time agro-meteorology & 5-day forecast
│   │   ├── AlertsPage.jsx      # Categorized risk warning center
│   │   ├── AnalyticsPage.jsx   # Long-term environmental telemetry & history
│   │   ├── ProfilePage.jsx     # Farmer account profile & notification preferences
│   │   └── NotFoundPage.jsx    # 404 Error handler
│   ├── services/               # Modular service layer ready for FastAPI
│   │   ├── alertService.js
│   │   ├── analyticsService.js
│   │   ├── api.js              # Axios instance with interceptors & baseURL
│   │   ├── authService.js
│   │   ├── farmService.js
│   │   ├── recommendationService.js
│   │   └── weatherService.js
│   ├── App.jsx                 # Route registry & provider root
│   ├── index.css               # Tailwind directives & glassmorphism utilities
│   └── main.jsx                # Application entrypoint
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## ⚡ Quick Start Guide

### 1. Prerequisites
Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed on your machine.

### 2. Install Dependencies
Open your preferred terminal in this directory (`c:\Users\Chathuri\Desktop\AgriSense`) and run:
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The application will launch automatically at:
**[http://localhost:3000](http://localhost:3000)**

---

## 🔑 Account Access

Create an account from the Register page, then sign in with the email and password used during registration. The backend provides JWT-based signup and login.

---

## 🗺️ Application Routes

### Public Routes
- `/` – Marketing Landing Page (Hero, Features, How It Works, Benefits, Call to Action, Footer)
- `/login` – Split-screen Sign In with form validation & quick demo credentials
- `/register` – New Farmer Account Registration

### Protected Routes (Requires Login)
- `/dashboard` – Executive Overview with greeting, 4 telemetry stat cards, circular crop health dial (87%), 5-day weather cards, prominent recommendation, quick actions, and recent alerts
- `/farms` – Farm Parcel Manager (Add farm modal, edit modal, delete dialog, crop filter, search)
- `/farms/:id` – Deep-dive parcel analysis with historical 7-day environmental telemetry charts
- `/crop-recommendation` – Two-column ML classification simulator (N, P, K, pH, Temp, Humidity, Rain) with "Why Rice?" explanatory factors & save recommendation feature
- `/irrigation` – Smart Irrigation Advisor evaluating soil moisture vs 24h precipitation probability
- `/weather` – Weather intelligence station, 5-day cards, and multi-line Recharts graph
- `/alerts` – Environmental risk warning hub (Weather, Disease, Soil, Crop risks) with read/unread tracking
- `/analytics` – Multi-range farm analytics (7 Days, 30 Days, 3 Months) with Area, Bar, and Donut charts
- `/profile` – Farmer profile management, password updates, and notification toggles

---

## 🔌 FastAPI Backend Connection

The registration form connects to `POST /api/v1/auth/signup`. Set the backend URL in a frontend `.env` file (copy `.env.example`) and run the FastAPI backend:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Signup sends `full_name`, `email`, `phone_number`, and `password`, then stores the returned JWT and user in local storage. The Axios client attaches that token to later requests. Other frontend service calls still use mock data until their backend endpoints are implemented.

---

## 📜 License
© 2026 AgriSense. All rights reserved. Built for modern agricultural excellence.
