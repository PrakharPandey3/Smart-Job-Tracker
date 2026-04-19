  import React from 'react'
  import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
    AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar
  } from 'recharts'

  const STATUS_COLORS = {
    Applied: '#3b82f6',
    Interviewing: '#f59e0b',
    Offer: '#10b981',
    Rejected: '#ef4444',
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-elevated border border-bg-border rounded-xl px-3 py-2 shadow-card">
          {label && <p className="text-xs text-gray-400 mb-1">{label}</p>}
          {payload.map((entry, i) => (
            <p key={i} className="text-sm font-medium" style={{ color: entry.color || entry.fill }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  export function StatusPieChart({ data }) {
    const chartData = Object.entries(
      data.reduce((acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1
        return acc
      }, {})
    ).map(([name, value]) => ({ name, value }))

    if (chartData.length === 0) return <EmptyChart />

    return (
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry) => (
              <Cell
                key={entry.name}
                fill={STATUS_COLORS[entry.name] || '#6b7280'}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  export function MonthlyAreaChart({ data }) {
    if (!data || data.length === 0) return <EmptyChart />

    return (
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e35" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="count"
            name="Applications"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#colorCount)"
            dot={{ fill: '#7c3aed', r: 3 }}
            activeDot={{ r: 5, fill: '#a78bfa' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  export function PlatformBarChart({ data }) {
    const chartData = Object.entries(
      data.reduce((acc, app) => {
        acc[app.platform] = (acc[app.platform] || 0) + 1
        return acc
      }, {})
    )
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6)

    if (chartData.length === 0) return <EmptyChart />

    return (
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e35" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" name="Applications" fill="#7c3aed" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  function EmptyChart() {
    return (
      <div className="h-48 flex items-center justify-center text-gray-500 text-sm">
        No data yet — add some applications!
      </div>
    )
  }

  export function StatusLegend({ data }) {
    const counts = data.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1
      return acc
    }, {})

    return (
      <div className="flex flex-col gap-2 mt-2">
        {Object.entries(STATUS_COLORS).map(([status, color]) => (
          <div key={status} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: color }} />
              <span className="text-xs text-gray-400">{status}</span>
            </div>
            <span className="text-xs font-medium text-white">{counts[status] || 0}</span>
          </div>
        ))}
      </div>
    )
  }
