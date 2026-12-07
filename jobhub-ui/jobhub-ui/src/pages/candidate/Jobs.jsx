import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'

export default function Jobs({ savedOnly = false, recommendedOnly = false }) {
  const [search, setSearch] = useState('')
  const preferences = (() => {
    try { return JSON.parse(localStorage.getItem('jobhub.jobPreferences') || '{}') } catch { return {} }
  })()
  const query = savedOnly || recommendedOnly ? undefined : {
    keyword: search.trim() || undefined,
    location: preferences.location || undefined,
    jobType: preferences.jobType || undefined,
    workMode: preferences.workMode || undefined,
    page: 1,
    pageSize: 20,
  }
  const endpoint = savedOnly ? 'savedJobs' : recommendedOnly ? 'aiRecommendations' : 'recommendedJobs'
  const { data: jobs, loading, error, refetch } = useApi(endpoint, [], { query })
  const [busyId, setBusyId] = useState(null)
  const [notice, setNotice] = useState('')
  const filtered = useMemo(() => {
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return jobs.filter((job) => {
      if (terms.length === 0) return true
      const searchableText = [job.title, job.company, job.location, job.description]
        .map((value) => String(value || '').toLowerCase())
      return terms.some((term) => searchableText.some((value) => value.includes(term)))
    })
  }, [jobs, search])

  const toggleSave = async (job) => {
    setBusyId(job.id)
    setNotice('')
    try {
      await api.send('toggleSaveJob', {
        method: savedOnly ? 'DELETE' : 'POST',
        params: { id: job.id },
        body: { jobId: job.id },
      })
      setNotice(savedOnly ? 'Job removed from saved jobs.' : 'Job saved.')
      await refetch()
    } catch (err) {
      setNotice(err.message || 'Could not update saved jobs.')
    } finally {
      setBusyId(null)
    }
  }

  const apply = async (job) => {
    setBusyId(job.id)
    setNotice('')
    try {
      await api.send('applyJob', { body: { jobId: job.id } })
      setNotice(`Application sent for ${job.title}.`)
    } catch (err) {
      setNotice(err.message || 'Could not apply for this job.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="w-full px-margin py-space-xl">
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-wrap items-end justify-between gap-space-md">
          <div>
            <p className="font-label-sm uppercase tracking-widest text-primary">Candidate Workspace</p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">{savedOnly ? 'Saved Jobs' : recommendedOnly ? 'Recommended for You' : 'Browse Jobs'}</h1>
            <p className="text-body-md text-on-surface-variant">{savedOnly ? 'Jobs you bookmarked.' : recommendedOnly ? 'AI-ranked open jobs based on your skills and professional profile.' : 'Find open roles and apply using your candidate account.'}</p>
          </div>
          <Link className="rounded-xl bg-surface-container-high px-space-md py-space-sm text-on-surface" to="/candidate/dashboard">Back to dashboard</Link>
        </div>
        <input className="w-full max-w-xl rounded-xl bg-surface-container px-space-md py-space-sm text-on-surface" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, company, or location" aria-label="Search jobs" />
        {notice && <p className="rounded-lg bg-surface-container-high p-space-md text-on-surface" role="status">{notice}</p>}
        {error && <p className="rounded-lg bg-error-container p-space-md text-on-error-container" role="alert">Could not load jobs: {error.message}</p>}
        {loading && <p className="text-on-surface-variant">Loading jobs…</p>}
        {!loading && filtered.length === 0 && <p className="rounded-xl bg-surface-container-low p-space-lg text-on-surface-variant">{error ? 'Check that the backend is running and sign in again.' : 'No jobs match this search yet.'}</p>}
        <div className="grid gap-space-md">
          {filtered.map((job) => (
            <article key={job.id} className="rounded-xl bg-surface-container-low p-space-lg flex flex-col md:flex-row md:items-center md:justify-between gap-space-md">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface">{job.title}</h2>
                <p className="text-body-sm text-on-surface-variant">{job.company} · {job.location}</p>
                <p className="mt-space-xs text-body-sm text-on-surface-variant">{job.type} · {job.salary}</p>
                {job.recommendationReason && <p className="mt-space-sm text-body-sm text-primary">{job.matchScore}% match · {job.recommendationReason}</p>}
                {job.description && <p className="mt-space-sm line-clamp-3 whitespace-pre-wrap text-body-sm text-on-surface-variant">{job.description}</p>}
              </div>
              <div className="flex shrink-0 gap-space-sm">
                <button className="rounded-lg bg-surface-container-high px-space-md py-space-sm text-on-surface" type="button" disabled={busyId === job.id} onClick={() => toggleSave(job)}>{savedOnly ? 'Unsave' : 'Save'}</button>
                {!savedOnly && <button className="rounded-lg bg-primary-container px-space-md py-space-sm text-on-primary-container" type="button" disabled={busyId === job.id} onClick={() => apply(job)}>Apply</button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
