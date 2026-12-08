/**
 * Backend endpoints used by the frontend.
 * In development, the Vite proxy forwards /api/* to Spring Boot on port 8080.
 * In production, VITE_API_BASE_URL points to the separately deployed backend.
 */
export const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

export const ENDPOINTS = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  forgotPassword: '/api/auth/forgot-password',
  resetPassword: '/api/auth/reset-password',

  companies: '/api/company/GetCompanies',

  candidateDashboard: '/api/candidate/dashboard',
  recommendedJobs: '/api/jobs',
  toggleSaveJob: '/api/saved-jobs',
  savedJobs: '/api/saved-jobs',
  applyJob: '/api/applications',
  myApplications: '/api/applications/my',
  candidateProfile: '/api/profile',
  updateCandidateProfile: '/api/profile',
  addSkill: '/api/profile',
  resume: '/api/files/resume/metadata',
  uploadResume: '/api/files/resume',
  deleteResume: '/api/files/resume',
  chatHistory: '/api/ai/conversations',
  chatMessages: '/api/ai/conversations/:id/messages',
  chatSend: '/api/ai/chat',
  chatUpload: '/api/ai/chat/upload',
  aiRecommendations: '/api/ai/recommendations',

  recruiterDashboard: '/api/recruiter/stats',
  postJob: '/api/jobs',
  jobDetails: '/api/jobs/:id',
  updateJob: '/api/jobs/:id',
  myJobs: '/api/jobs/mine',
  deleteJob: '/api/jobs/:id',
  recruiterApplications: '/api/applications/recruiter',
  updateApplicationStatus: '/api/applications/:id/status',
  candidates: '/api/applications/recruiter',
  analytics: '/api/recruiter/stats',

  companyProfile: '/api/company/profile',
  updateCompanyProfile: '/api/company/profile',
}
