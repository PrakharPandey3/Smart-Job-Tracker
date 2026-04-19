import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/applications/new', label: 'Add New' },
  { to: '/analytics', label: 'Analytics' },
]

export default function Navbar() {
  const location = useLocation()
  const { getStats } = useApplications()
  const stats = getStats()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass border-b border-bg-border">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <NavLink to="/dashboard" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-accent-purple flex items-center justify-center shadow-glow-sm">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 2h10a1 1 0 011 1v2H2V3a1 1 0 011-1z" fill="white" fillOpacity="0.9"/>
                <rect x="2" y="5" width="12" height="9" rx="1" fill="white" fillOpacity="0.2" stroke="white" strokeOpacity="0.4" strokeWidth="0.5"/>
                <path d="M5 8.5h6M5 11h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display font-700 text-lg text-white tracking-tight">
              JobTrackr
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-accent-glow text-accent-light border border-accent-purple/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-elevated border border-bg-border text-xs text-gray-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{stats.total} tracked</span>
            </div>

            <NavLink to="/applications/new">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-purple hover:bg-accent-violet text-white text-sm font-medium transition-all duration-200 shadow-glow-sm">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Add Job
              </button>
            </NavLink>

            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-purple to-violet-400 flex items-center justify-center text-white text-xs font-display font-bold cursor-pointer">
              U
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              {menuOpen
                ? <path fillRule="evenodd" clipRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"/>
                : <path fillRule="evenodd" clipRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
              }
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 pb-4 border-t border-bg-border animate-fade-in">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium mb-1 transition-all ${
                    isActive
                      ? 'bg-accent-glow text-accent-light'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
