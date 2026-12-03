import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from './api'

/**
 * useApi('myJobs', mockJobs)
 *
 * Loads ENDPOINTS[key] (GET). While the endpoint is empty — or if the request fails —
 * the mock `fallback` is kept, so the screen always renders.
 *
 * Returns { data, setData, loading, error, refetch }.
 * `setData` lets a page update its local copy after a mutation (optimistic UI).
 */
export function useApi(key, fallback, { params, query } = {}) {
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const alive = useRef(true)
  const sig = JSON.stringify([params, query])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(key, { params, query })
      if (alive.current && !(res && res.__mock)) setData(res)
    } catch (e) {
      if (alive.current) setError(e)
    } finally {
      if (alive.current) setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, sig])

  useEffect(() => {
    alive.current = true
    load()
    return () => { alive.current = false }
  }, [load])

  return { data, setData, loading, error, refetch: load }
}
