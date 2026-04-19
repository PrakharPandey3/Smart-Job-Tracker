import React from 'react'

export default function StatsCard({ label, value, sub, icon, accent = 'purple', trend }) {
  const accentMap = {
    purple: 'from-accent-purple/20 to-accent-purple/5 border-accent-purple/20 text-accent-light',
    blue: 'from-blue-600/20 to-blue-600/5 border-blue-500/20 text-blue-400',
    amber: 'from-amber-600/20 to-amber-600/5 border-amber-500/20 text-amber-400',
    emerald: 'from-emerald-600/20 to-emerald-600/5 border-emerald-500/20 text-emerald-400',
    red: 'from-red-600/20 to-red-600/5 border-red-500/20 text-red-400',
    pink: 'from-pink-600/20 to-pink-600/5 border-pink-500/20 text-pink-400',
  }

  const iconBg = {
    purple: 'bg-accent-purple/20 text-accent-light',
    blue: 'bg-blue-600/20 text-blue-400',
    amber: 'bg-amber-600/20 text-amber-400',
    emerald: 'bg-emerald-600/20 text-emerald-400',
    red: 'bg-red-600/20 text-red-400',
    pink: 'bg-pink-600/20 text-pink-400',
  }

  return (
    <div className={`relative rounded-2xl border bg-gradient-to-br p-5 card-shine ${accentMap[accent]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-display font-bold text-white">{value}</p>
          {sub && (
            <p className="text-xs text-gray-500 mt-1">{sub}</p>
          )}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                {trend >= 0
                  ? <path d="M6 2L10 7H2L6 2z"/>
                  : <path d="M6 10L2 5H10L6 10z"/>
                }
              </svg>
              {Math.abs(trend)}% this month
            </div>
          )}
        </div>
        {icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${iconBg[accent]}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
