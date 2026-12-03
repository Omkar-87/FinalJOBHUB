import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CountUp from '../../components/CountUp'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { candidateDashboard as mockDashboard, recommendedJobs as mockJobs } from '../../data/mock'

const PIPE_COLOR = {
  Applied: 'bg-on-surface-variant',
  'Under Review': 'bg-on-surface',
  Shortlisted: 'bg-primary-container',
  Interview: 'bg-primary',
  Selected: 'bg-tertiary',
}
const DOT_COLOR = ['bg-primary-container', 'bg-on-surface-variant', 'bg-surface-bright']

export default function CandidateDashboard() {
  const navigate = useNavigate()
  const readPreferences = () => {
    try { return JSON.parse(localStorage.getItem('jobhub.jobPreferences') || '{}') } catch { return {} }
  }
  const [preferences, setPreferences] = useState(readPreferences)
  const [preferenceDraft, setPreferenceDraft] = useState(preferences)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState(null)

  // GET ENDPOINTS.candidateDashboard  -> { firstName, stats, pipeline, activity }   (src/lib/endpoints.js)
  const { data: dash } = useApi('candidateDashboard', mockDashboard)
  // GET ENDPOINTS.recommendedJobs     -> RecommendedJob[]
  const jobFilters = {
    location: preferences.location || undefined,
    jobType: preferences.jobType || undefined,
    workMode: preferences.workMode || undefined,
  }
  const { data: recommendedJobs } = useApi('recommendedJobs', mockJobs, { query: jobFilters })
  const { firstName, stats, pipeline, activity } = dash

  // bookmark toggle (optimistic). POSTs to ENDPOINTS.toggleSaveJob (':id' = job id)
  const [savedIds, setSavedIds] = useState(new Set())
  useEffect(() => {
    setSavedIds(new Set((dash.savedJobs || []).map((job) => job.jobId)))
  }, [dash.savedJobs])
  const savePreferences = () => {
    const cleaned = Object.fromEntries(Object.entries(preferenceDraft).filter(([, value]) => value))
    localStorage.setItem('jobhub.jobPreferences', JSON.stringify(cleaned))
    setPreferences(cleaned)
    setPreferencesOpen(false)
  }
  const toggleSave = async (id) => {
    const wasSaved = savedIds.has(id)
    setSavedIds((previous) => { const next = new Set(previous); wasSaved ? next.delete(id) : next.add(id); return next })
    try {
      await api.send('toggleSaveJob', { method: wasSaved ? 'DELETE' : 'POST', params: { id }, body: { jobId: id } })
    } catch (error) {
      setSavedIds((previous) => { const next = new Set(previous); wasSaved ? next.add(id) : next.delete(id); return next })
      console.error(error)
    }
  }

  return (
    <>
      <div className="w-full px-margin py-space-xl">
        <div className="flex flex-col w-full gap-space-xl">
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">01 // Overview</span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">Welcome back, {firstName}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Here's an overview of your job search and active applications.</p>
            </div>
            <div className="flex items-center gap-space-sm">
              <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors" type="button" onClick={() => { setPreferenceDraft(preferences); setPreferencesOpen(true) }}>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">tune</span>
                <span>Preferences</span>
              </button>
              <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-label-md text-label-md transition-colors" type="button" onClick={() => navigate("/candidate/jobs")}>
                <span className="material-symbols-outlined text-[18px]">search</span>
                <span>Browse Jobs</span>
              </button>
            </div>
          </section>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            <div className="flex flex-col justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">Applications</span>
                <span className="material-symbols-outlined text-[20px] text-primary">assignment</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  <CountUp value={stats.applications} />
                </span>
                <span className="font-label-sm text-label-sm text-primary">{stats.applicationsNote}</span>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">Interviews</span>
                <span className="material-symbols-outlined text-[20px] text-primary">event_available</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  <CountUp value={stats.interviews} />
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">{stats.interviewsNote}</span>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">Shortlisted</span>
                <span className="material-symbols-outlined text-[20px] text-primary">star</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  <CountUp value={stats.shortlisted} />
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">{stats.shortlistedNote}</span>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">Saved Jobs</span>
                <span className="material-symbols-outlined text-[20px] text-primary">bookmark</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  <CountUp value={stats.saved} />
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">{stats.savedNote}</span>
              </div>
            </div>
          </section>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Recommended Jobs</h2>
                  <span className="px-2 py-0.5 rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm">Latest Open Roles</span>
                </div>
                <a className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => { e.preventDefault(); navigate("/candidate/jobs") }}>
                  <span>View all</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
              <div className="flex flex-col gap-space-md">
                {recommendedJobs.map((item, i) => (
                    <article key={item.id} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors">
                      <div className="flex items-start gap-space-md min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 text-on-surface font-headline-sm text-headline-sm">{item.logo}</div>
                        <div className="flex flex-col gap-space-xs min-w-0">
                          <div className="flex flex-wrap items-center gap-space-sm">
                            <h3 className="font-title-md text-title-md text-on-surface truncate">{item.title}</h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm">{item.match}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                            <span className="text-on-surface">{item.company}</span>
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">{item.locationIcon}</span>
                              {item.location}
                            </span>
                            <span>{item.salary}</span>
                            <span className="px-2 py-0.5 rounded-lg bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">Full-time</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-space-sm shrink-0">
                        <button aria-label="Save job" type="button" onClick={() => toggleSave(item.id)} className={`save-btn w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-bright flex items-center justify-center transition-colors ${savedIds.has(item.id) ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}>
                          <span className="material-symbols-outlined text-[18px]">
                            {savedIds.has(item.id) ? 'bookmark' : 'bookmark_border'}
                          </span>
                        </button>
                        <button className="px-space-md py-space-sm rounded-lg bg-surface-container-high group-hover:bg-primary-container group-hover:text-on-primary-container text-on-surface font-label-md text-label-md transition-colors" type="button" onClick={() => setSelectedJob(item)}>View Job</button>
                      </div>
                    </article>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-space-lg">
              <div className="flex flex-col gap-space-md p-space-lg rounded-xl bg-surface-container-low">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Application Overview</h2>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">12 Total</span>
                </div>
                <div className="flex flex-col gap-space-md">
                  {pipeline.map((item, i) => (
                      <div key={i} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between font-body-sm text-body-sm">
                          <span className="text-on-surface-variant">{item.label}</span>
                          <span className="text-on-surface font-medium">{item.count}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                          <div className={`h-full rounded-full ${PIPE_COLOR[item.label]}`} style={{ width: `${Math.round((item.count / (pipeline[0]?.count || 1)) * 100)}%` }}></div>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-space-md p-space-lg rounded-xl bg-surface-container-low">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Recent Activity</h2>
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">history</span>
                </div>
                <div className="flex flex-col gap-space-md">
                  {activity.map((item, i) => (
                      <div key={i} className="flex items-start gap-space-sm">
                        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${DOT_COLOR[Math.min(i, 2)]}`}></div>
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <p className="font-body-sm text-body-sm text-on-surface">
                            {item.text}{" "}
                            <span className="font-medium">{item.company}</span>
                          </p>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{item.meta}</span>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {preferencesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreferencesOpen(false) }}>
          <section className="w-full max-w-lg rounded-2xl bg-surface-container p-space-lg shadow-xl" role="dialog" aria-modal="true" aria-labelledby="job-preferences-title">
            <h2 id="job-preferences-title" className="font-headline-sm text-headline-sm text-on-surface">Job preferences</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">Use these filters for jobs on your dashboard. Preferences are saved in this browser.</p>
            <div className="mt-space-lg flex flex-col gap-space-md">
              <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Preferred location
                <input className="rounded-lg bg-surface-container-lowest px-space-md py-space-sm text-on-surface" value={preferenceDraft.location || ''} onChange={(event) => setPreferenceDraft((current) => ({ ...current, location: event.target.value }))} placeholder="Any location" />
              </label>
              <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Job type
                <select className="rounded-lg bg-surface-container-lowest px-space-md py-space-sm text-on-surface" value={preferenceDraft.jobType || ''} onChange={(event) => setPreferenceDraft((current) => ({ ...current, jobType: event.target.value }))}>
                  <option value="">Any type</option><option value="FULL_TIME">Full-time</option><option value="PART_TIME">Part-time</option><option value="CONTRACT">Contract</option><option value="INTERNSHIP">Internship</option><option value="FREELANCE">Freelance</option>
                </select>
              </label>
              <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Work mode
                <select className="rounded-lg bg-surface-container-lowest px-space-md py-space-sm text-on-surface" value={preferenceDraft.workMode || ''} onChange={(event) => setPreferenceDraft((current) => ({ ...current, workMode: event.target.value }))}>
                  <option value="">Any work mode</option><option value="REMOTE">Remote</option><option value="HYBRID">Hybrid</option><option value="ONSITE">On-site</option>
                </select>
              </label>
            </div>
            <div className="mt-space-lg flex justify-end gap-space-sm">
              <button className="rounded-lg bg-surface-container-high px-space-md py-space-sm text-on-surface" type="button" onClick={() => setPreferencesOpen(false)}>Cancel</button>
              <button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" onClick={() => { setPreferenceDraft({}); localStorage.removeItem('jobhub.jobPreferences'); setPreferences({}); setPreferencesOpen(false) }}>Clear</button>
              <button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" onClick={savePreferences}>Save preferences</button>
            </div>
          </section>
        </div>
      )}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedJob(null) }}>
          <section className="w-full max-w-xl rounded-2xl bg-surface-container p-space-lg shadow-xl" role="dialog" aria-modal="true" aria-labelledby="job-detail-title">
            <h2 id="job-detail-title" className="font-headline-sm text-headline-sm text-on-surface">{selectedJob.title}</h2>
            <p className="mt-1 text-body-md text-on-surface-variant">{selectedJob.company} · {selectedJob.location}</p>
            <p className="mt-space-md text-body-sm text-on-surface">{selectedJob.salary} · {selectedJob.type}</p>
            {selectedJob.description && <p className="mt-space-md whitespace-pre-wrap text-body-sm text-on-surface-variant">{selectedJob.description}</p>}
            <div className="mt-space-lg flex justify-end">
              <button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" onClick={() => setSelectedJob(null)}>Close</button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
