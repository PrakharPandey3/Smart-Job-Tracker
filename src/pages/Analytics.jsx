import React from 'react'
import { useApplications } from '../hooks/useApplications'
import { StatusPieChart, MonthlyAreaChart, PlatformBarChart, StatusLegend } from '../components/Charts'
import StatsCard from '../components/StatsCard'
import { formatSalary } from '../utils/helpers'

function SectionTitle({ children }) {
  return (
    <h2 className="font-display font-semibold text-white text-base mb-4">{children}</h2>
  )
}

export default function Analytics() {
  const { applications, getStats, getMonthlyData } = useApplications()
  const stats = getStats()
  const monthlyData = getMonthlyData()

  // Salary insights
  const appsWithSalary = applications.filter((a) => a.salary > 0)
  const avgSalary = appsWithSalary.length > 0
    ? appsWithSalary.reduce((s, a) => s + a.salary, 0) / appsWithSalary.length
    : 0
  const maxSalary = appsWithSalary.length > 0 ? Math.max(...appsWithSalary.map((a) => a.salary)) : 0

  // Top companies / roles
  const topRoles = Object.entries(
    applications.reduce((acc, a) => {
      const key = a.role || 'Unknown'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})
  ).sort((a, b) => b[1] - a[1]).slice(0, 5)

  // Conversion funnel
  const funnel = [
    { label: 'Applied', count: stats.total, color: 'bg-blue-500' },
    { label: 'Interviews', count: stats.interviewing, color: 'bg-amber-500' },
    { label: 'Offers', count: stats.offers, color: 'bg-emerald-500' },
  ]
  const maxFunnel = funnel[0].count || 1

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">

      <div>
        <h1 className="font-display font-bold text-2xl text-white">Analytics</h1>
        <p className="text-gray-500 text-sm mt-0.5">Deep insights into your job search progress</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Applications" value={stats.total} icon="📋" accent="purple" />
        <StatsCard label="Response Rate" value={`${stats.responseRate}%`} icon="📊" accent="blue" sub="Interviews + offers" />
        <StatsCard label="Avg Salary" value={avgSalary > 0 ? `₹${(avgSalary / 100000).toFixed(1)}L` : '—'} icon="💰" accent="emerald" />
        <StatsCard label="Highest Offer" value={maxSalary > 0 ? `₹${(maxSalary / 100000).toFixed(1)}L` : '—'} icon="🏆" accent="amber" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Monthly Application Trend</SectionTitle>
          <MonthlyAreaChart data={monthlyData} />
        </div>

        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Status Breakdown</SectionTitle>
          <StatusPieChart data={applications} />
          <StatusLegend data={applications} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Applications by Platform</SectionTitle>
          <PlatformBarChart data={applications} />
        </div>

        {/* Conversion Funnel */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Conversion Funnel</SectionTitle>
          <div className="space-y-4">
            {funnel.map(({ label, count, color }) => {
              const pct = maxFunnel > 0 ? Math.round((count / maxFunnel) * 100) : 0
              return (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-gray-400">{label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{count}</span>
                      <span className="text-xs text-gray-500">({pct}%)</span>
                    </div>
                  </div>
                  <div className="h-2.5 bg-bg-elevated rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${color} transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-bg-border">
            <p className="text-xs text-gray-500 mb-3">Offer conversion rate</p>
            <div className="text-3xl font-display font-bold text-white">
              {stats.total > 0 ? `${Math.round((stats.offers / stats.total) * 100)}%` : '0%'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {stats.offers} offer{stats.offers !== 1 ? 's' : ''} from {stats.total} application{stats.total !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Top Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Most Applied Roles</SectionTitle>
          {topRoles.length === 0 ? (
            <p className="text-gray-500 text-sm">No data yet</p>
          ) : (
            <div className="space-y-3">
              {topRoles.map(([role, count], i) => (
                <div key={role} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-5 text-right font-mono">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-purple rounded-full"
                        style={{ width: `${(count / (topRoles[0]?.[1] || 1)) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-white w-4">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Salary Range Summary */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6 card-shine">
          <SectionTitle>Salary Insights</SectionTitle>
          {appsWithSalary.length === 0 ? (
            <p className="text-gray-500 text-sm">Add salary data to your applications to see insights.</p>
          ) : (
            <div className="space-y-4">
              {[
                { label: 'Average', value: avgSalary, color: 'text-accent-light' },
                { label: 'Highest', value: maxSalary, color: 'text-emerald-400' },
                { label: 'Lowest', value: Math.min(...appsWithSalary.map((a) => a.salary)), color: 'text-red-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between py-3 border-b border-bg-border last:border-0">
                  <span className="text-sm text-gray-400">{label} Salary</span>
                  <span className={`font-display font-semibold text-base ${color}`}>
                    {formatSalary(value)}
                  </span>
                </div>
              ))}
              <p className="text-xs text-gray-500 pt-1">Based on {appsWithSalary.length} applications with salary data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
