import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'

const emptyCompany = { name: '', website: '', industry: '', size: '', location: '', description: '' }

export default function RecruiterCompanyProfile() {
  const navigate = useNavigate()
  const { data: loaded, loading: profileLoading, error: profileError, refetch } = useApi('companyProfile', emptyCompany)
  const [form, setForm] = useState(emptyCompany)
  useEffect(() => { setForm(loaded) }, [loaded])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [logoPreview, setLogoPreview] = useState('')
  const [logoMessage, setLogoMessage] = useState('')
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  // live preview helpers
  const raw = form.website.trim() || 'https://example.com'
  const websiteHref = raw.startsWith('http') ? raw : 'https://' + raw
  const websiteText = raw.replace(/^https?:\/\//, '').replace(/\/$/, '')

  // PUT ENDPOINTS.updateCompanyProfile  body: the same shape as above
  const save = async () => {
    setSaving(true)
    setSaveError('')
    try {
      await api.send('updateCompanyProfile', { method: 'PUT', body: form })
      await refetch()
      setSaved(true)
      setTimeout(() => setSaved(false), 3500)
    } catch (e) {
      setSaveError(e.message || 'Could not save company profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="flex flex-col w-full pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pt-space-lg pb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">01 / Employer Brand</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">•</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Public Workspace</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Company Profile</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Manage your public employer brand and company details.</p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors" id="previewBtn" type="button" onClick={() => document.getElementById('company-live-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              <span>Preview Public Profile</span>
            </button>
            <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md text-label-md transition-colors shadow-sm" type="button" onClick={save} disabled={saving}>
              <span className="material-symbols-outlined text-[18px]">check</span>
              <span>Save Changes</span>
            </button>
          </div>
        </div>
        {profileLoading && <p className="mb-space-md text-on-surface-variant" role="status">Loading your company profile…</p>}
        {profileError && <p className="mb-space-md rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">Could not load your company profile: {profileError.message}</p>}
        {saveError && <p className="mb-space-md rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">Could not save your company profile: {saveError}</p>}
        {saved && (
        <div className="mb-space-md px-space-md py-space-sm rounded-xl bg-surface-container-high text-on-surface flex items-center justify-between shadow-md">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
            <span className="font-body-sm text-body-sm">Company profile changes saved and synced to your public career page.</span>
          </div>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Just now</span>
        </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-8 flex flex-col gap-space-lg">
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-lg shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Brand Identity</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Logo & Core Details</h2>
                </div>
                <span className="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">Required</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-space-lg p-space-md rounded-xl bg-surface-container">
                <div className="relative w-20 h-20 rounded-xl bg-surface-container-lowest flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                  <img className="w-full h-full object-cover" data-alt="Minimalist geometric dark-mode tech company logo mark, crisp monochrome white and subtle violet linear vector emblem on a deep obsidian matte background, editorial SaaS aesthetic, studio lighting" src={logoPreview || "https://lh3.googleusercontent.com/aida-public/AB6AXuD1VpJIJx1wl2TaKhy3mT-rCO8yjBrHo1cltb-WIVBZrLfF373SN-1upKvADKaxaxdcx-vfyX6isrf6lwiVbTKm4E3kiHWNlK_MP8PpaRCsrp1VGyh2Lg2NCgYWZiQFQToMIeZZHpOSuHMFkkdad1uvPkmwALl5xM74KvlffL1VU25PzH22f3j-VfCxtXE_Jb8YCxsC7QhXoJHzuKptus_KvN0QKdsvw8Fa2hoqkAEb"} />
                </div>
                <div className="flex flex-col gap-space-sm flex-1 min-w-0">
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-title-md text-title-md text-on-surface">Company Logo</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Recommended 512×512px PNG or SVG. Displayed on job cards and your public profile.</span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <label className="cursor-pointer inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-md text-label-md transition-colors">
                      <span className="material-symbols-outlined text-[16px]">upload</span>
                      <span>Upload New</span>
                      <input accept="image/*" className="hidden" type="file" onChange={(event) => {
                        const file = event.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = () => { setLogoPreview(String(reader.result || '')); setLogoMessage('Logo preview only: the current backend does not save company logos.') }
                        reader.readAsDataURL(file)
                      }} />
                    </label>
                    <button className="px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors" type="button" onClick={() => { setLogoPreview(''); setLogoMessage('Logo preview cleared. Logo changes are not saved by the current backend.') }}>Remove</button>
                  </div>
                </div>
                {logoMessage && <p className="text-label-sm text-on-surface-variant" role="status">{logoMessage}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="companyName">Company Name</label>
                  <input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors" type="text" value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="companyWebsite">Website</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3">language</span>
                    <input className="w-full pl-10 pr-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors" type="url" value={form.website} onChange={(e) => set("website", e.target.value)} />
                  </div>
                </div>
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-lg shadow-sm">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Classification</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Organization & Location</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="companyIndustry">Industry</label>
                  <input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors" type="text" value={form.industry} onChange={(e) => set("industry", e.target.value)} />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="companySize">Company Size</label>
                  <select className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors" value={form.size} onChange={(e) => set("size", e.target.value)}>
                    <option value="1-10 employees">1-10 employees</option>
                    <option value="11-50 employees">11-50 employees</option>
                    <option value="51-200 employees">51-200 employees</option>
                    <option value="201-500 employees">201-500 employees</option>
                    <option value="500+ employees">500+ employees</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="companyLocation">Headquarters & Work Model</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3">location_on</span>
                  <input className="w-full pl-10 pr-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors" type="text" value={form.location} onChange={(e) => set("location", e.target.value)} />
                </div>
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md shadow-sm">
              <div className="flex items-center justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Employer Narrative</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Company Description</h2>
                </div>
                <span className="text-label-sm text-on-surface-variant">AI refinement is not available for company profiles yet.</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <textarea className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors resize-none" rows="5" value={form.description} onChange={(e) => set("description", e.target.value)} maxLength={500} defaultValue="Linear is a purpose-built tool for planning and building products. We streamline issues, projects, and roadmaps for high-velocity software teams, crafting software with uncompromising speed, precision, and design craft." />
                <div className="flex items-center justify-between pt-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Visible at the top of your public career page</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {form.description.length} / 500
                  </span>
                </div>
              </div>
            </section>
          </div>
          <div id="company-live-preview" className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Live Candidate View</span>
              <span className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span>Real-time Preview</span>
              </span>
            </div>
            <div className="bg-surface-container rounded-xl overflow-hidden shadow-xl flex flex-col">
              <div className="relative h-28 w-full bg-surface-container-highest overflow-hidden">
                <img className="w-full h-full object-cover" data-alt="Abstract dark architectural minimal workspace banner, subtle matte charcoal geometric planes with soft diffused violet ambient light, ultra-clean modern technology aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhytGF0nwtC7jz6ih2Rn0snxXw75vUHB0nvz9_QJ6nLuqAfgID-7bV_BMQest09Kg5UEs0PitDSewylqZXwJlkeVetzwwVRwrBSiUCqRB5UkqP0FkxGbGt8x2gy2YL-LPcDJsJV9XZvUHo_OrmWCsY2p1_4_IMtzZYzOjNlDBNNkAwFFUIVQsT_HF-fev8V8x_OpgzGfxY80nL7ZBLAdfXU1dpdHBuy3dakeeYkasv" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/30 to-transparent"></div>
              </div>
              <div className="px-space-lg pb-space-lg flex flex-col gap-space-md">
                <div className="flex items-end justify-between -mt-8 relative z-10">
                  <div className="w-16 h-16 rounded-xl bg-surface-container-lowest overflow-hidden shadow-md shrink-0">
                    <img className="w-full h-full object-cover" data-alt="Minimalist geometric dark-mode tech company logo mark, crisp monochrome white and subtle violet linear vector emblem on a deep obsidian matte background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSEZGh1Evm_lDwjlMcvuCRDWbrUG5XNCvRGacvxB3VYtpxBQdt8_fyNCBJxo3YG7g-QUmQVUIDgKXbDPxbKDjpsRtY8E3m29uyD5tngFnA4oPlfKPgmUyNSzEi7vWWWYuoH9-hKV95u8SXXooo55v5e8GXZllTraI9TMkbN5n7fvhSIoYh-jUIGAHreILv-agtXCRxvRpuuFvarzXbKhjboqLULoNmNUFA_QvLxG2D" />
                  </div>
                  <span className="px-space-sm py-space-xs rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">12 Active Jobs</span>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">
                      {form.name.trim() || 'Company Name'}
                    </h3>
                    <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {form.industry.trim() || 'Industry'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[14px]">group</span>
                    <span>
                      {form.size}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                    <span>
                      {form.location.trim() || 'Location'}
                    </span>
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-4">
                  {form.description.trim() || 'Add a company description to introduce your team to candidates.'}
                </p>
                <div className="pt-space-sm flex items-center justify-between gap-space-sm">
                  <a className="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary hover:underline truncate" rel="noopener noreferrer" target="_blank" href={websiteHref}>
                    <span className="material-symbols-outlined text-[16px]">link</span>
                    <span>
                      {websiteText}
                    </span>
                  </a>
                  <button type="button" onClick={() => navigate('/recruiter/jobs')} className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md shrink-0 hover:bg-primary-container">
                    <span>View Open Roles</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
