import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const homeFor = (user) => (user?.role === 'recruiter' ? '/recruiter/dashboard' : '/candidate/dashboard')

/** <Route element={<RequireAuth role="candidate" />}> ... children ... </Route> */
export default function RequireAuth({ role }) {
  const { user } = useAuth()
  const loc = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />
  if (role && user.role !== role) return <Navigate to={homeFor(user)} replace />
  return <Outlet />
}
