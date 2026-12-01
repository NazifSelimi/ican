import { useCallback, useEffect, useState } from 'react'
import { useAuth } from './auth'

/*
 * Loads data from the API for an admin page.
 *   const { data, loading, error, reload } = useLoad<Program[]>('/admin/programs')
 * Call reload() after you change something to fetch the fresh list.
 */
export function useLoad<T>(path: string) {
  const { request } = useAuth()
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false // ignore the answer if the page was left before it arrived
    request<T>(path)
      .then((result) => {
        if (!cancelled) {
          setData(result)
          setError(null)
        }
      })
      .catch((err: Error) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
    // `request` changes on every render; the path and version are what matter here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])

  return { data, loading, error, reload }
}
