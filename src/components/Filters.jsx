import React from 'react'
import { STATUSES, PLATFORMS, LOCATION_TYPES } from '../utils/helpers'

export default function Filters({ filters, onChange, onReset }) {
  const hasFilters = filters.status || filters.platform || filters.locationType || filters.bookmarked

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {/* Status Filter */}
      <select
        value={filters.status || ''}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        className="px-3 py-2 bg-bg-elevated border border-bg-border rounded-xl text-sm text-gray-300 focus:outline-none focus:border-accent-purple/50 cursor-pointer transition-all"
      >
        <option value="">All Status</option>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {/* Platform Filter */}
      <select
        value={filters.platform || ''}
        onChange={(e) => onChange({ ...filters, platform: e.target.value })}
        className="px-3 py-2 bg-bg-elevated border border-bg-border rounded-xl text-sm text-gray-300 focus:outline-none focus:border-accent-purple/50 cursor-pointer transition-all"
      >
        <option value="">All Platforms</option>
        {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>

      {/* Location Type */}
      <select
        value={filters.locationType || ''}
        onChange={(e) => onChange({ ...filters, locationType: e.target.value })}
        className="px-3 py-2 bg-bg-elevated border border-bg-border rounded-xl text-sm text-gray-300 focus:outline-none focus:border-accent-purple/50 cursor-pointer transition-all"
      >
        <option value="">All Locations</option>
        {LOCATION_TYPES.map((l) => <option key={l} value={l}>{l}</option>)}
      </select>

      {/* Bookmarked toggle */}
      <button
        onClick={() => onChange({ ...filters, bookmarked: !filters.bookmarked })}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
          filters.bookmarked
            ? 'bg-pink-600/20 border-pink-500/30 text-pink-400'
            : 'bg-bg-elevated border-bg-border text-gray-400 hover:text-white'
        }`}
      >
        <svg width="13" height="13" viewBox="0 0 13 13" fill={filters.bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4">
          <path d="M2 2h9v10l-4.5-3L2 12V2z" strokeLinejoin="round"/>
        </svg>
        Saved
      </button>

      {/* Reset */}
      {hasFilters && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-500 hover:text-white hover:bg-white/5 transition-all border border-transparent"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2 2l9 9M11 2L2 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          Clear
        </button>
      )}
    </div>
  )
}
