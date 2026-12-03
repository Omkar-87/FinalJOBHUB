import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useApi } from '../../lib/useApi'
import { companies as mockCompanies } from '../../data/mock'

export default function CompaniesDirectory() {
  // GET ENDPOINTS.companies -> [{ id, logo, industry, name, location, openPositions }]
  const { data: companies } = useApi('companies', mockCompanies)

  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('all')
  const q = query.trim().toLowerCase()
  const visibleCompanies = companies.filter(
    (c) =>
      (!q || c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)) &&
      (industry === 'all' || c.industry === industry),
  )

  return (
    <motion.div
      className="bg-surface min-h-screen font-body-md text-body-md text-on-surface"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-gutter">
          <Link className="flex items-center gap-space-sm shrink-0" to="/">
            <img alt="JOBHUB Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnLLVsy8wtqFZw3Ojg5TD07bKwdKaCnwrowRVaavgtzXHmNNRWbJCZu5IDfWwm-Iw0Ii7H8Cl8mVVjHeg_n1JyERaZO1WYhIx0R7pki-cvsya9kLyYvf0WYtGoka87Uv_E7lHdYVHsXlAKAldiAD_Dsec5QDUVCGaRWhB3_9Y-xOT1cLYrsJrvYLSFREPPDgTBqi0CIUJ25L4Y_v-fy88f9B2W0f_q1Qp76Kn48j9d" />
            <span className="font-title-md text-title-md tracking-tight text-on-surface">JOBHUB</span>
          </Link>
          <nav className="hidden md:flex items-center gap-space-lg">
            <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors" to="/login">Find Jobs</Link>
            <Link aria-current="page" className="transition-colors text-primary font-semibold" to="/companies">Companies</Link>
            <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors" to="/register">For Recruiters</Link>
          </nav>
          <div className="flex items-center gap-space-md shrink-0">
            <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors" to="/login">Log in</Link>
            <Link className="px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors" to="/register">Get Started</Link>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full pt-16 bg-surface">
        <div className="flex flex-col w-full">
          <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">01 / Directory</span>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">Companies</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant">Engineering-first organizations and AI research labs actively hiring through JOBHUB.</p>
              </div>
              <div className="flex items-center gap-space-lg bg-surface-container-low rounded-xl px-space-lg py-space-md shrink-0">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Active Roles</span>
                  <span className="font-headline-md text-headline-md text-on-surface" id="total-roles-count">152</span>
                </div>
                <div aria-hidden="true" className="w-24 h-10 text-primary">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 96 40">
                    <path d="M2 34L16 28L28 31L42 18L56 22L70 10L82 14L94 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <circle cx="94" cy="4" fill="currentColor" r="3" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="mt-space-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
              <div className="relative flex-1 max-w-xl">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
                <input className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:bg-surface-container transition-colors" placeholder="Search companies by name or location..." type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="relative min-w-[200px]">
                  <select aria-label="Filter by industry" className="w-full appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl pl-4 pr-10 py-3 focus:outline-none focus:bg-surface-container transition-colors cursor-pointer" value={industry} onChange={(e) => setIndustry(e.target.value)}>
                    <option value="all">All Industries</option>
                    <option value="AI & ML">AI & ML</option>
                    <option value="Developer Tools">Developer Tools</option>
                    <option value="Fintech">Fintech</option>
                    <option value="Productivity">Productivity</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter" id="companies-grid">
              {visibleCompanies.map((item, i) => (
                  <article key={item.id} className="company-card bg-surface-container hover:bg-surface-container-high rounded-xl p-space-lg flex flex-col justify-between gap-space-lg shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-start justify-between gap-space-md">
                      <div className="w-11 h-11 rounded-lg bg-surface-container-highest text-on-surface flex items-center justify-center font-headline-sm text-headline-sm shrink-0">{item.logo}</div>
                      <span className="px-space-sm py-space-xs rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">{item.industry}</span>
                    </div>
                    <div className="flex flex-col gap-space-xs min-w-0">
                      <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">{item.name}</h2>
                      <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        <span className="truncate">{item.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-space-md pt-space-sm">
                      <span className="font-label-md text-label-md text-primary">{item.openPositions} open positions</span>
                      <a className="px-space-md py-space-sm rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary text-on-surface font-label-md text-label-md transition-colors shrink-0" href="#" onClick={(e) => e.preventDefault()}>View Company</a>
                    </div>
                  </article>
              ))}
            </div>
            {visibleCompanies.length === 0 && (
            <div className="flex flex-col items-center justify-center text-center py-space-xl bg-surface-container-low rounded-xl mt-space-md">
              <span className="material-symbols-outlined text-[32px] text-on-surface-variant mb-space-sm">search_off</span>
              <p className="font-title-md text-title-md text-on-surface">No companies match your criteria</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Try adjusting your search query or industry filter.</p>
              <button className="mt-space-md px-space-md py-space-sm rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary text-on-surface font-label-md text-label-md transition-colors" type="button" onClick={() => { setQuery(''); setIndustry('all') }}>Reset filters</button>
            </div>
            )}
          </section>
        </div>
      </main>
      <footer className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="flex items-center gap-space-sm">
            <img alt="JOBHUB Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnLLVsy8wtqFZw3Ojg5TD07bKwdKaCnwrowRVaavgtzXHmNNRWbJCZu5IDfWwm-Iw0Ii7H8Cl8mVVjHeg_n1JyERaZO1WYhIx0R7pki-cvsya9kLyYvf0WYtGoka87Uv_E7lHdYVHsXlAKAldiAD_Dsec5QDUVCGaRWhB3_9Y-xOT1cLYrsJrvYLSFREPPDgTBqi0CIUJ25L4Y_v-fy88f9B2W0f_q1Qp76Kn48j9d" />
            <span className="font-title-md text-title-md text-on-surface">JOBHUB</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-lg">
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>Candidates</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>Recruiters</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>Companies</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>About</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>Contact</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
          </div>
          <div className="font-label-sm text-label-sm text-on-surface-variant">© 2025 JOBHUB AI</div>
        </div>
      </footer>
    </motion.div>
  )
}
