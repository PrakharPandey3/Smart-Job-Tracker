  import React, { createContext, useCallback } from 'react'
  import { toast } from 'react-toastify'
  import { useLocalStorage } from '../hooks/useLocalStorage'
  import { generateId, SAMPLE_JOBS } from '../utils/helpers'

  export const ApplicationContext = createContext(null)

  export const ApplicationProvider = ({ children }) => {
    const [applications, setApplications] = useLocalStorage('jobtrackr_applications', SAMPLE_JOBS)

    const addApplication = useCallback((data) => {
      const newApp = {
        ...data,
        id: generateId(),
        bookmarked: false,
        appliedDate: data.appliedDate || new Date().toISOString().split('T')[0],
      }
      setApplications((prev) => [newApp, ...prev])
      toast.success(`Added ${data.company} — ${data.role}`)
      return newApp
    }, [setApplications])

    const updateApplication = useCallback((id, data) => {
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, ...data } : app))
      )
      toast.success('Application updated successfully')
    }, [setApplications])

    const deleteApplication = useCallback((id) => {
      setApplications((prev) => prev.filter((app) => app.id !== id))
      toast.error('Application removed')
    }, [setApplications])

    const toggleBookmark = useCallback((id) => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
        )
      )
    }, [setApplications])

    const getApplication = useCallback((id) => {
      return applications.find((app) => app.id === id)
    }, [applications])

    const getStats = useCallback(() => {
      const total = applications.length
      const applied = applications.filter((a) => a.status === 'Applied').length
      const interviewing = applications.filter((a) => a.status === 'Interviewing').length
      const offers = applications.filter((a) => a.status === 'Offer').length
      const rejected = applications.filter((a) => a.status === 'Rejected').length
      const bookmarked = applications.filter((a) => a.bookmarked).length
      const responseRate = total > 0 ? Math.round(((interviewing + offers) / total) * 100) : 0

      return { total, applied, interviewing, offers, rejected, bookmarked, responseRate }
    }, [applications])

    const getMonthlyData = useCallback(() => {
      const months = {}
      applications.forEach((app) => {
        if (!app.appliedDate) return
        const key = app.appliedDate.slice(0, 7)
        months[key] = (months[key] || 0) + 1
      })
      return Object.entries(months)
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-6)
        .map(([month, count]) => ({
          month: new Date(month + '-01').toLocaleString('default', { month: 'short', year: '2-digit' }),
          count,
        }))
    }, [applications])

    return (
      <ApplicationContext.Provider
        value={{
          applications,
          addApplication,
          updateApplication,
          deleteApplication,
          toggleBookmark,
          getApplication,
          getStats,
          getMonthlyData,
        }}
      >
        {children}
      </ApplicationContext.Provider>
    )
  }
