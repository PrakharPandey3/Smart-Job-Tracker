import React, { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import ApplicationForm from '../components/ApplicationForm'
import EmptyState from '../components/EmptyState'

export default function EditApplication() {
  const { id } = useParams()
  const { getApplication, updateApplication, deleteApplication } = useApplications()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  const app = getApplication(id)

  if (!app) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <EmptyState
          title="Application not found"
          description="This application may have been deleted."
          actionLabel="Back to Applications"
          actionTo="/applications"
        />
      </div>
    )
  }

  const handleSubmit = async (data) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 400))
    updateApplication(id, data)
    setIsLoading(false)
    navigate('/applications')
  }

  const handleDelete = () => {
    deleteApplication(id)
    navigate('/applications')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <Link
        to="/applications"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors group"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Applications
      </Link>

      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-purple/20 border border-accent-purple/30 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-accent-light">
              <path d="M13 2.5l2.5 2.5-9 9H4v-2.5l9-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-white">Edit Application</h1>
            <p className="text-gray-500 text-sm">{app.company} — {app.role}</p>
          </div>
        </div>

        {!showDelete ? (
          <button
            onClick={() => setShowDelete(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-all"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 4h9M4 4V2h5v2M5 6.5v3M8 6.5v3M3.5 4l.5 7h5l.5-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Delete
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Are you sure?</span>
            <button
              onClick={handleDelete}
              className="px-3 py-1.5 rounded-lg text-xs bg-red-500 text-white hover:bg-red-600 transition-all font-medium"
            >
              Yes, delete
            </button>
            <button
              onClick={() => setShowDelete(false)}
              className="px-3 py-1.5 rounded-lg text-xs bg-bg-elevated text-gray-400 hover:text-white border border-bg-border transition-all"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
        <ApplicationForm
          defaultValues={app}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}
