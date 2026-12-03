import { Fragment, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'

const JOB_STATUS = {
  "Active": {
    "badge": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm",
    "dot": "w-1.5 h-1.5 rounded-full bg-primary"
  },
  "Draft": {
    "badge": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary/15 text-tertiary font-label-sm text-label-sm",
    "dot": "w-1.5 h-1.5 rounded-full bg-tertiary"
  },
  "Closed": {
    "badge": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm",
    "dot": "w-1.5 h-1.5 rounded-full bg-on-secondary-container"
  }
}

export default function MyJobs() {
  const navigate = useNavigate()

  // GET ENDPOINTS.myJobs -> [{ id, title, team, salary, location, type, applications, newApplications, status, posted }]
  // status: 'Active' | 'Draft' | 'Closed'
  const { data: jobs, setData: setJobs, loading, error, refetch } = useApi('myJobs', [])

  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const count = (s) => jobs.filter((j) => j.status === s).length
  const counts = { Active: count('Active'), Draft: count('Draft'), Closed: count('Closed') }
  const totalApps = jobs.reduce((sum, j) => sum + (j.applications || 0), 0)
  const tabs = [
    { key: 'all', label: 'All', count: jobs.length },
    { key: 'Active', label: 'Active', count: counts.Active },
    { key: 'Draft', label: 'Draft', count: counts.Draft },
    { key: 'Closed', label: 'Closed', count: counts.Closed },
  ]
  const q = query.trim().toLowerCase()
  const visibleJobs = jobs.filter(
    (j) =>
      (filter === 'all' || j.status === filter) &&
      (!q || j.title.toLowerCase().includes(q) || j.location.toLowerCase().includes(q)),
  )

  // DELETE ENDPOINTS.deleteJob  (':id' = job id). The row is removed optimistically.
  const deleteJob = async (id) => {
    const prev = jobs
    setJobs((list) => list.filter((j) => j.id !== id))
    try { await api.send('deleteJob', { method: 'DELETE', params: { id } }) }
    catch (e) { console.error(e); setJobs(prev) }
  }

  // client-side CSV of whatever is currently visible
  const exportCsv = () => {
    const head = ['Title', 'Team', 'Salary', 'Location', 'Type', 'Applications', 'Status', 'Posted']
    const lines = visibleJobs.map((j) => [j.title, j.team, j.salary, j.location, j.type, j.applications, j.status, j.posted].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
    const url = URL.createObjectURL(new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv' }))
    const a = document.createElement('a')
    a.href = url; a.download = 'job-listings.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pt-space-lg pb-space-xl">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">01 / Pipeline</span>
              <span className="text-outline">•</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Q4 Hiring Cycle</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">My Job Listings</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Manage your open, paused, and draft job postings.</p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors" type="button" onClick={exportCsv}>
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Export CSV</span>
            </button>
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-colors shadow-sm" type="button" onClick={() => navigate("/recruiter/post-job")}>
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Post a Job</span>
            </button>
          </div>
        </div>
        {loading && <p className="mb-space-md text-on-surface-variant" role="status">Loading your job listings…</p>}
        {error && (
          <div className="mb-space-md flex flex-wrap items-center justify-between gap-space-sm rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">
            <span>Could not load your job listings: {error.message}</span>
            <button className="rounded-lg bg-surface-container-high px-space-md py-space-sm text-on-surface" type="button" onClick={refetch}>Try again</button>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-space-xl">
          <div className="bg-surface-container-low rounded-xl p-space-lg flex items-center justify-between">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Active Roles</span>
              <div className="flex items-baseline gap-space-sm">
                <span className="font-headline-md text-headline-md text-on-surface">
                  {counts.Active}
                </span>
                <span className="font-label-sm text-label-sm text-primary">+2 this month</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="14" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
                <circle cx="18" cy="18" r="14" stroke="currentColor" strokeDasharray="62 88" strokeLinecap="round" strokeWidth="3" transform="rotate(-90 18 18)" />
              </svg>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-space-lg flex items-center justify-between">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Total Applications</span>
              <div className="flex items-baseline gap-space-sm">
                <span className="font-headline-md text-headline-md text-on-surface">
                  {totalApps}
                </span>
                <span className="font-label-sm text-label-sm text-tertiary">92% AI-screened</span>
              </div>
            </div>
            <div className="w-24 h-10 flex items-end text-primary">
              <svg className="w-full h-full" fill="none" viewBox="0 0 96 40">
                <path d="M2 34L18 26L34 30L50 16L66 20L82 8L94 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <circle cx="94" cy="12" fill="currentColor" r="3" />
              </svg>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-space-lg flex items-center justify-between">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Avg. Time to Fill</span>
              <div className="flex items-baseline gap-space-sm">
                <span className="font-headline-md text-headline-md text-on-surface">18d</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">-4d vs target</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[22px]">schedule</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
          <div className="relative w-full lg:w-80">
            <span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
            <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:bg-surface-container transition-colors" placeholder="Search jobs by title or location..." type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-space-xs p-1 rounded-xl bg-surface-container-low w-fit" id="status-filter-tabs">
            {tabs.map((item, i) => (
                <button key={item.key} type="button" onClick={() => setFilter(item.key)} className={filter === item.key ? "filter-tab px-space-md py-1.5 rounded-lg font-label-md text-label-md bg-surface-container-highest text-on-surface transition-colors" : "filter-tab px-space-md py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors"}>{item.label} {item.count}</button>
            ))}
          </div>
        </div>
        <div className="w-full bg-surface-container-low rounded-xl overflow-hidden mb-space-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container">
                  <th className="py-space-md px-space-lg font-label-sm text-label-sm uppercase tracking-wider text-outline">Job Title</th>
                  <th className="py-space-md px-space-md font-label-sm text-label-sm uppercase tracking-wider text-outline">Location</th>
                  <th className="py-space-md px-space-md font-label-sm text-label-sm uppercase tracking-wider text-outline">Job Type</th>
                  <th className="py-space-md px-space-md font-label-sm text-label-sm uppercase tracking-wider text-outline">Applications</th>
                  <th className="py-space-md px-space-md font-label-sm text-label-sm uppercase tracking-wider text-outline">Status</th>
                  <th className="py-space-md px-space-md font-label-sm text-label-sm uppercase tracking-wider text-outline">Date Posted</th>
                  <th className="py-space-md px-space-lg font-label-sm text-label-sm uppercase tracking-wider text-outline text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
<AnimatePresence initial={false}>
  {visibleJobs.map((j) => (
    <Fragment key={j.id}>
      <motion.tr
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, x: -24 }}
        className="job-row group hover:bg-surface-container transition-colors"
      >
        <td className="py-space-md px-space-lg">
          <div className="flex flex-col">
            <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">{j.title}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">{j.team} · {j.salary}</span>
          </div>
        </td>
        <td className="py-space-md px-space-md font-body-sm text-body-sm text-on-surface-variant">{j.location}</td>
        <td className="py-space-md px-space-md font-body-sm text-body-sm text-on-surface-variant">{j.type}</td>
        <td className="py-space-md px-space-md">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-md text-label-md text-on-surface">{j.applications}</span>
            {j.newApplications > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm">{j.newApplications} new</span>
            )}
          </div>
        </td>
        <td className="py-space-md px-space-md">
          <span className={JOB_STATUS[j.status]?.badge}>
            <span className={JOB_STATUS[j.status]?.dot}></span>
            {j.status}
          </span>
        </td>
        <td className="py-space-md px-space-md font-body-sm text-body-sm text-on-surface-variant">{j.posted}</td>
        <td className="py-space-md px-space-lg text-right">
          <div className="inline-flex items-center justify-end gap-space-xs">
            
            <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="View job" aria-label={`View ${j.title}`} onClick={() => navigate(`/recruiter/post-job?edit=${j.id}`)} type="button">
              <span className="material-symbols-outlined text-[18px]">visibility</span>
            </button>
            <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Edit job" aria-label={`Edit ${j.title}`} onClick={() => navigate(`/recruiter/post-job?edit=${j.id}`)} type="button">
              <span className="material-symbols-outlined text-[18px]">edit</span>
            </button>
            <button onClick={() => deleteJob(j.id)} className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors" title="Delete" type="button">
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        </td>
      </motion.tr>
      <tr><td colSpan={7} className="p-0"><div className="h-px w-full bg-outline-variant/40"></div></td></tr>
    </Fragment>
  ))}
</AnimatePresence>
              </tbody>
            </table>
          </div>
          {visibleJobs.length === 0 && (
          <div className="py-space-xl px-space-lg text-center flex flex-col items-center justify-center gap-space-sm">
            <span className="material-symbols-outlined text-[32px] text-outline">work_off</span>
            <p className="font-title-md text-title-md text-on-surface">No matching job listings</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{jobs.length ? "Try adjusting your search query or status filter." : "No jobs have been returned by the backend for this recruiter yet."}</p>
          </div>
          )}
        </div>
      </div>
    </>
  )
}
