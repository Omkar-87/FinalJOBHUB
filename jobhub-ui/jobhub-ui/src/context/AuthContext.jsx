import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api, setToken } from '../lib/api'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

const USER_KEY = 'jobhub.user'
const readUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
}

const normalizeUser = (user = {}) => {
  const roleValue = String(user.role || 'EMPLOYEE').replace(/^ROLE_/, '').toUpperCase()
  const role = roleValue === 'EMPLOYER' ? 'recruiter' : roleValue === 'EMPLOYEE' ? 'candidate' : roleValue.toLowerCase()
  const fullName = user.fullName || user.name || user.username || ''
  return { ...user, name: fullName, fullName, username: user.username || user.name || '', role }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser)

  const persist = (value, token) => {
    const normalized = normalizeUser(value)
    setUser(normalized)
    localStorage.setItem(USER_KEY, JSON.stringify(normalized))
    if (token) setToken(token)
    return normalized
  }

  const login = useCallback(async ({ email, password }) => {
    const result = await api.send('login', {
      method: 'POST',
      body: { username: email, password },
    })
    if (result.__mock) {
      const recruiter = /recruit/i.test(email)
      return persist(
        recruiter
          ? { fullName: 'Sarah Chen', email, role: 'recruiter', headline: 'Head of Talent, Linear' }
          : { fullName: 'Alex Rivera', email, role: 'candidate', headline: 'Senior Engineer' },
        'demo-token',
      )
    }
    return persist(result.user || result, result.token)
  }, [])

  const register = useCallback(async ({ fullName, email, password, role }) => {
    const result = await api.send('register', {
      method: 'POST',
      body: {
        username: fullName,
        email,
        password,
        role: role === 'recruiter' ? 'EMPLOYER' : 'EMPLOYEE',
      },
    })
    if (result.__mock) {
      return persist({ fullName, email, role, headline: role === 'recruiter' ? 'Recruiter' : 'Candidate' }, 'demo-token')
    }
    if (result.token) return persist(result.user || result, result.token)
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
