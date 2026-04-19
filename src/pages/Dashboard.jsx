import React from 'react'
import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import StatsCard from '../components/StatsCard'
import { MonthlyAreaChart, StatusPieChart, StatusLegend } from '../components/Charts'
import { formatDate, formatSalary, getStatusColor, getStatusDot } from '../utils/helpers'
import { getCompanyLogo } from '../services/api'

function CompanyAvatar({ company }) {
  const [err, setErr] = React.useState(false)
  if (err) {
    return (
      <div className="w-8 h-8 rounded-lg bg-accent-purple/20 border border-accent-purple/30 flex items-center justify-center text-accent-light text-xs font-display font-bold flex-shrink-0">
        {company?.slice(0, 2).toUpperCase()}
      </div>
    )
  }
  return (
    <img
      src={getCompanyLogo(company)}
      alt={company}
      onError={() => setErr(true)}
      className="w-8 h-8 rounded-lg object-contain bg-white/5 border border-bg-border p-1 flex-shrink-0"
    />
  )
}

export default function Dashboard() {
  const { applications, getStats, getMonthlyData } = useApplications()
  const stats = getStats()
  const monthlyData = getMonthlyData()

  const recentApps = [...applications]
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5)

  const upcomingInterviews = applications
    .filter((a) => a.interviewDate && new Date(a.interviewDate) >= new Date())
    .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
    .slice(0, 4)

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">Overview</p>
          <h1 className="font-display font-bold text-3xl text-white">
            Welcome back 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            You have <span className="text-accent-light font-medium">{stats.interviewing} active interviews</span> and <span className="text-emerald-400 font-medium">{stats.offers} offer{stats.offers !== 1 ? 's' : ''}</span> pending.
          </p>
        </div>
        <Link
          to="/applications/new"
          className="flex-shrink-0 hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-accent-purple hover:bg-accent-violet text-white text-sm font-medium rounded-xl transition-all shadow-glow-sm"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          Track New Job
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Applied" value={stats.total} icon="📋" accent="purple" sub="All time" />
        <StatsCard label="Interviewing" value={stats.interviewing} icon="💬" accent="amber" sub="Active rounds" />
        <StatsCard label="Offers" value={stats.offers} icon="🎉" accent="emerald" sub="In hand" />
        <StatsCard label="Response Rate" value={`${stats.responseRate}%`} icon="📈" accent="blue" sub="Interview + offers" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Area Chart */}
        <div className="lg:col-span-2 bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white text-base">Application Activity</h2>
            <span className="text-xs text-gray-500 bg-bg-elevated px-2.5 py-1 rounded-lg border border-bg-border">Last 6 months</span>
          </div>
          <MonthlyAreaChart data={monthlyData} />
        </div>

        {/* Pie Chart */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <h2 className="font-display font-semibold text-white text-base mb-2">Pipeline Status</h2>
          <StatusPieChart data={applications} />
          <StatusLegend data={applications} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Recent Applications */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white text-base">Recent Applications</h2>
            <Link to="/applications" className="text-xs text-accent-light hover:text-accent-violet transition-colors">View all →</Link>
          </div>
          <div className="space-y-3">
            {recentApps.length === 0 ? (
              <p className="text-gray-500 text-sm py-6 text-center">No applications yet</p>
            ) : (
              recentApps.map((app) => (
                <div key={app.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-elevated transition-all group">
                  <CompanyAvatar company={app.company} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{app.company}</p>
                    <p className="text-xs text-gray-500 truncate">{app.role}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                    <span className="text-xs text-gray-600">{formatDate(app.appliedDate)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white text-base">Upcoming Interviews</h2>
            <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
              {upcomingInterviews.length} scheduled
            </span>
          </div>
          <div className="space-y-3">
            {upcomingInterviews.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-gray-500 text-sm">No upcoming interviews</p>
                <p className="text-gray-600 text-xs mt-1">Add interview dates when scheduling</p>
              </div>
            ) : (
              upcomingInterviews.map((app) => (
                <div key={app.id} className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/20 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-amber-400 leading-none">
                      {new Date(app.interviewDate).getDate()}
                    </span>
                    <span className="text-[10px] text-amber-400/70">
                      {new Date(app.interviewDate).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{app.company}</p>
                    <p className="text-xs text-gray-500 truncate">{app.role}</p>
                  </div>
                  <div className="text-right">
                    {app.salary > 0 && (
                      <p className="text-xs text-emerald-400">{formatSalary(app.salary)}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats Footer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Rejected', value: stats.rejected, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
          { label: 'Bookmarked', value: stats.bookmarked, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
          { label: 'Applied', value: stats.applied, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
          { label: 'Win Rate', value: stats.total > 0 ? `${Math.round((stats.offers / stats.total) * 100)}%` : '0%', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-2xl border p-4 text-center ${bg}`}>
            <p className={`font-display font-bold text-2xl ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
