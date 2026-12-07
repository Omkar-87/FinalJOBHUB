import { BASE_URL, ENDPOINTS } from './endpoints'

const TOKEN_KEY = 'jobhub.token'
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY))

const fill = (url, params = {}) =>
  url.replace(/:([A-Za-z_]+)/g, (_, key) => encodeURIComponent(params[key] ?? ''))

const asList = (value) => Array.isArray(value) ? value : Array.isArray(value?.items) ? value.items : []
const label = (value) => String(value || '').toLowerCase().split(/[_\s-]+/).map((part) => part ? part[0].toUpperCase() + part.slice(1) : '').join(' ')
const initials = (value) => String(value || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
const formatSalary = (min, max) => {
  if (min == null && max == null) return 'Salary not listed'
  const money = (n) => '₹' + Number(n).toLocaleString('en-IN')
  return min != null && max != null ? `${money(min)} – ${money(max)}` : `${money(min ?? max)}+`
}
const currentUser = () => {
  try { return JSON.parse(localStorage.getItem('jobhub.user') || 'null') } catch { return null }
}
const dateLabel = (value) => value ? new Date(value).toLocaleDateString() : ''

function mapJob(job = {}) {
  return {
    ...job,
    id: job.jobId ?? job.id,
    logo: initials(job.companyName || job.company?.name || 'Job'),
    title: job.title || '',
    company: job.companyName || job.company?.name || '',
    location: job.location || job.companyLocation || 'Location not listed',
    locationIcon: 'location_on',
    salary: formatSalary(job.salaryMin, job.salaryMax),
    match: label(job.jobType || 'Open role'),
    type: label(job.jobType),
    status: job.status === 'OPEN' ? 'Active' : label(job.status),
    posted: dateLabel(job.postedAt),
    applications: job.applications ?? 0,
    newApplications: job.newApplications ?? 0,
    team: job.companyName || job.company?.name || '',
  }
}

function mapApplication(application = {}) {
  const status = label(application.status)
  return {
    ...application,
    id: application.id ?? application.applicationId,
    role: application.jobTitle || '',
    company: application.companyName || '',
    logo: initials(application.companyName || application.jobTitle),
    location: application.location || '',
    date: dateLabel(application.appliedAt),
    applied: dateLabel(application.appliedAt),
    note: application.updatedAt ? `Updated ${dateLabel(application.updatedAt)}` : '',
    status,
    name: application.candidateName || '',
    initials: initials(application.candidateName),
    headline: application.headline || application.jobTitle || 'Applicant',
    job: application.jobTitle || '',
    score: application.score ?? 0,
  }
}

function normalize(key, data) {
  if (key === 'companies') return asList(data).map((company) => ({
    ...company,
    logo: initials(company.name),
    industry: company.industry || 'Company',
    location: company.location || '',
    openPositions: company.openPositions ?? 0,
  }))
  if (key === 'recommendedJobs' || key === 'savedJobs') return asList(data).map(mapJob)
  if (key === 'aiRecommendations') return asList(data).map((item) => ({ ...mapJob(item.job), matchScore: item.matchScore, recommendationReason: item.reason }))
  if (key === 'myJobs') return asList(data).map(mapJob)
  if (key === 'myApplications') return asList(data).map(mapApplication)
  if (key === 'recruiterApplications') return asList(data).map(mapApplication)
  if (key === 'candidates') {
    const unique = new Map()
    for (const application of asList(data)) {
      const person = mapApplication(application)
      const id = application.candidateId ?? person.id
      if (!unique.has(id)) unique.set(id, {
        id,
        name: person.name || 'Candidate',
        title: person.headline,
        initials: person.initials,
        avatar: null,
        score: 0,
        meta: [person.location, person.applied && `Applied ${person.applied}`].filter(Boolean).join(' • '),
        skills: [],
        availability: '',
        tags: '',
      })
    }
    return [...unique.values()]
  }
  if (key === 'candidateDashboard') {
    const stats = data?.stats || {}
    const apps = asList(data?.recentApplications).map(mapApplication)
    const savedJobs = asList(data?.savedJobs)
    const count = (value) => Number(value || 0)
    const pipeline = [
      ['Applied', stats.applied],
      ['Under Review', stats.underReview],
      ['Shortlisted', stats.shortlisted],
      ['Interview', stats.interviews],
      ['Selected', stats.selected ?? stats.hired],
      ['Rejected', stats.rejected],
    ].map(([status, total]) => ({ label: status, count: count(total) }))
    return {
      firstName: currentUser()?.fullName || currentUser()?.name || 'there',
      stats: {
        applications: count(stats.totalApplications),
        applicationsNote: '',
        interviews: count(stats.interviews),
        interviewsNote: '',
        shortlisted: count(stats.shortlisted),
        shortlistedNote: '',
        saved: savedJobs.length,
        savedNote: '',
      },
      pipeline,
      activity: apps.map((app) => ({
        text: `${app.status} application for`,
        company: app.company || app.role,
        meta: app.date,
      })),
      savedJobs,
    }
  }
  if (key === 'candidateProfile') {
    const user = currentUser() || {}
    return {
      ...data,
      name: user.fullName || user.name || '',
      email: user.email || '',
      badge: 'Candidate',
      updated: '',
      completion: 0,
      github: data?.github || '',
      linkedin: data?.linkedin || '',
      experience: asList(data?.workExperience).map((item, index) => ({ id: item.id ?? index, ...item })),
      skills: asList(data?.skills).map((skill) => typeof skill === 'string' ? { name: skill } : skill),
      education: asList(data?.education),
      projects: asList(data?.projects),
      certifications: asList(data?.certifications),
    }
  }
  if (key === 'resume') {
    return {
      ...data,
      fileName: data?.originalFileName || data?.fileName || 'No active resume',
      sizeMb: data?.fileSizeBytes == null ? null : (data.fileSizeBytes / (1024 * 1024)).toFixed(1),
      meta: data?.uploadedAt
        ? `Uploaded ${dateLabel(data.uploadedAt)} • ${((data.fileSizeBytes || 0) / (1024 * 1024)).toFixed(1)} MB`
        : 'Upload a PDF to get started',
    }
  }
  if (key === 'uploadResume') {
    return {
      ...data,
      fileName: data?.originalFileName || data?.fileName,
      sizeMb: data?.fileSizeBytes == null ? '' : (data.fileSizeBytes / (1024 * 1024)).toFixed(1),
      meta: data?.uploadedAt ? `Uploaded ${dateLabel(data.uploadedAt)}` : '',
    }
  }
  if (key === 'chatHistory') return asList(data).map((item) => ({ ...item, icon: 'chat' }))
  if (key === 'chatMessages') return asList(data).map((item) => ({ role: item.role, text: item.text }))
  if (key === 'chatSend' || key === 'chatUpload') return {
    ...data,
    sessionId: data?.conversationId,
    reply: data?.response,
  }
  if (key === 'recruiterDashboard') {
    const stats = data || {}
    return {
      stats: [
        { label: 'Active Jobs', icon: 'work', value: stats.activeJobs || 0, note: 'Open' },
        { label: 'Applications', icon: 'groups', value: stats.totalApplications || 0, note: 'Total' },
        { label: 'Under Review', icon: 'rate_review', value: stats.underReview || 0, note: 'In progress' },
        { label: 'Shortlisted', icon: 'star', value: stats.shortlisted || 0, note: 'Candidates' },
        { label: 'Hires', icon: 'check_circle', value: stats.hires || 0, note: 'Selected' },
      ],
      byJob: [],
      topCandidates: [],
      trends: Object.fromEntries(['7d', '14d', '30d'].map((range) => [range, [0, 0, 0, 0, 0, 0].map((value, index) => ({ label: String(index + 1), value }))])),
      rawStats: stats,
    }
  }
  if (key === 'analytics') {
    const stats = data || {}
    const funnel = [
      ['Applied', stats.totalApplications],
      ['Under Review', stats.underReview],
      ['Shortlisted', stats.shortlisted],
      ['Interview', stats.interviews],
      ['Selected', stats.hires],
      ['Rejected', stats.rejected],
    ].map(([labelText, value]) => ({ label: labelText, count: value || 0 }))
    return {
      metrics: [
        { label: 'Active Jobs', icon: 'work', value: stats.activeJobs || 0, note: 'Open roles' },
        { label: 'Applications', icon: 'groups', value: stats.totalApplications || 0, note: 'All time' },
        { label: 'Interviews', icon: 'event', value: stats.interviews || 0, note: 'In pipeline' },
        { label: 'Hires', icon: 'check_circle', value: stats.hires || 0, note: 'Selected' },
      ],
      peak: 'Current totals',
      series: [0, 0, 0, 0, 0],
      topJobs: [],
      funnel,
    }
  }
  if (key === 'companyProfile') return {
    ...data,
    industry: data?.industry || '',
    size: data?.size || '',
  }
  return data
}

async function request(method, url, { body, query, isForm } = {}) {
  const search = new URLSearchParams()
  if (query) for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach((item) => search.append(key, item))
    else if (value != null) search.set(key, value)
  }
  const queryString = search.toString()
  const qs = queryString ? `?${queryString}` : ''
  const headers = {}
  const token = getToken()
  if (token && token !== 'demo-token') headers.Authorization = `Bearer ${token}`
  if (body && !isForm) headers['Content-Type'] = 'application/json'

  const res = await fetch(BASE_URL + url + qs, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  })
  if (res.status === 401) {
    setToken(null)
    localStorage.removeItem('jobhub.user')
    window.location.href = '/login'
    const error = new Error('Unauthorized')
    error.status = 401
    throw error
  }
  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try { const json = await res.json(); message = json.message || json.error || message } catch { /* non-JSON response */ }
    const error = new Error(message)
    error.status = res.status
    throw error
  }
  if (res.status === 204) return null
  const contentType = res.headers.get('content-type') || ''
  return contentType.includes('json') ? res.json() : res.text()
}

