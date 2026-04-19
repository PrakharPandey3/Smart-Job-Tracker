import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { useDebounce } from '../hooks/useDebounce'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import JobCard from '../components/JobCard'
import EmptyState from '../components/EmptyState'

const TABS = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected', 'Bookmarked']
const SORT_OPTIONS = [
  { value: 'appliedDate_desc', label: 'Newest First' },
  { value: 'appliedDate_asc', label: 'Oldest First' },
  { value: 'company_asc', label: 'Company A–Z' },
  { value: 'salary_desc', label: 'Highest Salary' },
]

export default function Applications() {
  const { applications } = useApplications()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({})
  const [sort, setSort] = useState('appliedDate_desc')
  const [activeTab, setActiveTab] = useState('All')

  const debouncedSearch = useDebounce(searchQuery, 400)

  const filtered = useMemo(() => {
    let result = [...applications]

    // Tab filter
    if (activeTab === 'Bookmarked') {
      result = result.filter((a) => a.bookmarked)
    } else if (activeTab !== 'All') {
      result = result.filter((a) => a.status === activeTab)
    }

    // Search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        (a) =>
          a.company?.toLowerCase().includes(q) ||
          a.role?.toLowerCase().includes(q) ||
          a.location?.toLowerCase().includes(q)
      )
    }

    // Filters
    if (filters.status) result = result.filter((a) => a.status === filters.status)
    if (filters.platform) result = result.filter((a) => a.platform === filters.platform)
    if (filters.locationType) result = result.filter((a) => a.locationType === filters.locationType)
    if (filters.bookmarked) result = result.filter((a) => a.bookmarked)

    // Sort
    const [field, dir] = sort.split('_')
    result.sort((a, b) => {
      if (field === 'appliedDate') {
        const diff = new Date(a.appliedDate) - new Date(b.appliedDate)
        return dir === 'asc' ? diff : -diff
      }
      if (field === 'salary') return (b.salary || 0) - (a.salary || 0)
      if (field === 'company') return a.company?.localeCompare(b.company)
      return 0
    })

    return result
  }, [applications, debouncedSearch, filters, sort, activeTab])

  const tabCounts = useMemo(() => ({
    All: applications.length,
    Applied: applications.filter((a) => a.status === 'Applied').length,
    Interviewing: applications.filter((a) => a.status === 'Interviewing').length,
    Offer: applications.filter((a) => a.status === 'Offer').length,
    Rejected: applications.filter((a) => a.status === 'Rejected').length,
    Bookmarked: applications.filter((a) => a.bookmarked).length,
  }), [applications])

  const tabColors = {
    All: '',
    Applied: 'text-blue-400',
    Interviewing: 'text-amber-400',
    Offer: 'text-emerald-400',
    Rejected: 'text-red-400',
    Bookmarked: 'text-pink-400',
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Applications</h1>
          <p className="text-gray-500 text-sm mt-0.5">{applications.length} total tracked</p>
        </div>
        <Link
          to="/applications/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-purple hover:bg-accent-violet text-white text-sm font-medium rounded-xl transition-all shadow-glow-sm"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 1v11M1 6.5h11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          Add Job
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-5 scrollbar-none">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              activeTab === tab
                ? 'bg-accent-purple/20 text-accent-light border border-accent-purple/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab}
            <span className={`text-xs px-1.5 py-0.5 rounded-full bg-bg-elevated ${activeTab === tab ? 'text-accent-light' : tabColors[tab] || 'text-gray-500'}`}>
              {tabCounts[tab]}
            </span>
          </button>
        ))}
      </div>

      {/* Search + Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <div className="flex items-center gap-2 flex-shrink-0">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 bg-bg-elevated border border-bg-border rounded-xl text-sm text-gray-300 focus:outline-none focus:border-accent-purple/50 cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-5">
        <Filters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({})}
        />
      </div>

      {/* Results info */}
      {(debouncedSearch || Object.values(filters).some(Boolean)) && (
        <p className="text-xs text-gray-500 mb-4">
          Showing <span className="text-white font-medium">{filtered.length}</span> result{filtered.length !== 1 ? 's' : ''}
          {debouncedSearch && <> for "<span className="text-accent-light">{debouncedSearch}</span>"</>}
        </p>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No applications found"
          description={debouncedSearch ? `No results for "${debouncedSearch}"` : 'Try adjusting your filters or add a new application.'}
          actionLabel="Add New Application"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((job, i) => (
            <div key={job.id} style={{ animationDelay: `${i * 40}ms` }}>
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
