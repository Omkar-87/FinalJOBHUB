import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../../lib/api'

export default function PostJob() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('edit')
  const [form, setForm] = useState({
    "title": "Staff Frontend Engineer",
    "company": "Linear",
    "location": "San Francisco, CA / Remote",
    "jobType": "Full-time",
    "workMode": "Remote / Hybrid / On-site",
    "experience": "5+ years",
    "salaryMin": "$180,000",
    "salaryMax": "$240,000",
    "description": "We are looking for a Staff Frontend Engineer to architect high-performance, real-time collaborative interfaces at Linear. You will lead core rendering optimizations, design system primitives, and local-first sync engines.\n\nKey Responsibilities:\n- Architect sub-16ms UI interactions and keyboard-first workflows.\n- Partner with Product and Design to craft editorial-grade developer tools.\n- Mentor senior engineers and establish frontend performance benchmarks."
})
  const [requiredSkills, setRequiredSkills] = useState(["TypeScript", "React", "Distributed Systems"])
  const [preferredSkills, setPreferredSkills] = useState(["WebGL", "Rust"])
  const [reqInput, setReqInput] = useState('')
  const [prefInput, setPrefInput] = useState('')
  const [status, setStatus] = useState('Active') // 'Active' | 'Draft'
  const [saving, setSaving] = useState(false)
  const descriptionRef = useRef(null)
  const statusOptions = [
    { value: 'Active', title: 'Active', desc: 'Immediately visible to candidates and eligible for AI matching.' },
    { value: 'Draft', title: 'Draft', desc: 'Save internally for team review before publishing.' },
  ]

  const [loadingJob, setLoadingJob] = useState(false)
  useEffect(() => {
    if (!editId) return
    let active = true
    setLoadingJob(true)
    api.get('jobDetails', { params: { id: editId } }).then((job) => {
      if (!active) return
      setForm({
        title: job.title || '',
        company: job.companyName || job.company?.name || '',
        location: job.location || '',
        jobType: String(job.jobType || 'FULL_TIME').replaceAll('_', ' '),
        workMode: job.workMode ? ({ ONSITE: 'On-site' }[job.workMode] || String(job.workMode).toLowerCase().replace(/^./, (letter) => letter.toUpperCase())) : '',
        experience: job.experienceRequired == null ? '' : `${job.experienceRequired} years`,
        salaryMin: job.salaryMin == null ? '' : String(job.salaryMin),
        salaryMax: job.salaryMax == null ? '' : String(job.salaryMax),
        description: job.description || '',
      })
      setRequiredSkills(job.requiredSkills || job.skills || [])
      setPreferredSkills(job.preferredSkills || [])
      setStatus(job.status === 'OPEN' ? 'Active' : 'Draft')
    }).catch((error) => alert(error.message || 'Could not load this job for editing')).finally(() => {
      if (active) setLoadingJob(false)
    })
    return () => { active = false }
  }, [editId])

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))
  const formatDescription = (format) => {
    const input = descriptionRef.current
    const start = input?.selectionStart ?? form.description.length
    const end = input?.selectionEnd ?? form.description.length
    const selected = form.description.slice(start, end) || 'text'
    let inserted = selected
    if (format === 'bold') inserted = `**${selected}**`
    if (format === 'italic') inserted = `*${selected}*`
    if (format === 'code') inserted = `\x60${selected}\x60`
    if (format === 'link') inserted = `[${selected}](https://)`
    if (format === 'list') inserted = selected.split('\\n').map((line) => `- ${line}`).join('\\n')
    const next = form.description.slice(0, start) + inserted + form.description.slice(end)
    set('description', next)
    requestAnimationFrame(() => {
      input?.focus()
      const cursor = start + inserted.length
      input?.setSelectionRange(cursor, cursor)
    })
  }

  // Enter in a skill box adds a chip
  const addSkill = (e, value, setValue, setList) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const v = value.trim()
    if (!v) return
    setList((l) => (l.includes(v) ? l : [...l, v]))
    setValue('')
  }

  // POST ENDPOINTS.postJob
  //   body: { title, company, location, jobType, workMode, experience, salaryMin, salaryMax, description,
  //           requiredSkills[], preferredSkills[], status: 'Active' | 'Draft' }
  //   -> the created job. On success we go to "My Jobs".
  const submit = async (e, nextStatus) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.send(editId ? 'updateJob' : 'postJob', { method: editId ? 'PUT' : 'POST', params: { id: editId }, body: { ...form, requiredSkills, preferredSkills, status: nextStatus } })
      navigate('/recruiter/jobs')
    } catch (err) {
      alert(err.message || 'Could not save the job')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="flex flex-col w-full pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">Recruiter Workspace</span>
              <span className="text-on-surface-variant font-label-sm text-label-sm">/</span>
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{editId ? 'Edit Listing' : 'New Listing'}</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">{editId ? 'Edit Job' : 'Post a Job'}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Create a new job listing to attract top engineering and product talent.</p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button className="px-space-md py-space-sm rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors" type="button" onClick={(e) => submit(e, 'Draft')} disabled={saving}>Save Draft</button>
            <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md text-label-md transition-colors shadow-sm" type="button" onClick={(e) => submit(e, status)} disabled={saving}>
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              <span>{saving ? 'Saving…' : editId ? 'Save Changes' : 'Publish Job'}</span>
            </button>
          </div>
        </div>
        {loadingJob && <p className="mb-space-md text-on-surface-variant">Loading job…</p>}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <form className="lg:col-span-8 flex flex-col gap-space-lg" onSubmit={(e) => submit(e, status)}>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="font-label-sm text-label-sm text-primary bg-surface-container px-space-sm py-space-xs rounded-lg">01</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Basic Information</h2>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Required</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="md:col-span-2 flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="job-title">Job Title</label>
                  <input className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" placeholder="e.g. Senior Systems Engineer" type="text" value={form.title} onChange={(e) => set("title", e.target.value)} />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="company-name">Company</label>
                  <input className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" type="text" value={form.company} onChange={(e) => set("company", e.target.value)} />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="job-location">Location</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3">location_on</span>
                    <input className="w-full bg-surface-container rounded-xl pl-10 pr-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" type="text" value={form.location} onChange={(e) => set("location", e.target.value)} />
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="job-type">Job Type</label>
                  <select className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors" value={form.jobType} onChange={(e) => set("jobType", e.target.value)}>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="work-mode">Work Mode</label>
                  <select className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors" value={form.workMode} onChange={(e) => set("workMode", e.target.value)}>
                    <option value="Remote / Hybrid / On-site">Remote / Hybrid / On-site</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="experience-required">Experience Required</label>
                  <input className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors" placeholder="e.g. 5+ years" type="text" value={form.experience} onChange={(e) => set("experience", e.target.value)} />
                </div>
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="font-label-sm text-label-sm text-primary bg-surface-container px-space-sm py-space-xs rounded-lg">02</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Compensation</h2>
                </div>
                <span className="font-label-sm text-label-sm text-primary bg-primary/10 px-space-sm py-space-xs rounded-full">Top 10% Market Band</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="min-salary">Minimum Salary (USD)</label>
                  <input className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors" type="text" value={form.salaryMin} onChange={(e) => set("salaryMin", e.target.value)} />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="max-salary">Maximum Salary (USD)</label>
                  <input className="w-full bg-surface-container rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors" type="text" value={form.salaryMax} onChange={(e) => set("salaryMax", e.target.value)} />
                </div>
              </div>
              <div className="bg-surface-container rounded-xl p-space-md flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">AI Compensation Benchmark</span>
                  <span className="font-label-sm text-label-sm text-on-surface">$180k — $240k + Equity</span>
                </div>
                <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden flex">
                  <div className="w-1/4 h-full bg-transparent"></div>
                  <div className="w-1/2 h-full bg-primary-container rounded-full"></div>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm text-outline">
                  <span>$120k</span>
                  <span>Median: $195k</span>
                  <span>$280k+</span>
                </div>
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="font-label-sm text-label-sm text-primary bg-surface-container px-space-sm py-space-xs rounded-lg">03</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Job Description</h2>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Markdown formatting tools</span>
              </div>
              <div className="bg-surface-container rounded-xl overflow-hidden flex flex-col">
                <div className="flex items-center justify-between px-space-md py-space-sm bg-surface-container-high">
                  <div className="flex items-center gap-space-xs">
                    <button className="toolbar-btn p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Bold" type="button" onClick={() => formatDescription('bold')}>
                      <span className="material-symbols-outlined text-[18px]">format_bold</span>
                    </button>
                    <button className="toolbar-btn p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Italic" type="button" onClick={() => formatDescription('italic')}>
                      <span className="material-symbols-outlined text-[18px]">format_italic</span>
                    </button>
                    <button className="toolbar-btn p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Bullet List" type="button" onClick={() => formatDescription('list')}>
                      <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
                    </button>
                    <button className="toolbar-btn p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Link" type="button" onClick={() => formatDescription('link')}>
                      <span className="material-symbols-outlined text-[18px]">link</span>
                    </button>
                    <button className="toolbar-btn p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Code" type="button" onClick={() => formatDescription('code')}>
                      <span className="material-symbols-outlined text-[18px]">code</span>
                    </button>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Markdown supported</span>
                </div>
                <textarea ref={descriptionRef} className="w-full bg-surface-container p-space-md font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none resize-y" rows="7" value={form.description} onChange={(e) => set("description", e.target.value)} defaultValue="We are looking for a Staff Frontend Engineer to architect high-performance, real-time collaborative interfaces at Linear. You will lead core rendering optimizations, design system primitives, and local-first sync engines.\n\nKey Responsibilities:\n- Architect sub-16ms UI interactions and keyboard-first workflows.\n- Partner with Product and Design to craft editorial-grade developer tools.\n- Mentor senior engineers and establish frontend performance benchmarks." />
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-sm text-label-sm text-primary bg-surface-container px-space-sm py-space-xs rounded-lg">04</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Skills & Requirements</h2>
              </div>
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="required-skill-input">Required Skills</label>
                <div className="bg-surface-container rounded-xl p-space-sm flex flex-wrap items-center gap-space-xs">
                  <div className="flex flex-wrap items-center gap-space-xs" id="required-skills-tags">
                    {requiredSkills.map((name) => ({ name })).map((item, i) => (
                        <span key={item.name} className="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                          {item.name}
                          <button className="remove-tag text-on-surface-variant hover:text-on-surface" type="button" onClick={() => setRequiredSkills((l) => l.filter((s) => s !== item.name))}>
                            <span className="material-symbols-outlined text-[14px]">close</span>
                          </button>
                        </span>
                    ))}
                  </div>
                  <input className="flex-1 min-w-[160px] bg-transparent px-space-sm py-1 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none" placeholder="Add skill & press Enter..." type="text" value={reqInput} onChange={(e) => setReqInput(e.target.value)} onKeyDown={(e) => addSkill(e, reqInput, setReqInput, setRequiredSkills)} />
                </div>
              </div>
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="preferred-skill-input">Preferred Skills</label>
                <div className="bg-surface-container rounded-xl p-space-sm flex flex-wrap items-center gap-space-xs">
                  <div className="flex flex-wrap items-center gap-space-xs" id="preferred-skills-tags">
                    {preferredSkills.map((name) => ({ name })).map((item, i) => (
                        <span key={item.name} className="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm">
                          {item.name}
                          <button className="remove-tag text-primary hover:text-on-surface" type="button" onClick={() => setPreferredSkills((l) => l.filter((s) => s !== item.name))}>
                            <span className="material-symbols-outlined text-[14px]">close</span>
                          </button>
                        </span>
                    ))}
                  </div>
                  <input className="flex-1 min-w-[160px] bg-transparent px-space-sm py-1 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none" placeholder="Add preferred skill & press Enter..." type="text" value={prefInput} onChange={(e) => setPrefInput(e.target.value)} onKeyDown={(e) => addSkill(e, prefInput, setPrefInput, setPreferredSkills)} />
                </div>
              </div>
            </section>
            <section className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-sm text-label-sm text-primary bg-surface-container px-space-sm py-space-xs rounded-lg">05</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Publishing Settings</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md" id="status-selector">
                {statusOptions.map((item, i) => (
                    <button key={item.value} type="button" onClick={() => setStatus(item.value)} className={status === item.value ? "status-option text-left p-space-md rounded-xl bg-surface-container-high flex items-start gap-space-sm transition-colors" : "status-option text-left p-space-md rounded-xl bg-surface-container hover:bg-surface-container-high flex items-start gap-space-sm transition-colors"}>
                      <span className={`material-symbols-outlined text-[20px] mt-0.5 ${status === item.value ? "text-primary" : "text-on-surface-variant"}`} style={{ fontVariationSettings: status === item.value ? "'FILL' 1" : "'FILL' 0" }}>{status === item.value ? "check_circle" : "radio_button_unchecked"}</span>
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-title-md text-title-md text-on-surface">{item.title}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">{item.desc}</span>
                      </div>
                    </button>
                ))}
              </div>
            </section>
          </form>
          <aside className="lg:col-span-4 flex flex-col gap-space-lg lg:sticky lg:top-24">
            <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
                  <span className="font-title-md text-title-md text-on-surface">AI Listing Intelligence</span>
                </div>
                <span className="font-label-sm text-label-sm text-primary bg-primary/10 px-space-sm py-space-xs rounded-full">94 / 100</span>
              </div>
              <div className="flex items-center gap-space-md bg-surface-container rounded-xl p-space-md">
                <svg className="w-14 h-14 shrink-0 -rotate-90" viewBox="0 0 36 36">
                  <path className="text-surface-container-high" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                  <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="94, 100" strokeLinecap="round" strokeWidth="3" />
                </svg>
                <div className="flex flex-col gap-space-xs min-w-0">
                  <span className="font-label-md text-label-md text-on-surface">High Candidate Match</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Est. 42 qualified engineers in your network match this profile.</p>
                </div>
              </div>
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between font-body-sm text-body-sm">
                  <span className="text-on-surface-variant">Salary Transparency</span>
                  <span className="text-primary font-label-md text-label-md">+28% apply rate</span>
                </div>
                <div className="flex items-center justify-between font-body-sm text-body-sm">
                  <span className="text-on-surface-variant">Skill Clarity</span>
                  <span className="text-on-surface font-label-md text-label-md">Optimal (5 tags)</span>
                </div>
                <div className="flex items-center justify-between font-body-sm text-body-sm">
                  <span className="text-on-surface-variant">Time to First Match</span>
                  <span className="text-on-surface font-label-md text-label-md">&lt; 4 hours</span>
                </div>
              </div>
            </div>
            <div className="hidden bg-surface-container-high rounded-xl p-space-md flex items-center gap-space-sm shadow-md" id="action-toast">
              <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
              <span className="font-body-sm text-body-sm text-on-surface" id="action-toast-text">Listing saved.</span>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
