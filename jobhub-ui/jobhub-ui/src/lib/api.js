import { BASE_URL, ENDPOINTS } from './endpoints'

const TOKEN_KEY = 'jobhub.token'
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY))

/** Replace ':id' style placeholders:  fill('/api/jobs/:id', { id: 4 }) -> '/api/jobs/4' */
const fill = (url, params = {}) =>
  url.replace(/:([A-Za-z_]+)/g, (_, k) => encodeURIComponent(params[k] ?? ''))

async function request(method, url, { body, query, isForm } = {}) {
  const qs = query ? '?' + new URLSearchParams(query).toString() : ''
  const headers = {}
  const token = getToken()
  if (token && token !== 'demo-token') headers.Authorization = `Bearer ${token}`
  if (body && !isForm) headers['Content-Type'] = 'application/json'

  const res = await fetch(BASE_URL + url + qs, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  })
  if (res.status === 401) {
    // token expired / invalid -> back to login
    setToken(null)
    localStorage.removeItem('jobhub.user')
    window.location.href = '/login'
    throw new Error('Unauthorized')
  }
  if (!res.ok) {
    let msg = `Request failed (${res.status})`
    try { const j = await res.json(); msg = j.message || j.error || msg } catch { /* not json */ }
    throw new Error(msg)
  }
  if (res.status === 204) return null
  const ct = res.headers.get('content-type') || ''
  return ct.includes('json') ? res.json() : res.text()
}

export const api = {
  /**
   * api.get('myJobs')
   * api.send('deleteJob', { method: 'DELETE', params: { id: 7 } })
   * api.send('postJob',   { method: 'POST', body: {...} })
   *
   * If the endpoint is still '' in endpoints.js it resolves { __mock: true } and the page
   * falls back to local state — so every button works before the backend exists.
   */
  async get(key, { params, query } = {}) {
    const url = ENDPOINTS[key]
    if (!url) return { __mock: true }
    return request('GET', fill(url, params), { query })
  },
  async send(key, { method = 'POST', body, params, query, isForm } = {}) {
    const url = ENDPOINTS[key]
    if (!url) {
      console.info(`[api] "${key}" endpoint is empty in src/lib/endpoints.js — running in mock mode`, body ?? '')
      return { __mock: true }
    }
    return request(method, fill(url, params), { body, query, isForm })
  },
}
