import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useApi } from '../../lib/useApi'
import { analyticsByRange } from '../../data/mock'

const AXIS = {
  '7d': ['Day 1', 'Day 2', 'Day 4', 'Day 6', 'Day 7'],
  '30d': ['Day 1', 'Day 7', 'Day 14', 'Day 21', 'Day 30'],
  '90d': ['Day 1', 'Day 22', 'Day 45', 'Day 67', 'Day 90'],
}
const FUNNEL_BG = { Applied: 'bg-outline', 'Under Review': 'bg-secondary', Shortlisted: 'bg-primary-container', Interview: 'bg-primary', Selected: 'bg-tertiary', Rejected: 'bg-error' }
const ranges = [{ key: '7d', label: 'Last 7 Days' }, { key: '30d', label: 'Last 30 Days' }, { key: '90d', label: 'Last 90 Days' }]

// smooth SVG paths from a numeric series (viewBox 800 x 220, baseline y=200)
function buildChart(series) {
  const W = 800, BASE = 200, TOP = 35
  const max = Math.max(...series, 1)
  const pts = series.map((v, i) => ({ x: (i / (series.length - 1)) * W, y: BASE - (v / max) * (BASE - TOP) }))
  let d = `M ${pts[0].x},${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], cx = (a.x + b.x) / 2
    d += ` C ${cx},${a.y} ${cx},${b.y} ${b.x},${b.y}`
  }
  return { pts, line: d, area: `${d} L ${W},${BASE} L 0,${BASE} Z` }
}

const FUNNEL_DOT = {
  "Applied": "w-2 h-2 rounded-full bg-outline shrink-0",
  "Under Review": "w-2 h-2 rounded-full bg-secondary shrink-0",
  "Shortlisted": "w-2 h-2 rounded-full bg-primary-container shrink-0",
  "Interview": "w-2 h-2 rounded-full bg-primary shrink-0",
  "Selected": "w-2 h-2 rounded-full bg-tertiary shrink-0",
  "Rejected": "w-2 h-2 rounded-full bg-error shrink-0"
}

export default function Analytics() {
  const [range, setRange] = useState('30d')
  const [open, setOpen] = useState(false)
  useEffect(() => { const close = () => setOpen(false); document.addEventListener('click', close); return () => document.removeEventListener('click', close) }, [])

  // GET ENDPOINTS.analytics ?range=7d|30d|90d
  //   -> { metrics:[{label,icon,value,note}], peak:'24 / day', series:[6 numbers], topJobs:[{name,count}], funnel:[{label,count}] }
  // While the endpoint is empty the mock for the selected range is used.
  const { data } = useApi('analytics', null, { query: { range } })
  const a = data ?? analyticsByRange[range]
  const { metrics, topJobs, funnel } = a
  const chart = buildChart(a.series)
  const maxJob = Math.max(...topJobs.map((j) => Number(j.count)), 1)
  const funnelTotal = funnel.reduce((s, f) => s + Number(f.count), 0) || 1

  return (
    <>
      <div className="flex flex-col w-full gap-space-xl py-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase text-primary tracking-widest">01 / Intelligence</span>
              <span className="w-1 h-1 rounded-full bg-outline"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Live Pipeline</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Analytics</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Hiring velocity, pipeline conversion, and application metrics.</p>
          </div>
          <div className="px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Current aggregate totals</div>
                </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {metrics.map((item, i) => (
              <div key={item.label} className="bg-surface-container-low hover:bg-surface-container rounded-xl p-space-md flex flex-col justify-between gap-space-md transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{item.label}</span>
                  <span className={`material-symbols-outlined text-[18px] ${['text-primary','text-primary','text-primary','text-primary','text-tertiary'][i] ?? "text-primary"}`}>{item.icon}</span>
                </div>
                <div className="flex items-baseline justify-between gap-space-sm">
                  <span className="font-headline-md text-headline-md text-on-surface">{item.value}</span>
                  <span className={`font-label-sm text-label-sm ${['text-primary','text-primary','text-on-surface-variant','text-primary','text-tertiary'][i] ?? "text-on-surface-variant"}`}>{item.note}</span>
                </div>
              </div>
          ))}
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">02 / Trends</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Date-based application history</h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            The backend provides current aggregate status counts, but does not yet provide dated application trends or counts grouped by job.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">03 / Role Demand</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Applications by Job</h2>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Top 5 Active Roles</span>
            </div>
            <div className="flex flex-col gap-space-md">
              {topJobs.map((item, i) => (
                  <div key={item.name} className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-body-md text-on-surface truncate">{item.name}</span>
                      <span className="font-label-md text-label-md text-on-surface">{item.count}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-500 ${["bg-primary","bg-primary","bg-primary-container","bg-secondary","bg-outline"][i] ?? "bg-primary"}`} style={{ width: `${Math.round((item.count / maxJob) * 88)}%` }}></div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between gap-space-lg">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">04 / Funnel</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Application Status Distribution</h2>
            </div>
            <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex gap-0.5">
              {funnel.map((item, i) => (
                  <div key={i} className={`h-full ${FUNNEL_BG[funnel[i].label]}`} style={{ width: `${(funnel[i].count / funnelTotal) * 100}%` }} title={funnel[i].label}></div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-space-md">
              {funnel.map((item, i) => (
                  <div key={item.label} className="bg-surface-container rounded-lg p-space-sm flex items-center justify-between">
                    <div className="flex items-center gap-space-sm min-w-0">
                      <span className={FUNNEL_DOT[item.label]}></span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">{item.label}</span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface">{item.count}</span>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
