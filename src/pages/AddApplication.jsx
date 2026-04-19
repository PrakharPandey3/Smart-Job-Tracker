import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import ApplicationForm from '../components/ApplicationForm'

export default function AddApplication() {
  const { addApplication } = useApplications()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 400))
    addApplication(data)
    setIsLoading(false)
    navigate('/applications')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Back */}
      <Link
        to="/applications"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors group"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Applications
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-accent-purple/20 border border-accent-purple/30 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-accent-light">
              <rect x="2" y="4" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 4V3a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-white">Track New Job</h1>
            <p className="text-gray-500 text-sm">Add a new application to your tracker</p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
        <ApplicationForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  )
}
