import { useState, useEffect } from 'react'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true'

interface UseApiOptions {
  useMock?: boolean
}

export function useApi<T>(
  endpoint: string,
  options: UseApiOptions = {}
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Use mock data if enabled
        if (USE_MOCK_DATA || options.useMock) {
          const mockData = await fetch('/mock-data.json').then((r) => r.json())
          setData(mockData)
          setLoading(false)
          return
        }

        // Fetch from real API
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`)
        }

        const result = await response.json()
        setData(result.data || result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        // Fallback to mock data on error
        try {
          const mockData = await fetch('/mock-data.json').then((r) => r.json())
          setData(mockData)
          setError(null)
        } catch {
          // If both fail, keep the error
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [endpoint, options])

  return { data, loading, error }
}
