import { useCallback, useEffect, useMemo, useState, type SetStateAction } from 'react'
import { getErrorMessage } from '../utils/format'

interface FetchResult<T> {
  request: unknown
  data: T
  error: string
}

// `fetcher` must be memoized (useCallback); a new fetcher identity triggers a new request.
export const useFetch = <T>(fetcher: () => Promise<T>, initialData: T) => {
  const [version, setVersion] = useState(0)
  const request = useMemo(() => ({ fetcher, version }), [fetcher, version])
  const [initial] = useState(initialData)
  const [result, setResult] = useState<FetchResult<T>>({ request: null, data: initialData, error: '' })

  useEffect(() => {
    let isIgnored = false
    request.fetcher().then(
      (data) => !isIgnored && setResult({ request, data, error: '' }),
      (error) => !isIgnored && setResult({ request, data: initial, error: getErrorMessage(error) }),
    )
    return () => {
      isIgnored = true
    }
  }, [request, initial])

  const setData = useCallback(
    (data: SetStateAction<T>) =>
      setResult((prev) => ({ ...prev, data: data instanceof Function ? data(prev.data) : data })),
    [],
  )
  const reload = useCallback(() => setVersion((value) => value + 1), [])

  return { data: result.data, error: result.error, isLoading: result.request !== request, setData, reload }
}
