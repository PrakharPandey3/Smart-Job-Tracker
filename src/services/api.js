import axios from 'axios'

const dummyApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 8000,
})

export const fetchMockJobs = async () => {
  try {
    const response = await dummyApi.get('/products?limit=10')
    return response.data.products.map((p, i) => ({
      id: `mock_${p.id}`,
      company: p.brand || `Company ${i + 1}`,
      role: p.title,
      location: 'Remote',
      locationType: 'Remote',
      salary: Math.floor(p.price * 1000),
      platform: 'Indeed',
      status: ['Applied', 'Interviewing', 'Offer', 'Rejected'][i % 4],
      appliedDate: new Date(Date.now() - i * 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      interviewDate: null,
      notes: p.description?.slice(0, 80) || '',
      bookmarked: i % 3 === 0,
    }))
  } catch {
    return []
  }
}

export const getCompanyLogo = (company) => {
  const domainMap = {
    Google: 'google.com',
    Microsoft: 'microsoft.com',
    Razorpay: 'razorpay.com',
    Atlassian: 'atlassian.com',
    Stripe: 'stripe.com',
    Swiggy: 'swiggy.com',
    Zomato: 'zomato.com',
    Flipkart: 'flipkart.com',
    Amazon: 'amazon.com',
    Meta: 'meta.com',
    Apple: 'apple.com',
    Netflix: 'netflix.com',
    Uber: 'uber.com',
    Airbnb: 'airbnb.com',
    Spotify: 'spotify.com',
    Twitter: 'twitter.com',
    Figma: 'figma.com',
    Notion: 'notion.so',
    Vercel: 'vercel.com',
    Github: 'github.com',
  }
  const domain = domainMap[company] || `${company?.toLowerCase().replace(/\s+/g, '')}.com`
  return `https://logo.clearbit.com/${domain}`
}
