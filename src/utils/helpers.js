import { format, formatDistanceToNow } from 'date-fns'

export const formatDate = (date) => {
  if (!date) return '—'
  try {
    return format(new Date(date), 'MMM dd, yyyy')
  } catch {
    return '—'
  }
}

export const formatRelativeDate = (date) => {
  if (!date) return '—'
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true })
  } catch {
    return '—'
  }
}

export const formatSalary = (salary) => {
  if (!salary) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(salary)
}

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'applied': return 'status-applied'
    case 'interviewing': return 'status-interviewing'
    case 'offer': return 'status-offer'
    case 'rejected': return 'status-rejected'
    default: return 'status-applied'
  }
}

export const getStatusDot = (status) => {
  switch (status?.toLowerCase()) {
    case 'applied': return 'bg-blue-400'
    case 'interviewing': return 'bg-amber-400'
    case 'offer': return 'bg-emerald-400'
    case 'rejected': return 'bg-red-400'
    default: return 'bg-blue-400'
  }
}

export const getPlatformColor = (platform) => {
  const colors = {
    'LinkedIn': 'bg-blue-600/20 text-blue-400',
    'Indeed': 'bg-purple-600/20 text-purple-400',
    'Naukri': 'bg-orange-600/20 text-orange-400',
    'Company Website': 'bg-green-600/20 text-green-400',
    'Referral': 'bg-pink-600/20 text-pink-400',
    'Glassdoor': 'bg-teal-600/20 text-teal-400',
    'AngelList': 'bg-red-600/20 text-red-400',
    'Other': 'bg-gray-600/20 text-gray-400',
  }
  return colors[platform] || 'bg-gray-600/20 text-gray-400'
}

export const generateId = () =>
  `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

export const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected']
export const PLATFORMS = ['LinkedIn', 'Indeed', 'Naukri', 'Company Website', 'Referral', 'Glassdoor', 'AngelList', 'Other']
export const LOCATION_TYPES = ['Remote', 'Hybrid', 'On-site']

export const SAMPLE_JOBS = [
  {
    id: 'job_001',
    company: 'Google',
    role: 'Frontend Engineer',
    location: 'Bengaluru',
    locationType: 'Hybrid',
    salary: 2800000,
    platform: 'LinkedIn',
    status: 'Interviewing',
    appliedDate: '2025-01-15',
    interviewDate: '2025-01-28',
    notes: 'Strong match for React skills. L4 position.',
    bookmarked: true,
  },
  {
    id: 'job_002',
    company: 'Microsoft',
    role: 'Software Engineer II',
    location: 'Hyderabad',
    locationType: 'On-site',
    salary: 3200000,
    platform: 'Company Website',
    status: 'Applied',
    appliedDate: '2025-01-18',
    interviewDate: null,
    notes: 'Applied via referral from college friend.',
    bookmarked: false,
  },
  {
    id: 'job_003',
    company: 'Razorpay',
    role: 'React Developer',
    location: 'Bengaluru',
    locationType: 'Remote',
    salary: 1800000,
    platform: 'Naukri',
    status: 'Offer',
    appliedDate: '2025-01-05',
    interviewDate: '2025-01-20',
    notes: 'Received offer letter. Negotiating CTC.',
    bookmarked: true,
  },
  {
    id: 'job_004',
    company: 'Atlassian',
    role: 'Senior Frontend Dev',
    location: 'Bengaluru',
    locationType: 'Remote',
    salary: 3800000,
    platform: 'LinkedIn',
    status: 'Rejected',
    appliedDate: '2024-12-28',
    interviewDate: '2025-01-08',
    notes: 'Final round rejection. Feedback: system design weak.',
    bookmarked: false,
  },
  {
    id: 'job_005',
    company: 'Stripe',
    role: 'Software Engineer',
    location: 'Remote',
    locationType: 'Remote',
    salary: 4500000,
    platform: 'Referral',
    status: 'Applied',
    appliedDate: '2025-01-20',
    interviewDate: null,
    notes: 'Dream company. Prepared well.',
    bookmarked: true,
  },
  {
    id: 'job_006',
    company: 'Swiggy',
    role: 'UI Engineer',
    location: 'Bengaluru',
    locationType: 'Hybrid',
    salary: 1600000,
    platform: 'AngelList',
    status: 'Interviewing',
    appliedDate: '2025-01-12',
    interviewDate: '2025-01-25',
    notes: 'Technical round done. Waiting for HR round.',
    bookmarked: false,
  },
]
