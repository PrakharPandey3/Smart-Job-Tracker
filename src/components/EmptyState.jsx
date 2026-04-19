import React from 'react'
import { Link } from 'react-router-dom'

export default function EmptyState({ title = 'No applications found', description = 'Start tracking your job applications.', actionLabel = 'Add Your First Job', actionTo = '/applications/new' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center mb-4">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-accent-purple">
          <rect x="4" y="6" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M9 12h10M9 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M18 3v4M10 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <h3 className="font-display font-semibold text-white text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm max-w-xs mb-6">{description}</p>
      <Link
        to={actionTo}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-purple hover:bg-accent-violet text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-glow-sm"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        {actionLabel}
      </Link>
    </div>
  )
}
