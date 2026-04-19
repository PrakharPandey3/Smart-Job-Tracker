# 🎯 JobTrackr — Smart Job Tracker Dashboard

A production-grade React + Vite job application tracker with a sleek dark UI.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| Vite + React 18 | Build tool + UI framework |
| Tailwind CSS | Styling (zero other CSS libraries) |
| React Router DOM v6 | Client-side routing |
| React Hook Form + Yup | Form handling & validation |
| Recharts | Charts & analytics |
| React Toastify | Toast notifications |
| date-fns | Date formatting |
| Axios | HTTP requests |

## ✨ Features

- **Dashboard** — Stats overview, recent apps, upcoming interviews, activity charts
- **Applications List** — Grid view with search, filters, sort, tabs by status
- **Add / Edit** — Full form with validation using react-hook-form + yup
- **Analytics** — Pie chart, area chart, bar chart, conversion funnel, salary insights
- **Bookmarks** — Save important applications
- **Persistent Storage** — localStorage keeps data across sessions
- **Company Logos** — Auto-fetched via Clearbit API
- **Debounced Search** — Performance-optimized search hook
- **Responsive** — Mobile-first layout

## 📁 Folder Structure

```
src/
├── components/      # Reusable UI components
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   ├── SearchBar.jsx
│   ├── Filters.jsx
│   ├── Charts.jsx
│   ├── StatsCard.jsx
│   ├── ApplicationForm.jsx
│   ├── EmptyState.jsx
│   └── LoadingSpinner.jsx
├── pages/           # Route-level page components
│   ├── Dashboard.jsx
│   ├── Applications.jsx
│   ├── AddApplication.jsx
│   ├── EditApplication.jsx
│   └── Analytics.jsx
├── context/         # Global state (Context API)
│   └── ApplicationContext.jsx
├── hooks/           # Custom React hooks
│   ├── useApplications.js
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── services/        # API integrations
│   └── api.js
└── utils/           # Helpers & constants
    └── helpers.js
```

## 🎨 Design

- **Theme**: Dark mode — `#07070f` background with purple accents
- **Font**: Syne (display) + DM Sans (body)
- **Glassmorphism** navbar, card-shine effects, ambient glow backgrounds
