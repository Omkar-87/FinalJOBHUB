import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api, setToken } from '../lib/api'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

const USER_KEY = 'jobhub.user'
const readUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
}

/** Normalises whatever your backend returns into the shape the UI uses. */
const normalizeUser = (u) => ({
  ...u,
  // backend may send 'CANDIDATE' / 'RECRUITER' / 'ROLE_CANDIDATE' — UI uses lowercase
  role: String(u.role || 'candidate').replace('ROLE_', '').toLowerCase(),
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser)

  const persist = (u, token) => {
    const nu = normalizeUser(u)
    setUser(nu)
    localStorage.setItem(USER_KEY, JSON.stringify(nu))
    if (token) setToken(token)
    return nu
  }

  const login = useCallback(async ({ email, password }) => {
    const res = await api.send('login', { method: 'POST', body: { email, password } })
    if (res.__mock) {
      // DEMO MODE (login endpoint not set): any credentials work.
      // Use an email containing "recruit" to enter the recruiter workspace.
      const isRecruiter = /recruit/i.test(email)
      return persist(
        isRecruiter
          ? { fullName: 'Sarah Chen', email, role: 'recruiter', headline: 'Head of Talent, Linear' }
          : { fullName: 'Alex Rivera', email, role: 'candidate', headline: 'Senior Engineer' },
        'demo-token',
      )
    }
    return persist(res.user, res.token)
  }, [])

  const register = useCallback(async ({ fullName, email, password, role }) => {
    const res = await api.send('register', { method: 'POST', body: { fullName, email, password, role } })
    if (res.__mock) {
      return persist({ fullName, email, role, headline: role === 'recruiter' ? 'Recruiter' : 'Candidate' }, 'demo-token')
    }
    // backend returned user+token -> log straight in, otherwise caller sends them to /login
    if (res.token && res.user) return persist(res.user, res.token)
    return null
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, register, logout }), [user, login, register, logout])
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
