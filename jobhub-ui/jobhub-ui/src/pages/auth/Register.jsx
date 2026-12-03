import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { homeFor } from '../../components/RequireAuth'
import { registerRoles as roles } from '../../data/mock'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('candidate') // 'candidate' | 'recruiter'
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [show, setShow] = useState({ password: false, confirm: false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // POST ENDPOINTS.register  body: { fullName, email, password, role }
  //   -> { token, user }  (logs straight in)   or any 2xx  (then we send the user to /login)
  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    try {
      const user = await register({ fullName: form.fullName, email: form.email, password: form.password, role })
      navigate(user ? homeFor(user) : '/login', { replace: true })
    } catch (err) {
      setError(err.message || 'Could not create the account')
      setLoading(false)
    }
  }

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
          <section className="lg:col-span-6 bg-surface-container-lowest relative overflow-hidden flex flex-col justify-between p-8 lg:p-16">
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center shadow-sm">
                  <svg aria-hidden="true" className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">JOBHUB</span>
                <span className="px-2 py-0.5 rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm">AI</span>
              </div>
              <span className="font-label-sm text-label-sm text-outline uppercase">01 / Platform</span>
            </div>
            <div className="relative z-10 my-12 lg:my-16">
              <div className="relative rounded-xl overflow-hidden bg-surface-container shadow-xl">
                <img className="w-full h-64 lg:h-80 object-cover opacity-80" data-alt="Minimalist dark architectural workspace with soft violet ambient lighting, sleek glass partitions, and subtle geometric shadows, editorial corporate photography in deep charcoal and obsidian tones with restrained lavender-violet highlights, calm authoritative mood, high contrast, 35mm lens." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaynVIqzk792h_LhxGCM2KSedSEj5UQHCEW3gCHRMNNYZP13VSJ96Xr8-mTC-o7HTwnewdn80e2NyxCDLdnp4AXSx1ya6U1CeE4XUAP3Dph1HaJnhYrPL-hBoyu1qf10eIZ194ifQls4kESTJZw_h-iYY-70UoutzkxMJMoSBSUWXn_rmQUD6RWONOW1XUvY7hE9KSx9IjRpdZC8fBga52MMw4j7lU6e3RvKsVrCld" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-surface-container-low/90 backdrop-blur-md rounded-lg p-3.5 shadow-md">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    <div className="min-w-0">
                      <p className="font-label-md text-label-md text-on-surface truncate">Neural Talent Matching</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">Precision-ranked engineering & leadership roles</p>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary shrink-0">94% Precision</span>
                </div>
              </div>
            </div>
            <div className="relative z-10 flex flex-col gap-6">
              <h1 className="font-headline-lg text-headline-lg text-on-surface max-w-md">
                Build your career or your team in{" "}
                <span className="text-primary">one place.</span>
              </h1>
              <div className="flex items-center gap-8 pt-2">
                <div>
                  <p className="font-title-md text-title-md text-on-surface">12,400+</p>
                  <p className="font-body-sm text-body-sm text-outline">Engineering Teams</p>
                </div>
                <div className="w-px h-8 bg-surface-container-high"></div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">3.2x</p>
                  <p className="font-body-sm text-body-sm text-outline">Faster Shortlisting</p>
                </div>
              </div>
            </div>
          </section>
          <section className="lg:col-span-6 bg-surface flex items-center justify-center p-6 sm:p-10 lg:p-16">
            <div className="w-full max-w-md bg-surface-container-low rounded-xl p-8 shadow-xl">
              <div className="mb-6">
                <p className="font-label-sm text-label-sm text-primary uppercase mb-1">Get Started</p>
                <h2 className="font-headline-md text-headline-md text-on-surface">Create your account</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Choose your role to personalize your workspace.</p>
              </div>
              <form className="flex flex-col gap-5" noValidate onSubmit={handleRegister}>
                <div aria-label="Account role" className="grid grid-cols-2 gap-3" role="radiogroup">
                  {roles.map((item, i) => (
                      <button key={item.value} type="button" onClick={() => setRole(item.value)} className={role === item.value ? "role-card flex flex-col items-start gap-2 p-3.5 rounded-lg bg-primary-container/15 text-on-surface shadow-md text-left transition-all" : "role-card flex flex-col items-start gap-2 p-3.5 rounded-lg bg-surface-container text-on-surface-variant text-left transition-all hover:bg-surface-container-high"}>
                        <div className="flex items-center justify-between w-full">
                          <span className={`material-symbols-outlined text-[20px] ${role === item.value ? "text-primary" : "text-outline"}`}>{item.icon}</span>
                          <span className={`material-symbols-outlined text-[18px] ${role === item.value ? "text-primary" : "text-outline/40"}`} style={{ fontVariationSettings: role === item.value ? "'FILL' 1" : "'FILL' 0" }}>{role === item.value ? "check_circle" : "radio_button_unchecked"}</span>
                        </div>
                        <div>
                          <p className="font-title-md text-title-md text-on-surface">{item.title}</p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">{item.blurb}</p>
                        </div>
                      </button>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="full-name">Username (use this to log in)</label>
                  <input className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md rounded-lg px-3.5 py-2.5 focus:outline-none focus:bg-surface-container transition-colors" name="fullName" placeholder="alex_rivera" type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required={true} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="email">Email</label>
                  <input className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md rounded-lg px-3.5 py-2.5 focus:outline-none focus:bg-surface-container transition-colors" name="email" placeholder="alex@company.com" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required={true} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="password">Password</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md rounded-lg px-3.5 py-2.5 pr-10 focus:outline-none focus:bg-surface-container transition-colors" name="password" placeholder="Create a password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={true} type={show.password ? 'text' : 'password'} />
                    <button aria-label="Toggle password visibility" className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" data-toggle-password="password" type="button" onClick={() => setShow({ ...show, password: !show.password })}>
                      <span className="material-symbols-outlined text-[18px]">
                        {show.password ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="confirm-password">Confirm password</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md rounded-lg px-3.5 py-2.5 pr-10 focus:outline-none focus:bg-surface-container transition-colors" name="confirmPassword" placeholder="Repeat your password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required={true} type={show.confirm ? 'text' : 'password'} />
                    <button aria-label="Toggle confirm password visibility" className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" data-toggle-password="confirm-password" type="button" onClick={() => setShow({ ...show, confirm: !show.confirm })}>
                      <span className="material-symbols-outlined text-[18px]">
                        {show.confirm ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
                {error && (
                <p className="font-body-sm text-body-sm text-error">
                  {error}
                </p>
                )}
                <button type="submit" disabled={loading} className={`w-full bg-primary-container text-on-primary-container hover:bg-primary transition-colors rounded-lg py-3 font-title-md text-title-md shadow-md mt-1 ${loading ? "opacity-80" : ""}`}>
                  {loading ? 'Creating account…' : 'Create Account'}
                </button>
              </form>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-center mt-6">
                Already have an account?{" "}
                <Link className="text-primary font-label-md text-label-md hover:underline" to="/login">Log in</Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
