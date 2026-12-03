import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApi } from '../../lib/useApi'
import { applications as mockApplications } from '../../data/mock'

const TABS = [['all', 'All'], ['applied', 'Applied'], ['under-review', 'Under Review'], ['shortlisted', 'Shortlisted'], ['interview', 'Interview'], ['selected', 'Selected'], ['rejected', 'Rejected']]
const slug = (s) => s.toLowerCase().replace(/\s+/g, '-')

const STATUS_BADGE = {
  "Selected": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-tertiary-container/20 text-tertiary",
  "Interview": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-primary/15 text-primary",
  "Shortlisted": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-primary-container/20 text-primary-fixed-dim",
  "Under Review": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-tertiary/15 text-tertiary-fixed-dim",
  "Applied": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant",
  "Rejected": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-error/15 text-error"
}

const STATUS_DOT = {
  "Selected": "w-1.5 h-1.5 rounded-full bg-tertiary",
  "Interview": "w-1.5 h-1.5 rounded-full bg-primary",
  "Shortlisted": "w-1.5 h-1.5 rounded-full bg-primary-container",
  "Under Review": "w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim",
  "Applied": "w-1.5 h-1.5 rounded-full bg-on-surface-variant",
  "Rejected": "w-1.5 h-1.5 rounded-full bg-error"
}

export default function MyApplications() {
  // GET ENDPOINTS.myApplications -> Application[]  [{ id, logo, role, company, location, date, status, note }]
  // status must be one of: Applied | Under Review | Shortlisted | Interview | Selected | Rejected
  const { data: applications } = useApi('myApplications', mockApplications)

  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null) // row shown in the right-hand detail drawer

  const tabs = TABS.map(([key, label]) => ({
    key,
    label,
    count: key === 'all' ? applications.length : applications.filter((a) => slug(a.status) === key).length,
  }))
  const visibleApps = applications.filter((a) => filter === 'all' || slug(a.status) === filter)

  return (
    <>
      <div className="w-full px-margin py-space-xl">
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
                <span>03</span>
                <span>/</span>
                <span>Application Tracker</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">My Applications</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Track the status of your submitted applications.</p>
            </div>
            <div className="flex items-center gap-6 bg-surface-container-low px-5 py-3.5 rounded-xl shadow-sm">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Response Rate</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-sm text-headline-sm text-on-surface">66.7%</span>
                  <span className="font-label-sm text-label-sm text-primary">+12%</span>
                </div>
              </div>
              <div className="w-24 h-8 text-primary">
                <svg className="w-full h-full overflow-visible" fill="none" viewBox="0 0 96 32">
                  <path d="M2 26C12 26 16 18 26 20C36 22 40 12 50 14C60 16 68 6 78 8C86 9.5 90 4 94 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <circle cx="94" cy="2" fill="currentColor" r="3" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1" id="status-tabs" role="tablist">
            {tabs.map((item, i) => (
                <button key={item.key} type="button" onClick={() => setFilter(item.key)} className={`filter-tab flex items-center gap-2 px-3.5 py-2 rounded-lg font-label-md text-label-md transition-colors whitespace-nowrap ${filter === item.key ? "bg-primary-container text-on-primary-container" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}>
                  <span>{item.label}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[11px] ${filter === item.key ? "bg-on-primary-container/15" : "bg-surface-container-high"}`}>{item.count}</span>
                </button>
            ))}
          </div>
          <div className="w-full bg-surface-container-low rounded-xl overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3.5 px-6 font-medium">Job Title & Company</th>
                    <th className="py-3.5 px-6 font-medium">Application Date</th>
                    <th className="py-3.5 px-6 font-medium">Current Status</th>
                    <th className="py-3.5 px-6 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-body-md" id="applications-tbody">
                  {visibleApps.map((item, i) => (
                      <tr key={item.id} className="app-row group bg-surface-container-low hover:bg-surface-container transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-on-surface font-headline-sm text-sm">{item.logo}</div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-title-md text-title-md text-on-surface truncate">{item.role}</span>
                              <span className="font-body-sm text-body-sm text-on-surface-variant truncate">{item.company} · {item.location}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">{item.date}</td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className={STATUS_BADGE[item.status]}>
                            <span className={STATUS_DOT[item.status]}></span>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button" onClick={() => setSelected(item)}>
                            <span>View Details</span>
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                          </button>
                        </td>
                      </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {visibleApps.length === 0 && (
            <div id="empty-state" className="py-14 px-6 flex flex-col items-center justify-center text-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[28px]">inbox</span>
              <p className="font-title-md text-title-md text-on-surface">No applications in this stage</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Select another filter tab to view your active applications.</p>
            </div>
            )}
          </div>
          {selected && (
          <motion.div className="fixed inset-0 z-50 flex justify-end bg-surface-container-lowest/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setSelected(null)}>
            <motion.div className="w-full max-w-md bg-surface-container-low h-full p-6 flex flex-col justify-between shadow-xl" initial={{ x: 48 }} animate={{ x: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Application Detail</span>
                  <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button" onClick={() => setSelected(null)}>
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    {selected?.role}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {selected?.company}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 bg-surface-container p-4 rounded-xl">
                  <div className="flex flex-col gap-1">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Applied On</span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      {selected?.date}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Current Status</span>
                    <span className="font-body-sm text-body-sm text-primary">
                      {selected?.status}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Latest Update</span>
                  <p className="font-body-md text-body-md text-on-surface leading-relaxed bg-surface-container p-4 rounded-xl">
                    {selected?.note}
                  </p>
                </div>
              </div>
              <button className="w-full py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors" type="button" onClick={() => setSelected(null)}>Close</button>
            </motion.div>
          </motion.div>
          )}
        </div>
      </div>
    </>
  )
}