const profilePayload = (body = {}) => ({
  headline: body.headline,
  about: body.about,
  phoneNumber: body.phoneNumber,
  location: body.location,
  skills: asList(body.skills).map((skill) => typeof skill === 'string' ? skill : skill.name).filter(Boolean),
  education: asList(body.education),
  workExperience: asList(body.workExperience || body.experience),
  projects: asList(body.projects),
  certifications: asList(body.certifications),
})

export const api = {
  async get(key, { params = {}, query } = {}) {
    const url = ENDPOINTS[key]
    if (!url) return { __mock: true }
    const requestQuery = key === 'recommendedJobs'
      ? { page: 1, pageSize: 10, sortBy: 'createdAt', direction: 'desc', ...query }
      : query
    try {
      return normalize(key, await request('GET', fill(url, params), { query: requestQuery }))
    } catch (error) {
      if (key === 'resume' && error.status === 404) return normalize(key, null)
      throw error
    }
  },
  async send(key, { method = 'POST', body, params = {}, query, isForm } = {}) {
    const url = ENDPOINTS[key]
    if (!url) {
      console.info(`[api] "${key}" endpoint is not available; using mock data`)
      return { __mock: true }
    }
    if (key === 'addSkill') {
      const profile = await request('GET', ENDPOINTS.candidateProfile)
      const skills = asList(profile.skills).map((skill) => typeof skill === 'string' ? skill : skill.name).filter(Boolean)
      const name = body?.name?.trim()
      if (!name || skills.some((skill) => skill.toLowerCase() === name.toLowerCase())) return profile
      return normalize('candidateProfile', await request('PUT', ENDPOINTS.updateCandidateProfile, {
        body: { ...profile, skills: [...skills, name] },
      }))
    }
    let payload = body
    if (key === 'toggleSaveJob') payload = { jobId: body?.jobId ?? params.id }
    if (key === 'updateCandidateProfile') payload = profilePayload(body)
    if (key === 'postJob' || key === 'updateJob') {
      const numberValue = (value) => {
        if (value == null || value === '') return null
        const parsed = Number(String(value).replace(/[^0-9.]/g, ''))
        return Number.isFinite(parsed) ? parsed : null
      }
      const years = String(body?.experience || '').match(/[0-9]+/)?.[0]
      const mode = String(body?.workMode || '')
      payload = {
        ...body,
        jobType: String(body?.jobType || 'FULL_TIME').toUpperCase().replaceAll(' ', '_').replaceAll('-', '_'),
        workMode: !mode || mode.includes('/') ? null : mode.toUpperCase().replaceAll(' ', '_').replaceAll('-', '_'),
        salaryMin: numberValue(body?.salaryMin),
        salaryMax: numberValue(body?.salaryMax),
        experienceRequired: years ? Number(years) : null,
        status: String(body?.status || '').toUpperCase() === 'DRAFT' ? 'CLOSED' : 'OPEN',
      }
      delete payload.company
      delete payload.department
      delete payload.experience
    }
    if (key === 'updateCompanyProfile') {
      payload = {
        name: body?.name,
        description: body?.description,
        location: body?.location,
        website: body?.website,
        industry: body?.industry,
        size: body?.size,
        netWorth: body?.netWorth ?? null,
      }
    }
    if (key === 'chatSend') payload = { message: body?.message, conversationId: body?.sessionId ?? body?.conversationId ?? null }
    if (key === 'chatUpload') {
      payload = new FormData()
      payload.append('message', body?.message || '')
      if (body?.conversationId != null) payload.append('conversationId', body.conversationId)
      if (body?.file) payload.append('file', body.file)
    }
    if (key === 'updateApplicationStatus') {
      payload = { ...body, status: String(body?.status || '').toUpperCase().replace(/[\s-]+/g, '_') }
    }
    const actualMethod = key === 'updateCompanyProfile' ? 'PATCH' : method
    const actualUrl = key === 'toggleSaveJob' && method === 'DELETE' ? `/api/saved-jobs/${encodeURIComponent(params.id ?? body?.jobId)}` : fill(url, params)
    const response = await request(actualMethod, actualUrl, { body: payload, query, isForm: key === 'chatUpload' || isForm })
    return normalize(key, response)
  },
}
