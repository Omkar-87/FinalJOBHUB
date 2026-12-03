import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useApi } from '../../lib/useApi'
import { recruiterDashboard as mockDashboard } from '../../data/mock'

const AXIS = {
  '30d': ['30 days ago', '20 days ago', '10 days ago', 'Today'],
  '14d': ['14 days ago', '10 days ago', '5 days ago', 'Today'],
  '7d': ['7 days ago', '5 days ago', '2 days ago', 'Today'],
}

// turns a series [{ label, value }, ...] into smooth SVG paths (viewBox 720 x 220, baseline y=195)
function buildChart(series) {
  const W = 720, BASE = 195, TOP = 24
  const max = Math.max(...series.map((s) => s.value), 1)
  const pts = series.map((s, i) => ({ ...s, x: (i / (series.length - 1)) * W, y: BASE - (s.value / max) * (BASE - TOP) }))
  let d = `M${pts[0].x},${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], cx = (a.x + b.x) / 2
    d += ` C${cx},${a.y} ${cx},${b.y} ${b.x},${b.y}`
  }
  return { pts, line: d, area: `${d} L${W},${BASE} L0,${BASE} Z` }
}

const CAND_STATUS = {
  "Shortlisted": "shrink-0 px-space-sm py-space-xs rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm",
  "Interview": "shrink-0 px-space-sm py-space-xs rounded-full bg-tertiary-container/20 text-tertiary font-label-sm text-label-sm",
  "Under Review": "shrink-0 px-space-sm py-space-xs rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm"
}

export default function RecruiterDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const firstName = user?.fullName?.split(' ')[0] || 'there'

  // GET ENDPOINTS.recruiterDashboard
  //   -> { stats:[{label,icon,value,note}], byJob:[{name,count}], topCandidates:[{id,initials,name,headline,match,job,status}],
  //        trends:{ '30d':[{label,value}], '14d':[...], '7d':[...] } }       (6 points per range)
  const { data } = useApi('recruiterDashboard', mockDashboard)
  const { stats, byJob, topCandidates, trends } = data
  const ranges = mockDashboard.ranges

  const [range, setRange] = useState('30d')
  const [tip, setTip] = useState(null)
  const chart = buildChart(trends[range])
  const maxJob = Math.max(...byJob.map((j) => Number(j.count)), 1)
  const totalApps = byJob.reduce((sum, j) => sum + Number(j.count), 0)
  const exportReport = () => {
    const rows = [['Metric', 'Value'], ...stats.map((item) => [item.label, item.value])]
    const csv = rows.map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'jobhub-recruiter-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md py-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase text-primary">01 / Pipeline Overview</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">•</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Updated just now</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Welcome back, {firstName}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Here is an overview of your active hiring pipeline.</p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors shadow-sm" type="button" onClick={exportReport}>
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Export Report</span>
            </button>
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md text-label-md transition-colors shadow-sm" type="button" onClick={() => navigate("/recruiter/post-job")}>
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Post a Job</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md mb-space-xl">
          {stats.map((item, i) => (
              <div key={item.label} className={`bg-surface-container-low hover:bg-surface-container rounded-xl p-space-md flex flex-col justify-between gap-space-sm transition-colors shadow-sm ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{item.label}</span>
                  <span className={`material-symbols-outlined text-[18px] ${['text-primary','text-on-surface-variant','text-primary','text-on-surface-variant','text-tertiary'][i] ?? "text-primary"}`}>{item.icon}</span>
                </div>
                <div className="flex items-baseline justify-between gap-space-xs">
                  <span className="font-headline-md text-headline-md text-on-surface">{item.value}</span>
                  <span className={`font-label-sm text-label-sm ${['text-primary','text-primary','text-on-surface-variant','text-on-surface-variant','text-tertiary'][i] ?? "text-on-surface-variant"}`}>{item.note}</span>
                </div>
              </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter pb-space-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md shadow-sm">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">02 / Pipeline</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Application status totals</h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                The backend currently provides aggregate application counts. Date-based trend history is not available yet.
              </p>
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-lg shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">03 / Role Distribution</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Applications by Job</h2>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">{totalApps} Total</span>
              </div>
              <div className="flex flex-col gap-space-md">
                {byJob.map((item, i) => (
                    <div key={item.name} className="flex flex-col gap-space-xs group">
                      <div className="flex items-center justify-between">
                        <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">{item.name}</span>
                        <span className="font-label-md text-label-md text-on-surface">{item.count}</span>
                      </div>
                      <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-primary-container rounded-full transition-all duration-500" style={{ width: `${(Number(item.count) / maxJob) * 100}%` }}></div>
                      </div>
                    </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-space-md bg-surface-container-low rounded-xl p-space-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">04 / Talent Feed</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Recent Candidates</h2>
              </div>
              <button className="font-label-md text-label-md text-primary hover:text-on-surface transition-colors" type="button" onClick={() => navigate("/recruiter/candidates")}>View All</button>
            </div>
            <div className="flex flex-col gap-space-sm">
              {topCandidates.map((item, i) => (
                  <div key={item.id} className="bg-surface-container hover:bg-surface-container-high rounded-xl p-space-md flex flex-col gap-space-sm transition-colors">
                    <div className="flex items-start justify-between gap-space-sm">
                      <div className="flex items-center gap-space-sm min-w-0">
                        <div className="w-10 h-10 rounded-full bg-primary-container/20 text-primary flex items-center justify-center shrink-0 font-label-md text-label-md">{item.initials}</div>
                        <div className="min-w-0">
                          <p className="font-title-md text-title-md text-on-surface truncate">{item.name}</p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{item.headline}</p>
                        </div>
                      </div>
                      <span className="shrink-0 px-space-sm py-space-xs rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm">{item.match}</span>
                    </div>
                    <div className="flex items-center justify-between gap-space-sm pt-space-xs">
                      <div className="flex items-center gap-space-xs min-w-0">
                        <span className="font-label-sm text-label-sm text-on-surface-variant truncate">{item.job}</span>
                      </div>
                      <span className={CAND_STATUS[item.status]}>{item.status}</span>
                    </div>
                    <button className="w-full py-space-xs rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container text-on-surface font-label-md text-label-md transition-colors" type="button" onClick={() => navigate('/recruiter/applications')}>View Applications</button>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
