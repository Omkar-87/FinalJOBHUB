import { motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AnimatedOutlet from './AnimatedOutlet'
import RouteProgress from './RouteProgress'
import UserMenu from './UserMenu'

// Sidebar items. Items without a screen in the design export point at <ComingSoon /> (see App.jsx).
const NAV = [
  { to: '/candidate/dashboard', icon: 'grid_view', label: 'Overview' },
  { to: '/candidate/jobs', icon: 'work', label: 'Find Jobs' },
  { to: '/candidate/applications', icon: 'assignment', label: 'Applications' },
  { to: '/candidate/saved', icon: 'bookmark', label: 'Saved Jobs' },
  { to: '/candidate/recommendations', icon: 'auto_awesome', label: 'Recommendations' },
  { to: '/candidate/profile', icon: 'person', label: 'My Profile' },
  { to: '/candidate/resume', icon: 'description', label: 'Resume' },
  { to: '/candidate/settings', icon: 'settings', label: 'Settings' },
]

export default function CandidateLayout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  return (
    <motion.div
      className="bg-surface-container-lowest min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <RouteProgress />
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant z-50 flex flex-col justify-between py-space-lg">
        <div className="flex flex-col">
          <div className="px-space-lg mb-space-xl flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary-container text-[22px]">auto_awesome</span>
            <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface">
              JOBHUB <span className="text-primary-container">AI</span>
            </span>
          </div>
          <nav className="flex flex-col gap-space-xs px-space-md">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className="relative flex items-center rounded-lg px-space-md py-space-sm transition-colors hover:bg-surface-container-high"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="candidate-nav-pill"
                        className="absolute inset-0 rounded-lg bg-primary-container"
                        transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center gap-space-sm font-body-md text-body-md ${
                        isActive ? 'text-on-primary-container font-medium' : 'text-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">{n.icon}</span>
                      <span>{n.label}</span>
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="px-space-md">
          <div className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container border border-outline-variant">
            <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-surface text-[18px]">person</span>
            </div>
            <div className="flex flex-col min-w-0">
              {/* user comes from the login response (AuthContext) */}
              <span className="font-body-sm text-body-sm text-on-surface truncate">{user?.fullName}</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant truncate">{user?.headline || 'Candidate'}</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="pl-64">
        <header className="fixed top-0 left-64 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-outline-variant z-40 px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-sm font-label-md text-label-md text-on-surface-variant">
            <span>Candidate Workspace</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-on-surface">JOBHUB AI</span>
          </div>
          <div className="flex items-center gap-space-md">
            <button
              type="button"
              className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-body-sm text-body-sm"
            >
              <span className="material-symbols-outlined text-[16px]">search</span>
              <span>Search...</span>
              <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant">⌘K</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/candidate/assistant')}
              className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md"
            >
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>JOBHUB AI</span>
            </button>
            <UserMenu avatarClass="w-8 h-8 rounded-full bg-primary flex items-center justify-center" />
          </div>
        </header>
        <main className="relative pt-16 min-h-screen bg-surface-container-lowest">
          <AnimatedOutlet />
        </main>
      </div>
    </motion.div>
  )
}
