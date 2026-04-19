import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { STATUSES, PLATFORMS, LOCATION_TYPES } from '../utils/helpers'

const schema = yup.object({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Job role is required'),
  appliedDate: yup.string().required('Applied date is required'),
  location: yup.string(),
  locationType: yup.string().oneOf(LOCATION_TYPES),
  salary: yup.number().transform((v, o) => (o === '' ? undefined : v)).nullable().positive('Must be positive').optional(),
  platform: yup.string().oneOf(PLATFORMS),
  status: yup.string().oneOf(STATUSES),
  interviewDate: yup.string().nullable(),
  notes: yup.string().max(500, 'Max 500 characters'),
})

const FieldGroup = ({ label, error, required, children }) => (
  <div>
    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
      {label} {required && <span className="text-accent-purple">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
  </div>
)

const inputCls = 'w-full px-3 py-2.5 bg-bg-elevated border border-bg-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-purple/60 focus:ring-1 focus:ring-accent-purple/20 transition-all'
const selectCls = `${inputCls} cursor-pointer`

export default function ApplicationForm({ defaultValues, onSubmit, isLoading }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'Applied',
      platform: 'LinkedIn',
      locationType: 'Remote',
      appliedDate: new Date().toISOString().split('T')[0],
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Company Name" error={errors.company?.message} required>
          <input
            {...register('company')}
            placeholder="e.g. Google, Stripe..."
            className={inputCls}
          />
        </FieldGroup>

        <FieldGroup label="Job Role" error={errors.role?.message} required>
          <input
            {...register('role')}
            placeholder="e.g. Frontend Engineer"
            className={inputCls}
          />
        </FieldGroup>

        <FieldGroup label="Location" error={errors.location?.message}>
          <input
            {...register('location')}
            placeholder="e.g. Bengaluru, Remote"
            className={inputCls}
          />
        </FieldGroup>

        <FieldGroup label="Location Type" error={errors.locationType?.message}>
          <select {...register('locationType')} className={selectCls}>
            {LOCATION_TYPES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </FieldGroup>

        <FieldGroup label="Salary (Annual, ₹)" error={errors.salary?.message}>
          <input
            {...register('salary')}
            type="number"
            placeholder="e.g. 1500000"
            className={inputCls}
          />
        </FieldGroup>

        <FieldGroup label="Platform" error={errors.platform?.message}>
          <select {...register('platform')} className={selectCls}>
            {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </FieldGroup>

        <FieldGroup label="Status" error={errors.status?.message}>
          <select {...register('status')} className={selectCls}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </FieldGroup>

        <FieldGroup label="Applied Date" error={errors.appliedDate?.message} required>
          <input
            {...register('appliedDate')}
            type="date"
            className={`${inputCls} [color-scheme:dark]`}
          />
        </FieldGroup>

        <FieldGroup label="Interview Date" error={errors.interviewDate?.message}>
          <input
            {...register('interviewDate')}
            type="date"
            className={`${inputCls} [color-scheme:dark]`}
          />
        </FieldGroup>
      </div>

      <FieldGroup label="Notes" error={errors.notes?.message}>
        <textarea
          {...register('notes')}
          rows={3}
          placeholder="Recruiter name, referral details, interview notes..."
          className={`${inputCls} resize-none`}
        />
      </FieldGroup>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-purple hover:bg-accent-violet disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-200 shadow-glow-sm"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M2 7.5L6 11.5L13 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Save Application
            </>
          )}
        </button>
      </div>
    </form>
  )
}
