import { useRef, useState } from 'react'
import { api, getToken } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { currentResume } from '../../data/mock'

export default function Resume() {
  // GET ENDPOINTS.resume -> { fileName, meta }   e.g. meta: 'Uploaded Oct 24, 2025 • 1.2 MB'
  const { data: file, setData: setFile } = useApi('resume', currentResume)
  const fileInput = useRef(null)
  const [zoom, setZoom] = useState(100)
  const [resumeError, setResumeError] = useState('')

  // Upload / Replace: sends multipart/form-data (field "file") to ENDPOINTS.uploadResume
  const onPick = async (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const form = new FormData()
    form.append('file', f)
    setFile({ fileName: f.name, meta: `Uploaded Just Now • ${(f.size / (1024 * 1024)).toFixed(1)} MB` })
    try {
      const res = await api.send('uploadResume', { method: 'POST', body: form, isForm: true })
      if (res && !res.__mock && res.fileName) setFile({ fileName: res.fileName, meta: res.meta || `Uploaded Just Now • ${res.sizeMb ?? ''} MB` })
    } catch (err) { console.error(err) }
    e.target.value = ''
  }

  const downloadResume = async () => {
    setResumeError('')
    try {
      const token = getToken()
      const response = await fetch('/api/files/resume', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      if (!response.ok) throw new Error(response.status === 404 ? 'Upload a resume before downloading it.' : `Download failed (${response.status}).`)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = file.fileName || 'resume.pdf'
      anchor.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      setResumeError(error.message || 'Could not download your resume.')
    }
  }

  // Remove: DELETE ENDPOINTS.deleteResume
  const removeResume = async () => {
    setFile({ fileName: 'No active resume', meta: 'Upload a PDF or DOCX to enable AI matching' })
    try { await api.send('deleteResume', { method: 'DELETE' }) } catch (err) { console.error(err) }
  }

  return (
    <>
      <div className="w-full px-margin py-space-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">01 / Document & Parsing</span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">Resume</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Manage your primary resume used for applications and AI matching.</p>
            </div>
            <div className="flex items-center gap-space-sm">
              <input accept=".pdf" className="hidden" type="file" ref={fileInput} onChange={onPick} />
              <button className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md shadow-sm" type="button" onClick={() => fileInput.current?.click()}>
                <span className="material-symbols-outlined text-[18px]">upload_file</span>
                <span>Upload Resume</span>
              </button>
            </div>
          </div>
          {resumeError && <p role="alert" className="mt-space-md rounded-lg bg-error-container p-space-md text-on-error-container">{resumeError}</p>}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mt-space-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-space-lg">
              <div className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
                <div className="flex items-start justify-between gap-space-sm">
                  <div className="w-11 h-11 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">description</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/15 text-primary-container font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                    Primary Resume
                  </span>
                </div>
                <div className="flex flex-col gap-space-xs min-w-0">
                  <h2 className="font-title-md text-title-md text-on-surface truncate">
                    {file.fileName}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {file.meta}
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-md flex items-center justify-between gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">AI Parse Confidence</span>
                    <span className="font-headline-sm text-headline-sm text-on-surface">98%</span>
                  </div>
                  <svg className="w-12 h-12 text-primary-container shrink-0" viewBox="0 0 36 36">
                    <path className="text-surface-container-high" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="98, 100" strokeLinecap="round" strokeWidth="3" />
                  </svg>
                </div>
                <div className="flex flex-wrap gap-space-sm">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">ATS Ready</span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">12 Skills Indexed</span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">4 Roles</span>
                </div>
                <div className="flex flex-col gap-space-sm pt-space-xs">
                  <button className="w-full flex items-center justify-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-bright transition-colors font-label-md text-label-md" type="button" onClick={() => fileInput.current?.click()}>
                    <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
                    <span>Replace Resume</span>
                  </button>
                  <button className="w-full flex items-center justify-center gap-space-sm px-space-md py-space-sm rounded-xl bg-transparent text-error hover:bg-error-container/20 transition-colors font-label-md text-label-md" type="button" onClick={removeResume}>
                    <span className="material-symbols-outlined text-[18px]">delete_outline</span>
                    <span>Remove Resume</span>
                  </button>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm text-primary-container">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <span className="font-label-md text-label-md uppercase tracking-wider">AI Match Readiness</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Your resume strongly aligns with{" "}
                  <span className="text-on-surface font-medium">Staff & Senior Full-Stack</span>
                  {" "}roles. Quantified impact metrics in your Vercel experience boost match scores by +14%.
                </p>
                <div className="flex items-center justify-between pt-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">30-Day Match Trend</span>
                  <svg className="w-24 h-6 text-primary-container" fill="none" viewBox="0 0 96 24">
                    <path d="M2 20L18 15L34 17L50 10L66 12L82 5L94 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 bg-surface-container rounded-xl p-space-lg shadow-md flex flex-col gap-space-lg">
              <div className="flex flex-wrap items-center justify-between gap-space-md">
                <div className="flex items-center gap-space-sm">
                  <span className="font-label-md text-label-md text-on-surface">Document Preview</span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">Page 1 of 1</span>
                </div>
                <div className="flex items-center gap-space-sm">
                  <div className="flex items-center gap-space-xs bg-surface-container-low rounded-lg p-1">
                    <button aria-label="Zoom out" className="w-7 h-7 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button" onClick={() => setZoom((z) => Math.max(80, z - 10))}>
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="font-label-sm text-label-sm text-on-surface px-2">
                      {zoom}%
                    </span>
                    <button aria-label="Zoom in" className="w-7 h-7 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button" onClick={() => setZoom((z) => Math.min(120, z + 10))}>
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                  <button className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright transition-colors font-label-sm text-label-sm" type="button" onClick={downloadResume} disabled={!file.fileName || file.fileName === 'No active resume'}>
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    <span>Download</span>
                  </button>
                </div>
              </div>
              <div className="overflow-hidden rounded-lg bg-surface-container-lowest p-space-xl shadow-sm">
                <div className="flex flex-col gap-space-lg transition-transform duration-200 origin-top" style={{ transform: `scale(${zoom / 100})` }}>
                  <div className="flex flex-col gap-space-xs pb-space-md bg-surface-container-lowest">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-sm">
                      <h3 className="font-headline-md text-headline-md text-on-surface">Alex Rivera</h3>
                      <span className="font-label-md text-label-md text-primary-container">San Francisco, CA • Open to Remote</span>
                    </div>
                    <p className="font-title-md text-title-md text-on-surface-variant">Senior Full-Stack & AI Systems Engineer</p>
                    <div className="flex flex-wrap items-center gap-space-md pt-space-xs font-body-sm text-body-sm text-on-surface-variant">
                      <span>alex.rivera@jobhub.ai</span>
                      <span>•</span>
                      <span>github.com/arivera</span>
                      <span>•</span>
                      <span>linkedin.com/in/alexrivera</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container">Summary</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Senior Software Engineer with 7+ years of experience architecting high-throughput distributed systems, developer tooling, and AI-assisted web applications. Proven track record of reducing p99 latency by 40% and leading cross-functional platform teams at scale.
                    </p>
                  </div>
                  <div className="flex flex-col gap-space-md">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container">Experience</span>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-title-md text-title-md text-on-surface">Staff Software Engineer — Vercel</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">2022 – Present</span>
                      </div>
                      <ul className="flex flex-col gap-1.5 font-body-sm text-body-sm text-on-surface-variant list-disc pl-4">
                        <li>
                          Architected edge caching and streaming SSR pipelines serving 12M+ daily requests with 99.99% availability.
                        </li>
                        <li>
                          Reduced cold-start build times by 40% through Rust-based incremental bundling and distributed task scheduling.
                        </li>
                        <li>
                          Led a team of 6 engineers delivering AI-powered deployment diagnostics and automated rollback workflows.
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col gap-space-xs pt-space-xs">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-title-md text-title-md text-on-surface">Senior Software Engineer — Linear</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">2019 – 2022</span>
                      </div>
                      <ul className="flex flex-col gap-1.5 font-body-sm text-body-sm text-on-surface-variant list-disc pl-4">
                        <li>
                          Built local-first sync engine primitives in TypeScript, enabling sub-50ms optimistic UI updates across 100k+ workspaces.
                        </li>
                        <li>
                          Designed keyboard-first command palette architecture and real-time collaborative issue triage views.
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-sm">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container">Technical Skills</span>
                    <div className="flex flex-wrap gap-space-sm">
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">TypeScript</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">React / Next.js</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">Node.js</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">Rust</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">PostgreSQL</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">Kubernetes</span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">LLM Orchestration</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container">Education</span>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <span className="font-body-md text-body-md text-on-surface">B.S. in Computer Science — UC Berkeley</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">2015 – 2019</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
