import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)
    try {
      const result = await api.send('forgotPassword', { body: { email } })
      setMessage(typeof result === 'string' ? result : 'If an account exists for that email, reset instructions have been sent.')
    } catch (err) {
      setError(err.message || 'Could not request a password reset.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-xl bg-surface-container-low p-8 shadow-xl">
        <p className="font-label-sm uppercase tracking-widest text-primary">Account recovery</p>
        <h1 className="mt-2 font-headline-md text-headline-md text-on-surface">Reset your password</h1>
        <p className="mt-2 text-body-sm text-on-surface-variant">Enter the email address on your account and we’ll send a secure reset link.</p>
        <form className="mt-6 flex flex-col gap-4" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-label-md text-on-surface-variant">
            Email
            <input autoComplete="email" className="rounded-lg bg-surface-container px-3.5 py-3 text-on-surface" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          {message && <p className="rounded-lg bg-surface-container-high p-3 text-body-sm text-on-surface" role="status">{message}</p>}
          {error && <p className="rounded-lg bg-error-container p-3 text-body-sm text-on-error-container" role="alert">{error}</p>}
          <button className="rounded-lg bg-primary-container px-4 py-3 font-label-md text-on-primary-container disabled:opacity-60" type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</button>
        </form>
        <p className="mt-6 text-center text-body-sm text-on-surface-variant"><Link className="text-primary hover:underline" to="/login">Back to login</Link></p>
      </section>
    </div>
  )
}
