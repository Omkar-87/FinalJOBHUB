import { useState } from 'react'
import { useApi } from '../../lib/useApi'
import { recruiterApplications as mockApps } from '../../data/mock'

const AVATAR = {
  "Shortlisted": "w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-label-md text-label-md",
  "Interview": "w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0 font-label-md text-label-md",
  "Selected": "w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-label-md text-label-md",
  "Under Review": "w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0 font-label-md text-label-md",
  "Applied": "w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0 font-label-md text-label-md",
  "Rejected": "w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0 font-label-md text-label-md"
}

const STATUS_BADGE = {
  "Shortlisted": "inline-flex items-center px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm",
  "Interview": "inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary/15 text-tertiary font-label-sm text-label-sm",
  "Selected": "inline-flex items-center px-2.5 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm",
  "Under Review": "inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm",
  "Applied": "inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm",
  "Rejected": "inline-flex items-center px-2.5 py-1 rounded-full bg-error/15 text-error font-label-sm text-label-sm"
}

export default function RecruiterApplications() {
  // GET ENDPOINTS.recruiterApplications
  //   -> [{ id, initials, name, headline, job, location, applied, score (0-100), status }]
  // status: Applied | Under Review | Shortlisted | Interview | Selected | Rejected
  // (to change a status from this screen use ENDPOINTS.updateApplicationStatus — PATCH /:id/status { status })
  const { data: apps } = useApi('recruiterApplications', mockApps)

  const [query, setQuery] = useState('')
  const [job, setJob] = useState('all')
  const [status, setStatus] = useState('all')
  const [minScore, setMinScore] = useState('all')
  const [selectedApplication, setSelectedApplication] = useState(null)

  const jobTitles = [...new Set(apps.map((a) => a.job))]
  const avgScore = apps.length ? Math.round(apps.reduce((s, a) => s + a.score, 0) / apps.length) : 0
  const q = query.trim().toLowerCase()
  const visibleApps = apps.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q) || a.headline.toLowerCase().includes(q) || a.job.toLowerCase().includes(q)) &&
      (job === 'all' || a.job === job) &&
      (status === 'all' || a.status === status) &&
      (minScore === 'all' || a.score >= Number(minScore)),
  )
  const hasFilters = q !== '' || job !== 'all' || status !== 'all' || minScore !== 'all'
  const reset = () => { setQuery(''); setJob('all'); setStatus('all'); setMinScore('all') }

  return (
    <>
      <div className="flex flex-col w-full pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pt-space-lg pb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">01 / Pipeline</span>
              <span className="text-on-surface-variant font-label-sm text-label-sm">•</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{apps.length} Active Candidates</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Applications</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Review and manage candidates across all your open roles.</p>
          </div>
          <div className="flex items-center gap-space-sm">
            <div className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container-low">
              <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">AI Match Avg:</span>
              <span className="font-label-md text-label-md text-on-surface">{avgScore}%</span>
            </div>
            {hasFilters && (
            <button type="button" className="items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-label-md text-label-md transition-colors inline-flex" onClick={reset}>
              <span className="material-symbols-outlined text-[16px]">restart_alt</span>
              {" "}
              <span>Reset Filters</span>
            </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-space-md mb-space-lg p-space-md rounded-xl bg-surface-container-low">
          <div className="lg:col-span-5 relative flex items-center">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] absolute left-3 pointer-events-none">search</span>
            <input className="w-full bg-surface-container text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:bg-surface-container-high transition-colors" placeholder="Search candidate name, role, or skills..." type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="lg:col-span-3 relative flex items-center">
            <select className="w-full appearance-none bg-surface-container text-on-surface font-body-sm text-body-sm rounded-xl pl-3.5 pr-9 py-2.5 focus:outline-none focus:bg-surface-container-high transition-colors cursor-pointer" value={job} onChange={(e) => setJob(e.target.value)}>
<option value="all">All Jobs</option>
{jobTitles.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] absolute right-3 pointer-events-none">expand_more</span>
          </div>
          <div className="lg:col-span-2 relative flex items-center">
            <select className="w-full appearance-none bg-surface-container text-on-surface font-body-sm text-body-sm rounded-xl pl-3.5 pr-9 py-2.5 focus:outline-none focus:bg-surface-container-high transition-colors cursor-pointer" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] absolute right-3 pointer-events-none">expand_more</span>
          </div>
          <div className="lg:col-span-2 relative flex items-center">
            <select className="w-full appearance-none bg-surface-container text-on-surface font-body-sm text-body-sm rounded-xl pl-3.5 pr-9 py-2.5 focus:outline-none focus:bg-surface-container-high transition-colors cursor-pointer" value={minScore} onChange={(e) => setMinScore(e.target.value)}>
              <option value="all">All Scores</option>
              <option value="90">90%+</option>
              <option value="80">80%+</option>
            </select>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] absolute right-3 pointer-events-none">expand_more</span>
          </div>
        </div>
        <div className="w-full overflow-x-auto rounded-xl bg-surface-container-lowest">
          <div className="min-w-[880px] w-full flex flex-col gap-y-px bg-surface-container-high">
            <div className="grid grid-cols-12 gap-space-md px-space-lg py-3 bg-surface-container-lowest items-center">
              <div className="col-span-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Candidate</div>
              <div className="col-span-3 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Applied Job</div>
              <div className="col-span-2 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Application Date</div>
              <div className="col-span-1 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Match</div>
              <div className="col-span-1 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Status</div>
              <div className="col-span-1 text-right font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Action</div>
            </div>
            {visibleApps.map((item, i) => (
                <div key={item.id} className="candidate-row grid grid-cols-12 gap-space-md px-space-lg py-space-md bg-surface-container-lowest hover:bg-surface-container-low transition-colors items-center">
                  <div className="col-span-4 flex items-center gap-space-md min-w-0">
                    <div className={AVATAR[item.status]}>{item.initials}</div>
                    <div className="min-w-0">
                      <p className="font-title-md text-title-md text-on-surface truncate">{item.name}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{item.headline}</p>
                    </div>
                  </div>
                  <div className="col-span-3 min-w-0">
                    <p className="font-body-md text-body-md text-on-surface truncate">{item.job}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant truncate">{item.location}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{item.applied}</p>
                  </div>
                  <div className="col-span-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[12px]">auto_awesome</span>
                      {item.score}%
                    </span>
                  </div>
                  <div className="col-span-1">
                    <span className={STATUS_BADGE[item.status]}>{item.status}</span>
                  </div>
                  <div className="col-span-1 text-right">
                    <button className="view-app-btn font-label-md text-label-md text-on-surface hover:text-primary transition-colors whitespace-nowrap" type="button" onClick={() => setSelectedApplication(item)}>View Application</button>
                  </div>
                </div>
            ))}
            {visibleApps.length === 0 && (
            <div className="flex-col items-center justify-center py-space-xl px-space-lg bg-surface-container-lowest text-center">
              <span className="material-symbols-outlined text-on-surface-variant text-[32px] mb-space-sm">person_search</span>
              <p className="font-title-md text-title-md text-on-surface">No matching applications</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Try adjusting your filters or search query.</p>
            </div>
            )}
          </div>
        </div>
      </div>
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedApplication(null) }}>
          <section className="w-full max-w-lg rounded-2xl bg-surface-container p-space-lg shadow-xl" role="dialog" aria-modal="true" aria-labelledby="application-detail-title">
            <h2 id="application-detail-title" className="font-headline-sm text-headline-sm text-on-surface">Application details</h2>
            <div className="mt-space-md flex flex-col gap-space-sm text-body-sm text-on-surface">
              <p><span className="text-on-surface-variant">Candidate: </span>{selectedApplication.name}</p>
              <p><span className="text-on-surface-variant">Headline: </span>{selectedApplication.headline}</p>
              <p><span className="text-on-surface-variant">Job: </span>{selectedApplication.job}</p>
              <p><span className="text-on-surface-variant">Location: </span>{selectedApplication.location || 'Not provided'}</p>
              <p><span className="text-on-surface-variant">Applied: </span>{selectedApplication.applied || 'Not provided'}</p>
              <p><span className="text-on-surface-variant">Status: </span>{selectedApplication.status}</p>
            </div>
            <div className="mt-space-lg flex justify-end">
              <button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" onClick={() => setSelectedApplication(null)}>Close</button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
