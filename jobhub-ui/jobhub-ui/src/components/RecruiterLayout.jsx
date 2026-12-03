import { motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AnimatedOutlet from './AnimatedOutlet'
import RouteProgress from './RouteProgress'
import UserMenu from './UserMenu'

const NAV = [
  { to: '/recruiter/dashboard', icon: 'dashboard', label: 'Overview' },
  { to: '/recruiter/post-job', icon: 'add_box', label: 'Post a Job' },
  { to: '/recruiter/jobs', icon: 'work', label: 'My Jobs' },
  { to: '/recruiter/applications', icon: 'description', label: 'Applications' },
  { to: '/recruiter/candidates', icon: 'group', label: 'Candidates' },
  { to: '/recruiter/analytics', icon: 'bar_chart', label: 'Analytics' },
  { to: '/recruiter/company', icon: 'domain', label: 'Company Profile' },
  { to: '/recruiter/assistant', icon: 'auto_awesome', label: 'AI Assistant' },
  { to: '/recruiter/settings', icon: 'settings', label: 'Settings' },
]

const initials = (name = '') => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

export default function RecruiterLayout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  return (
    <motion.div
      className="bg-surface min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <RouteProgress />
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant z-50 flex flex-col justify-between py-space-lg">
        <div className="flex flex-col">
          <div className="px-space-lg mb-space-xl flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary text-[22px]">auto_awesome</span>
            <span className="font-title-md text-title-md tracking-tight text-on-surface">JOBHUB AI</span>
          </div>
          <nav className="flex-1 px-space-md space-y-space-xs">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className="relative flex items-center px-space-md py-space-sm rounded-xl transition-all hover:bg-surface-container-high"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="recruiter-nav-pill"
                        className="absolute inset-0 rounded-xl bg-primary-container"
                        transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center font-body-md text-body-md ${
                        isActive ? 'text-on-primary-container font-bold' : 'text-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined mr-3 text-[20px]">{n.icon}</span>
                      {n.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="px-space-md pt-space-md">
          <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="font-label-sm text-label-sm text-on-primary">{initials(user?.fullName)}</span>
            </div>
            <div className="min-w-0">
              <p className="font-label-md text-label-md text-on-surface truncate">{user?.fullName}</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant truncate">{user?.headline || 'Recruiter'}</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="pl-64">
        <header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
            <span>Recruiter Workspace</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="text-on-surface font-label-md text-label-md">JOBHUB AI</span>
          </div>
          <div className="flex items-center gap-space-md">
            <button type="button" onClick={() => navigate('/recruiter/jobs')} className="flex items-center gap-space-sm px-space-md py-space-xs rounded-xl bg-surface-container-low text-on-surface-variant font-body-sm text-body-sm w-56 justify-between hover:bg-surface-container-high">
              <span className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-[16px]">search</span>
                <span>Search...</span>
              </span>
              <span>Open job listings</span>
            </button>
            <button type="button" onClick={() => navigate('/recruiter/assistant')} className="flex items-center gap-space-xs px-space-md py-space-xs rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>JOBHUB AI</span>
            </button>
            <button type="button" onClick={() => navigate('/recruiter/applications')} className="flex items-center gap-space-xs px-space-md py-space-xs rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[16px]">description</span>
              <span>Review Applications</span>
            </button>
            <UserMenu avatarClass="w-8 h-8 rounded-full bg-primary flex items-center justify-center" />
          </div>
        </header>
        <main className="relative pt-16 bg-surface w-full px-margin">
          <AnimatedOutlet />
        </main>
      </div>
    </motion.div>
  )
}
