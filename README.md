# 🎯 JobTrackr — Smart Job Tracker Dashboard

<div align="center">

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

**A production-grade React dashboard to track every job application — from applied to offer.**

[🚀 Live Demo](https://smart-jobtracker.netlify.app/)

</div>

---

## 📸 Preview

> Dark-themed dashboard with analytics, live search, filtered job cards, and company logo auto-fetch.

```
Dashboard → Applications → Analytics → Add/Edit
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 📋 **Job Tracking** | Add, edit, delete applications with full metadata |
| 🔍 **Debounced Search** | Instant search by company, role, or location |
| 🏷️ **Filters & Tabs** | Filter by status, platform, location type; pipeline tabs |
| 📊 **Analytics** | Pie chart, area chart, bar chart, salary insights, conversion funnel |
| 🔖 **Bookmarks** | Save important applications for quick access |
| 💾 **Persistent Storage** | Data survives page refreshes via `localStorage` |
| 🖼️ **Company Logos** | Auto-fetched from Clearbit API with initials fallback |
| 🎨 **Dark UI** | Polished dark theme with Syne + DM Sans fonts |
| 📱 **Responsive** | Mobile-first layout, collapsible nav |
| 🔔 **Toast Notifications** | Feedback on every create, update, delete action |

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/your-username/smart-job-tracker.git
cd smart-job-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

> **Requirements:** Node.js 18+ and npm 8+

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18 + Vite 5 |
| **Styling** | Tailwind CSS 3 (utility-only, zero custom CSS libraries) |
| **Routing** | React Router DOM v6 |
| **Forms** | React Hook Form + Yup validation |
| **Charts** | Recharts (Pie, Area, Bar) |
| **HTTP** | Axios |
| **Dates** | date-fns |
| **Notifications** | React Toastify |
| **Fonts** | Syne (display) + DM Sans (body) via Google Fonts |

---

## 📁 Folder Structure

```
src/
├── components/             # Reusable UI building blocks
│   ├── Navbar.jsx          # Sticky top nav with mobile menu
│   ├── JobCard.jsx         # Individual job card with actions
│   ├── SearchBar.jsx       # Controlled search input
│   ├── Filters.jsx         # Status / platform / location dropdowns
│   ├── Charts.jsx          # Pie, Area, Bar chart wrappers
│   ├── StatsCard.jsx       # Single metric display card
│   ├── ApplicationForm.jsx # Validated add/edit form
│   ├── EmptyState.jsx      # Empty list fallback
│   └── LoadingSpinner.jsx  # Animated loader
│
├── pages/                  # One component per route
│   ├── Dashboard.jsx       # Overview: stats + charts + recent activity
│   ├── Applications.jsx    # List: search + filter + sort + tabs
│   ├── AddApplication.jsx  # Form to create a new job entry
│   ├── EditApplication.jsx # Pre-filled form to update a job entry
│   └── Analytics.jsx       # Deep charts + salary + funnel insights
│
├── context/
│   └── ApplicationContext.jsx  # Global state: all CRUD + stats logic
│
├── hooks/
│   ├── useApplications.js  # Shortcut to ApplicationContext
│   ├── useDebounce.js      # 400ms search debounce
│   └── useLocalStorage.js  # State synced with browser storage
│
├── services/
│   └── api.js              # Clearbit logo + DummyJSON mock data
│
├── utils/
│   └── helpers.js          # formatDate, formatSalary, color helpers, constants
│
├── App.jsx                 # Root: routing + context + toast container
├── main.jsx                # React DOM entry point
└── index.css               # Tailwind imports + custom utility classes
```

---

## 📄 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | → `/dashboard` | Redirect |
| `/dashboard` | Dashboard | Stats grid, charts, recent apps, upcoming interviews |
| `/applications` | Applications | Full list with search, filter, sort, pipeline tabs |
| `/applications/new` | Add Application | Form with validation to track a new job |
| `/applications/:id` | Edit Application | Pre-filled form to update or delete a job |
| `/analytics` | Analytics | Detailed charts, conversion funnel, salary insights |

---

## 🧠 React Concepts Used

### Hooks
| Hook | Where Used |
|------|-----------|
| `useState` | Search query, filters, active tab, modal states |
| `useEffect` | Debounce timer in `useDebounce.js` |
| `useMemo` | Filtered + sorted job list, tab counts |
| `useCallback` | All CRUD functions in context |
| `useContext` + `createContext` | Global application state |
| `useNavigate` | Redirect after form submit |
| `useParams` | Read job `:id` from URL in Edit page |

### Patterns
- **Context API** — single global store, no prop drilling
- **Controlled Inputs** — React owns all input values
- **Immutable Updates** — `map`, `filter`, spread operator for state changes
- **Conditional Rendering** — `&&` and ternary for dynamic UI
- **Custom Hooks** — encapsulate reusable logic (`useDebounce`, `useLocalStorage`)
- **Lazy State Initialization** — `useState(() => ...)` for localStorage reads

---

## 📦 Data Model

```js
{
  id:            "job_1706000000_x7k2m9",  // auto-generated
  company:       "Google",
  role:          "Frontend Engineer",
  location:      "Bengaluru",
  locationType:  "Hybrid",                 // Remote | Hybrid | On-site
  salary:        2800000,                  // annual, in INR
  platform:      "LinkedIn",              // LinkedIn | Indeed | Naukri | ...
  status:        "Interviewing",          // Applied | Interviewing | Offer | Rejected
  appliedDate:   "2025-01-15",
  interviewDate: "2025-01-28",            // nullable
  notes:         "L4 position. Strong match.",
  bookmarked:    true
}
```

---

## 🌐 External APIs

| API | Usage | Docs |
|-----|-------|------|
| [Clearbit Logo API](https://clearbit.com/logo) | Auto-fetch company logos | `https://logo.clearbit.com/{domain}` |
| [DummyJSON](https://dummyjson.com) | Mock job listings for demo | `https://dummyjson.com/products` |

Both APIs are free and require no API key.

---

## 🧪 Available Scripts

```bash
npm run dev      # Start development server (localhost:5173)
npm run build    # Build for production → dist/
npm run preview  # Preview production build locally
```

---

<div align="center">

Made with ❤️ using React + Vite + Tailwind CSS

</div>
