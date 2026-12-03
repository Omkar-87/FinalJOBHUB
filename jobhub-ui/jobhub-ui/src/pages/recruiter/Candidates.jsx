import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApi } from '../../lib/useApi'
import { candidates as mockCandidates } from '../../data/mock'

const AVATAR = [
  "w-11 h-11 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-title-md text-title-md",
  "w-11 h-11 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-title-md text-title-md",
  "w-11 h-11 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-title-md text-title-md"
]

const chips = [
  { key: 'all', label: 'All' },
  { key: '95+', label: '95%+ Match' },
  { key: 'frontend', label: 'Frontend & Design' },
  { key: 'ai', label: 'AI / ML' },
]

export default function Candidates() {
  // GET ENDPOINTS.candidates
  //   -> [{ id, name, title, avatar (url|null), initials, score (0-100), meta ('9+ yrs • City'), skills[], availability, tags }]
  // `tags` is a space-separated string used by the filter chips ("frontend", "ai"...). Do this filtering server-side if you prefer.
  const { data: candidates } = useApi('candidates', mockCandidates)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const q = query.trim().toLowerCase()
  const visible = candidates.filter((c) => {
    const hay = `${c.name} ${c.title} ${c.skills.join(' ')} ${c.meta}`.toLowerCase()
    const okFilter = filter === 'all' || (filter === '95+' ? c.score >= 95 : (c.tags || '').includes(filter))
    return okFilter && (!q || hay.includes(q))
  })

  return (
    <>
      <div className="flex flex-col w-full pb-space-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg pt-space-lg pb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">04 / Talent Pool</span>
              <span className="text-on-surface-variant font-label-sm text-label-sm">•</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Applicants from your jobs</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Candidates</h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">Review candidates who have applied to your open roles.</p>
          </div>
          <div className="flex items-center gap-space-md bg-surface-container-low rounded-xl px-space-md py-space-sm shadow-sm">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-md text-label-md text-on-surface">AI Shortlist Ready</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant truncate">6 high-affinity profiles ranked for Senior Engineering</span>
            </div>
            <svg aria-hidden="true" className="w-16 h-8 text-primary shrink-0" fill="none" viewBox="0 0 64 32">
              <path d="M2 26C10 24 14 14 22 16C30 18 34 8 42 10C50 12 54 4 62 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <circle cx="62" cy="6" fill="currentColor" r="2.5" />
            </svg>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md pb-space-lg">
          <div className="relative flex-1 max-w-xl">
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
            <input className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:bg-surface-container transition-colors shadow-sm" placeholder="Search by name, professional headline, or skills..." type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-space-sm flex-wrap">
            {chips.map((item, i) => (
                <button key={item.key} type="button" onClick={() => setFilter(item.key)} className={filter === item.key ? "filter-chip px-3.5 py-2 rounded-xl font-label-md text-label-md bg-primary-container text-on-primary-container transition-colors" : "filter-chip px-3.5 py-2 rounded-xl font-label-md text-label-md bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"}>{item.key === "all" ? `All (${candidates.length})` : item.label}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
{visible.map((c, i) => (
  <motion.article
    key={c.id}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="candidate-card group flex flex-col justify-between bg-surface-container-low hover:bg-surface-container rounded-xl p-space-lg transition-all duration-200 shadow-sm hover:shadow-md"
  >
    <div className="flex flex-col gap-space-md">
      <div className="flex items-start justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm min-w-0">
          {c.avatar ? (
            <img alt={c.name} className="w-11 h-11 rounded-full object-cover shrink-0 bg-surface-container-high" src={c.avatar} />
          ) : (
            <div className={AVATAR[i % AVATAR.length]}>{c.initials}</div>
          )}
          <div className="flex flex-col min-w-0">
            <h2 className="font-title-md text-title-md text-on-surface truncate">{c.name}</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{c.title}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm shrink-0">
          <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          {c.score}% Match
        </span>
      </div>
      <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
        <span className="material-symbols-outlined text-[16px]">work_history</span>
        <span>{c.meta}</span>
      </div>
      <div className="flex flex-wrap gap-space-xs">
        {c.skills.map((s) => (
          <span key={s} className="px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">{s}</span>
        ))}
      </div>
    </div>
    <div className="pt-space-md mt-space-md flex items-center justify-between">
      <span className="font-label-sm text-label-sm text-on-surface-variant">{c.availability}</span>
      
      <button className="px-3.5 py-2 rounded-xl bg-surface-container-high text-on-surface group-hover:bg-primary-container group-hover:text-on-primary-container font-label-md text-label-md transition-colors" type="button" onClick={() => setSelectedCandidate(c)}>
        View Profile
      </button>
    </div>
  </motion.article>
))}
        </div>
        {visible.length === 0 && (
        <div className="flex-col items-center justify-center py-space-xl text-center bg-surface-container-low rounded-xl mt-space-lg">
          <span className="material-symbols-outlined text-[36px] text-on-surface-variant mb-space-sm">person_search</span>
          <p className="font-title-md text-title-md text-on-surface">No matching candidates found</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Try adjusting your search query or clearing active filters.</p>
        </div>
        )}
        {selectedCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCandidate(null) }}>
            <section className="w-full max-w-lg rounded-2xl bg-surface-container p-space-lg shadow-xl" role="dialog" aria-modal="true" aria-labelledby="candidate-detail-title">
              <h2 id="candidate-detail-title" className="font-headline-sm text-headline-sm text-on-surface">{selectedCandidate.name}</h2>
              <p className="mt-1 text-body-md text-on-surface-variant">{selectedCandidate.title}</p>
              <p className="mt-space-md text-body-sm text-on-surface-variant">{selectedCandidate.meta || 'Candidate applied to one of your jobs.'}</p>
              <div className="mt-space-md flex flex-wrap gap-space-sm">{selectedCandidate.skills.map((skill) => <span key={skill} className="rounded-full bg-surface-container-high px-space-sm py-space-xs text-body-sm text-on-surface">{skill}</span>)}</div>
              <div className="mt-space-lg flex justify-end"><button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" onClick={() => setSelectedCandidate(null)}>Close</button></div>
            </section>
          </div>
        )}
      </div>
    </>
  )
}
