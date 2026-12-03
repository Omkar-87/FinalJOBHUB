import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { homeFor } from '../../components/RequireAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // POST ENDPOINTS.login  body: { email, password }
  //   -> { token, user: { id, fullName, email, role: 'CANDIDATE' | 'RECRUITER', headline? } }
  // (while the endpoint is empty, any credentials work — use an email containing "recruit" for the recruiter side)
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login({ email, password })
      navigate(location.state?.from?.pathname || homeFor(user), { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed')
      setLoading(false)
    }
  }

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[760px]">
          <div className="lg:col-span-6 relative flex flex-col justify-between p-8 lg:p-16 bg-surface-container-lowest overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-primary-container/5 blur-3xl pointer-events-none"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container shadow-md">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface">
                  JOBHUB{" "}
                  <span className="text-primary-container">AI</span>
                </span>
              </div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">01 / Talent Intelligence</span>
            </div>
            <div className="relative z-10 my-12 lg:my-0 flex flex-col gap-8">
              <div className="relative w-full h-56 lg:h-64 rounded-xl overflow-hidden shadow-xl bg-surface-container">
                <img className="w-full h-full object-cover opacity-80" data-alt="Minimalist architectural dark studio workspace with subtle violet ambient light, sleek glass partitions, and soft shadows, editorial photography style, monochrome charcoal and obsidian tones with restrained lavender highlights, quiet authority and precision." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1BACdJVG5V--n3tR8NaVyiN8LGQ5EOQA8RO98pFHkkSNu03kc255TSh_NNRkpO8kCNj3yueZeaGmWYieUfCjGECEdduBX_UL0uucFA5PZK3StL6nguNT9tvu0zeMOBnGxND1NEWAQMVuB7__E0k99XDGW6n15VqArA29z4jDK5k0sQuUeTe-DaACuLk9IIk0h3eazvUc3f81tA4ZWcn1q6tJI5uqVW8BLQCP-uMOP" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/90 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                    <span className="font-label-sm text-label-sm text-on-surface">AI Matching Engine Active</span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">98.4% Precision</span>
                </div>
              </div>
              <div className="flex flex-col gap-4 max-w-lg">
                <h1 className="font-display-lg text-display-lg text-on-surface">
                  The right people.
                  <br />
                  <span className="text-primary-container">The right opportunities.</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  AI-driven career intelligence and precision pipeline orchestration built for engineering leaders and high-growth teams.
                </p>
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between pt-8">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface">14,200+</span>
                  <span className="font-label-sm text-label-sm text-outline">Engineering Teams</span>
                </div>
                <div className="w-px h-8 bg-surface-container-high"></div>
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface">4.2x</span>
                  <span className="font-label-sm text-label-sm text-outline">Faster Placement</span>
                </div>
              </div>
              <span className="hidden sm:inline-block font-label-sm text-label-sm text-outline [writing-mode:vertical-rl] rotate-180">EST. 2025</span>
            </div>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-surface">
            <div className="w-full max-w-md bg-surface-container-low rounded-xl p-8 sm:p-10 shadow-xl flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-container">Workspace Access</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">Welcome back</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Enter your credentials to access your talent pipeline.</p>
              </div>
              <form className="flex flex-col gap-5" onSubmit={handleLogin}>
                <div className="flex flex-col gap-2">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="email">Username</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3.5 text-outline text-[18px] pointer-events-none">mail</span>
                    <input className="w-full bg-surface-container pl-10 pr-4 py-3 rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" placeholder="Enter your username" type="text" value={email} onChange={(e) => setEmail(e.target.value)} required={true} />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="password">Password</label>
                    <a className="font-label-md text-label-md text-primary-container hover:text-primary transition-colors" href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                  </div>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3.5 text-outline text-[18px] pointer-events-none">lock</span>
                    <input className="w-full bg-surface-container pl-10 pr-11 py-3 rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" placeholder="••••••••••••" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required={true} />
                    <button aria-label="Toggle password visibility" className="absolute right-3 text-outline hover:text-on-surface transition-colors flex items-center justify-center" type="button" onClick={() => setShowPw((v) => !v)}>
                      <span className="material-symbols-outlined text-[18px]">
                        {showPw ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                    <input className="peer sr-only" type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                    <div className="w-4 h-4 rounded bg-surface-container-high flex items-center justify-center peer-checked:bg-primary-container transition-colors">
                      <span className="material-symbols-outlined text-[12px] text-on-primary-container opacity-0 peer-checked:opacity-100 transition-opacity" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Remember me</span>
                  </label>
                </div>
                <button type="submit" disabled={loading} className={`mt-2 w-full bg-primary-container hover:bg-primary text-on-primary-container font-label-md text-label-md py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 ${loading ? "opacity-80" : ""}`}>
                  <span>Log in</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </form>
              {(loading || error) && (
              <div className="rounded-xl bg-surface-container-high p-3.5 flex items-center gap-3">
<span className={`material-symbols-outlined text-[18px] ${error ? "text-error" : "text-primary-container"}`}>{error ? 'error' : 'check_circle'}</span>
<span className={`font-body-sm text-body-sm ${error ? "text-error" : "text-on-surface"}`}>{error || 'Authenticating workspace session...'}</span>
              </div>
              )}
              <div className="pt-4 bg-surface-container-low flex items-center justify-center">
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Don't have an account?{" "}
                  <Link className="font-label-md text-label-md text-primary-container hover:text-primary transition-colors ml-1" to="/register">Register</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
