import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/** Avatar button in the header with a small "Log out" popover. */
export default function UserMenu({ avatarClass }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((o) => !o)} className={avatarClass} aria-label="Account menu">
        <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
      </button>
      {open && (
        <div className="absolute right-0 top-11 w-56 rounded-xl bg-surface-container-high border border-outline-variant shadow-[0_12px_32px_rgba(0,0,0,0.6)] p-space-sm z-50">
          <div className="px-space-md py-space-sm">
            <p className="font-label-md text-label-md text-on-surface truncate">{user?.fullName}</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => { logout(); navigate('/login') }}
            className="w-full flex items-center gap-space-sm px-space-md py-space-sm rounded-lg text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors font-body-sm text-body-sm"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
