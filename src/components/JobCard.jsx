import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDate, formatSalary, getStatusColor, getPlatformColor } from '../utils/helpers'
import { useApplications } from '../hooks/useApplications'
import { getCompanyLogo } from '../services/api'

export default function JobCard({ job }) {
  const { deleteApplication, toggleBookmark } = useApplications()
  const [imgErr, setImgErr] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const initials = job.company?.slice(0, 2).toUpperCase() || 'JB'

  return (
    <div className="group relative bg-bg-card border border-bg-border rounded-2xl p-5 hover:border-accent-purple/30 hover:shadow-glow transition-all duration-300 card-shine animate-slide-up">
      <div className="flex items-start gap-4">
        {/* Company Logo */}
        <div className="flex-shrink-0">
          {!imgErr ? (
            <img
              src={getCompanyLogo(job.company)}
              alt={job.company}
              onError={() => setImgErr(true)}
              className="w-11 h-11 rounded-xl object-contain bg-white/5 border border-bg-border p-1.5"
            />
          ) : (
            <div className="w-11 h-11 rounded-xl bg-accent-purple/20 border border-accent-purple/30 flex items-center justify-center text-accent-light text-xs font-display font-bold">
              {initials}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-white text-sm truncate">{job.company}</h3>
              <p className="text-gray-400 text-sm truncate">{job.role}</p>
            </div>

            {/* Status */}
            <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
              {job.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {/* Platform */}
            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${getPlatformColor(job.platform)}`}>
              {job.platform}
            </span>

            {/* Location */}
            {job.locationType && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs text-gray-400 bg-white/5">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <circle cx="5" cy="4" r="1.5" stroke="currentColor" strokeWidth="1"/>
                  <path d="M5 1C3.3 1 2 2.3 2 4c0 2.5 3 5 3 5s3-2.5 3-5c0-1.7-1.3-3-3-3z" stroke="currentColor" strokeWidth="1"/>
                </svg>
                {job.locationType}
              </span>
            )}

            {/* Salary */}
            {job.salary > 0 && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs text-emerald-400 bg-emerald-500/10">
                {formatSalary(job.salary)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-bg-border">
            <p className="text-xs text-gray-500">
              Applied {formatDate(job.appliedDate)}
            </p>

            <div className="flex items-center gap-1">
              {/* Bookmark */}
              <button
                onClick={() => toggleBookmark(job.id)}
                className={`p-1.5 rounded-lg transition-all duration-200 ${
                  job.bookmarked
                    ? 'text-pink-400 bg-pink-500/10'
                    : 'text-gray-500 hover:text-pink-400 hover:bg-pink-500/10'
                }`}
                title="Bookmark"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill={job.bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4">
                  <path d="M2 2h9v10l-4.5-3L2 12V2z" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Edit */}
              <Link
                to={`/applications/${job.id}`}
                className="p-1.5 rounded-lg text-gray-500 hover:text-accent-light hover:bg-accent-purple/10 transition-all duration-200"
                title="Edit"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M9 1.5l2.5 2.5-7 7H2v-2.5l7-7z" strokeLinejoin="round"/>
                </svg>
              </Link>

              {/* Delete */}
              {!showConfirm ? (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Delete"
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M2 4h9M4 4V2h5v2M5 6.5v3M8 6.5v3M3.5 4l.5 7h5l.5-7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => deleteApplication(job.id)}
                    className="px-2 py-1 rounded-lg text-xs bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="px-2 py-1 rounded-lg text-xs bg-bg-elevated text-gray-400 hover:text-white transition-all"
                  >
                    No
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Interview date */}
          {job.interviewDate && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-400/80 bg-amber-500/10 rounded-lg px-2.5 py-1.5 border border-amber-500/20">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <rect x="1" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <path d="M3.5 1v2M7.5 1v2M1 5h9" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              Interview: {formatDate(job.interviewDate)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
