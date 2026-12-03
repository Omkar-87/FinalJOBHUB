/**
 * ──────────────────────────────────────────────────────────────────────────────
 *  ENDPOINTS  —  paste your Spring Boot URLs here. This is the ONLY file you need
 *  to edit to connect the UI to your backend.
 * ──────────────────────────────────────────────────────────────────────────────
 *
 *  • Leave a value as '' and that screen keeps using the mock data from /src/data
 *    (so the UI always renders while you wire things up one endpoint at a time).
 *  • Use ':id' style placeholders for path variables, e.g. '/api/jobs/:id/save'.
 *  • BASE_URL is prefixed to every URL. Leave it '' to use the Vite dev proxy
 *    (vite.config.js forwards /api/* to http://localhost:8080), or set it to
 *    'http://localhost:8080' if you have CORS enabled on the backend.
 *  • Auth: after login the JWT is stored and sent as `Authorization: Bearer <token>`
 *    on every request (see lib/api.js).
 *
 *  Each entry documents: METHOD · what the UI sends · what the UI expects back.
 *  The expected response shape = the shape of the matching mock in /src/data/mock.js
 */
export const BASE_URL = ''

export const ENDPOINTS = {
  // ════════════════════════════  AUTH  ════════════════════════════
  // POST  body: { email, password }
  // →     { token: string, user: { id, fullName, email, role: 'CANDIDATE' | 'RECRUITER', headline?, company? } }
  login: '', // TODO: paste login endpoint, e.g. '/api/auth/login'

  // POST  body: { fullName, email, password, role: 'candidate' | 'recruiter' }
  // →     same shape as login (or just 201 — then the user is sent to /login)
  register: '', // TODO: paste register endpoint, e.g. '/api/auth/register'

  // ════════════════════════════  PUBLIC  ════════════════════════════
  // GET   → Company[]  [{ logo, industry, name, location, openPositions }]
  companies: '', // TODO: paste companies list endpoint, e.g. '/api/companies'

  // ════════════════════════════  CANDIDATE  ════════════════════════════
  // GET   → { firstName, stats: {...}, pipeline: [...], activity: [...] }   (see mock.candidateDashboard)
  candidateDashboard: '', // TODO: paste candidate overview endpoint, e.g. '/api/candidate/dashboard'

  // GET   → RecommendedJob[]  [{ id, logo, title, match, company, locationIcon, location, salary }]
  recommendedJobs: '', // TODO: paste AI-recommended jobs endpoint, e.g. '/api/candidate/recommended-jobs'

  // POST  (path param :id)  toggles save/unsave for the logged-in candidate
  toggleSaveJob: '', // TODO: paste save-job endpoint, e.g. '/api/jobs/:id/save'

  // GET   → Application[]  [{ id, logo, role, company, date, status, note }]
  myApplications: '', // TODO: paste candidate applications endpoint, e.g. '/api/candidate/applications'

  // GET   → profile object  (see mock.candidateProfile)
  candidateProfile: '', // TODO: paste candidate profile GET endpoint, e.g. '/api/candidate/profile'
  // PUT   body: the whole profile object → updated profile
  updateCandidateProfile: '', // TODO: paste candidate profile PUT endpoint
  // POST  body: { name: string }   adds a skill chip
  addSkill: '', // TODO: paste add-skill endpoint, e.g. '/api/candidate/skills'

  // GET   → { fileName, uploadedAt, sizeMb } | null     (current resume)
  resume: '', // TODO: paste current-resume endpoint, e.g. '/api/candidate/resume'
  // POST  multipart/form-data, field "file"  → { fileName, uploadedAt, sizeMb }
  uploadResume: '', // TODO: paste resume-upload endpoint
  // DELETE → 204
  deleteResume: '', // TODO: paste resume-delete endpoint

  // GET   → ChatSession[]  [{ id, title }]    (left "history" list)
  chatHistory: '', // TODO: paste chat history endpoint, e.g. '/api/ai/chats'
  // POST  body: { sessionId?: string, message: string } → { sessionId, reply: string }
  chatSend: '', // TODO: paste AI chat endpoint (your Gemini / Spring AI controller), e.g. '/api/ai/chat'

  // ════════════════════════════  RECRUITER  ════════════════════════════
  // GET   → { stats: {...}, topCandidates: [...], trends: {...} }   (see mock.recruiterDashboard)
  recruiterDashboard: '', // TODO: paste recruiter overview endpoint, e.g. '/api/recruiter/dashboard'

  // POST  body: { title, department, location, jobType, workMode, salaryMin, salaryMax, description,
  //               requiredSkills[], preferredSkills[], status: 'Active' | 'Draft' } → created job
  postJob: '', // TODO: paste create-job endpoint, e.g. '/api/recruiter/jobs'

  // GET   → Job[]  [{ id, title, team, salary, location, type, applications, newApplications, status, posted }]
  myJobs: '', // TODO: paste recruiter jobs list endpoint, e.g. '/api/recruiter/jobs'
  // DELETE (path param :id) → 204
  deleteJob: '', // TODO: paste delete-job endpoint, e.g. '/api/recruiter/jobs/:id'

  // GET   → RecruiterApplication[]  [{ id, initials, name, headline, job, location, applied, score, status }]
  recruiterApplications: '', // TODO: paste recruiter applications endpoint, e.g. '/api/recruiter/applications'
  // PATCH (path param :id)  body: { status } → updated application
  updateApplicationStatus: '', // TODO: paste application-status endpoint, e.g. '/api/recruiter/applications/:id/status'

  // GET   → Candidate[]  [{ id, initials, name, title, location, score, skills[], summary }]
  candidates: '', // TODO: paste candidate search endpoint, e.g. '/api/recruiter/candidates'

  // GET   ?range=7d|30d|90d → { metrics: {...}, topJobs: [...], funnel: [...] }
  analytics: '', // TODO: paste analytics endpoint, e.g. '/api/recruiter/analytics'

  // GET   → { name, website, industry, size, location, description }
  companyProfile: '', // TODO: paste company profile GET endpoint, e.g. '/api/recruiter/company'
  // PUT   body: same shape → saved company
  updateCompanyProfile: '', // TODO: paste company profile PUT endpoint
}
