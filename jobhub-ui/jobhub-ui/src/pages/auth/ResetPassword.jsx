import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../../lib/api'

export default function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    if (!token) {
      setError('This reset link is missing its token. Request a new link and try again.')
      return
    }
    if (newPassword !== confirmNewPassword) {
      setError('The passwords do not match.')
      return
    }
    setLoading(true)
    try {
      const result = await api.send('resetPassword', {
        body: { email, token, newPassword, confirmNewPassword },
      })
      setMessage(typeof result === 'string' ? result : 'Your password has been changed. You can now log in.')
    } catch (err) {
      setError(err.message || 'Could not reset your password. Request a new link and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-xl bg-surface-container-low p-8 shadow-xl">
        <p className="font-label-sm uppercase tracking-widest text-primary">Account recovery</p>
        <h1 className="mt-2 font-headline-md text-headline-md text-on-surface">Choose a new password</h1>
        <p className="mt-2 text-body-sm text-on-surface-variant">Use the same email address where you received the reset link.</p>
        <form className="mt-6 flex flex-col gap-4" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-label-md text-on-surface-variant">
            Email
            <input autoComplete="email" className="rounded-lg bg-surface-container px-3.5 py-3 text-on-surface" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="flex flex-col gap-2 text-label-md text-on-surface-variant">
            New password
            <input autoComplete="new-password" className="rounded-lg bg-surface-container px-3.5 py-3 text-on-surface" type="password" minLength={8} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
          </label>
          <label className="flex flex-col gap-2 text-label-md text-on-surface-variant">
            Confirm new password
            <input autoComplete="new-password" className="rounded-lg bg-surface-container px-3.5 py-3 text-on-surface" type="password" minLength={8} required value={confirmNewPassword} onChange={(event) => setConfirmNewPassword(event.target.value)} />
          </label>
          {message && <p className="rounded-lg bg-surface-container-high p-3 text-body-sm text-on-surface" role="status">{message}</p>}
          {error && <p className="rounded-lg bg-error-container p-3 text-body-sm text-on-error-container" role="alert">{error}</p>}
          <button className="rounded-lg bg-primary-container px-4 py-3 font-label-md text-on-primary-container disabled:opacity-60" type="submit" disabled={loading}>{loading ? 'Updating…' : 'Change password'}</button>
        </form>
        <p className="mt-6 text-center text-body-sm text-on-surface-variant"><Link className="text-primary hover:underline" to="/login">Back to login</Link></p>
      </section>
    </div>
  )
}
