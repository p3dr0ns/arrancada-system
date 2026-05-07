import { useState, useCallback } from 'react'

export function useAsync(asyncFunction, immediate = true) {
  const [status, setStatus] = useState(immediate ? 'pending' : 'idle')
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const execute = useCallback(
    async (...args) => {
      setStatus('pending')
      setData(null)
      setError(null)
      try {
        const result = await asyncFunction(...args)
        setData(result)
        setStatus('success')
        return result
      } catch (err) {
        setError(err)
        setStatus('error')
        throw err
      }
    },
    [asyncFunction]
  )

  if (immediate) {
    const [, setCounter] = useState(0)
    const [mounted, setMounted] = useState(false)

    if (!mounted) {
      setMounted(true)
      execute()
    }
  }

  return { execute, status, data, error }
}
