import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { candidateProfile as mockProfile } from '../../data/mock'

const fieldClass = 'w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-space-md py-space-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary'

function normalizeProfile(value = {}) {
  const list = (items) => Array.isArray(items) ? items : items ? [items] : []
  return {
    ...value,
    headline: value.headline || '',
    location: value.location || '',
    phoneNumber: value.phoneNumber || '',
    about: value.about || '',
    skills: list(value.skills).map((skill) => typeof skill === 'string' ? skill : skill?.name).filter(Boolean),
    education: list(value.education),
    workExperience: list(value.workExperience || value.experience),
    projects: list(value.projects),
    certifications: list(value.certifications),
  }
}

export default function CandidateProfile() {
  const { data: loadedProfile, setData: setLoadedProfile, error: loadError } = useApi('candidateProfile', mockProfile)
  const [profile, setProfile] = useState(() => normalizeProfile(mockProfile))
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setProfile(normalizeProfile(loadedProfile))
  }, [loadedProfile])

  const updateField = (field, value) => setProfile((current) => ({ ...current, [field]: value }))
  const updateRow = (section, index, field, value) => setProfile((current) => ({
    ...current,
    [section]: current[section].map((row, rowIndex) => rowIndex === index ? { ...row, [field]: value } : row),
  }))
  const addRow = (section) => setProfile((current) => ({
    ...current,
    [section]: [...current[section], {}],
  }))
  const removeRow = (section, index) => setProfile((current) => ({
    ...current,
    [section]: current[section].filter((_, rowIndex) => rowIndex !== index),
  }))

  const saveProfile = async () => {
    setSaving(true)
    setMessage('')
    try {
      const saved = await api.send('updateCandidateProfile', { method: 'PUT', body: profile })
      const normalized = normalizeProfile(saved)
      setProfile(normalized)
      setLoadedProfile(normalized)
      setEditing(false)
      setMessage('Profile saved.')
    } catch (error) {
      setMessage(error.message || 'Could not save your profile. Check that the backend is running and you are signed in as a candidate.')
    } finally {
      setSaving(false)
    }
  }

  const cancelEdit = () => {
    setProfile(normalizeProfile(loadedProfile))
    setEditing(false)
    setMessage('')
  }

  const addSkill = () => {
    const skill = newSkill.trim()
    if (!skill || profile.skills.some((item) => item.toLowerCase() === skill.toLowerCase())) return
    updateField('skills', [...profile.skills, skill])
    setNewSkill('')
  }

  const renderSection = (title, section, fields) => (
    <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
      <div className="flex items-center justify-between gap-space-md">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">{title}</h2>
        {editing && (
          <button className="px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-primary-container font-label-md text-label-md" type="button" onClick={() => addRow(section)}>
            Add
          </button>
        )}
      </div>
      {profile[section].length === 0 && !editing && <p className="text-on-surface-variant">Nothing added yet.</p>}
      <div className="flex flex-col gap-space-md">
        {profile[section].map((row, index) => (
          <div key={row.id ?? index} className="rounded-xl bg-surface-container-low p-space-md flex flex-col gap-space-sm">
            {editing ? (
              <>
                {fields.map(({ key, label, multiline }) => (
                  <label key={key} className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">
                    {label}
                    {multiline ? (
                      <textarea className={fieldClass} rows={3} value={row[key] || ''} onChange={(event) => updateRow(section, index, key, event.target.value)} />
                    ) : (
                      <input className={fieldClass} value={row[key] || ''} onChange={(event) => updateRow(section, index, key, event.target.value)} />
                    )}
                  </label>
                ))}
                <button className="self-start text-error font-label-md" type="button" onClick={() => removeRow(section, index)}>Remove</button>
              </>
            ) : (
              fields.filter(({ key }) => row[key]).map(({ key, label }) => (
                <p key={key} className="text-body-sm text-on-surface">
                  <span className="text-on-surface-variant">{label}: </span>{row[key]}
                </p>
              ))
            )}
          </div>
        ))}
      </div>
    </section>
  )

  return (
    <div className="w-full px-margin py-space-xl">
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-space-md">
          <div>
            <p className="font-label-sm uppercase tracking-widest text-primary">Candidate Profile</p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">My Profile</h1>
          </div>
          <div className="flex gap-space-sm">
            {editing ? (
              <>
                <button className="px-space-lg py-space-md rounded-xl bg-surface-container-high text-on-surface font-label-md" type="button" onClick={cancelEdit} disabled={saving}>Cancel</button>
                <button className="px-space-lg py-space-md rounded-xl bg-primary-container text-on-primary-container font-label-md" type="button" onClick={saveProfile} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
              </>
            ) : (
              <button className="px-space-lg py-space-md rounded-xl bg-primary-container text-on-primary-container font-label-md" type="button" onClick={() => { setMessage(''); setEditing(true) }}>Edit Profile</button>
            )}
          </div>
        </div>

        {loadError && <p className="rounded-lg bg-error-container p-space-md text-on-error-container" role="alert">Could not load your profile from the backend: {loadError.message}</p>}
        {message && <p className="rounded-lg bg-surface-container-high p-space-md text-on-surface" role="status">{message}</p>}

        <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Name
              <input className={fieldClass} value={profile.name || ''} readOnly />
            </label>
            <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Email
              <input className={fieldClass} value={profile.email || ''} readOnly />
            </label>
            <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Headline
              <input className={fieldClass} value={profile.headline} readOnly={!editing} onChange={(event) => updateField('headline', event.target.value)} />
            </label>
            <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Location
              <input className={fieldClass} value={profile.location} readOnly={!editing} onChange={(event) => updateField('location', event.target.value)} />
            </label>
            <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">Phone number
              <input className={fieldClass} value={profile.phoneNumber} readOnly={!editing} onChange={(event) => updateField('phoneNumber', event.target.value)} />
            </label>
          </div>
          <label className="flex flex-col gap-space-xs text-label-md text-on-surface-variant">About
            <textarea className={fieldClass} rows={5} value={profile.about} readOnly={!editing} onChange={(event) => updateField('about', event.target.value)} />
          </label>
        </section>

        {renderSection('Education', 'education', [
          { key: 'school', label: 'School / institution' },
          { key: 'degree', label: 'Degree' },
          { key: 'fieldOfStudy', label: 'Field of study' },
          { key: 'period', label: 'Period' },
        ])}
        {renderSection('Work Experience', 'workExperience', [
          { key: 'role', label: 'Role' },
          { key: 'company', label: 'Company' },
          { key: 'period', label: 'Period' },
          { key: 'summary', label: 'Description', multiline: true },
        ])}
        {renderSection('Projects', 'projects', [
          { key: 'name', label: 'Project name' },
          { key: 'link', label: 'Link' },
          { key: 'description', label: 'Description', multiline: true },
        ])}
        {renderSection('Certifications', 'certifications', [
          { key: 'name', label: 'Certification' },
          { key: 'issuer', label: 'Issuer' },
          { key: 'date', label: 'Date' },
        ])}

        <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Skills</h2>
            {editing && (
              <div className="flex gap-space-sm">
                <input className={fieldClass} aria-label="New skill" placeholder="Add a skill" value={newSkill} onChange={(event) => setNewSkill(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addSkill() } }} />
                <button className="px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface font-label-md" type="button" onClick={addSkill}>Add</button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-space-sm">
            {profile.skills.map((skill) => (
              <span key={skill} className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-md py-space-xs text-on-surface">
                {skill}
                {editing && <button className="text-error" type="button" aria-label={`Remove ${skill}`} onClick={() => updateField('skills', profile.skills.filter((item) => item !== skill))}>×</button>}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
