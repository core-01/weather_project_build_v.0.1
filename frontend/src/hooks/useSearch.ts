import { useState, useRef, useEffect } from 'react'
import { weatherApi } from '../services/weatherApi'

export const useSearch = () => {
	const [query, setQuery] = useState('')
	const [loading, setLoading] = useState(false)
	const [results, setResults] = useState<any[]>([])
	const [error, setError] = useState<string | null>(null)

	const timer = useRef<number | null>(null)

	useEffect(() => {
		if (!query) {
			setResults([])
			setLoading(false)
			return
		}

		setLoading(true)
		setError(null)
		if (timer.current) window.clearTimeout(timer.current)
		timer.current = window.setTimeout(async () => {
			try {
				const res = await weatherApi.search(query)
				// backend search may return array of locations
				setResults(Array.isArray(res) ? res : [])
			} catch (err: any) {
				setError(err?.message || 'Search failed')
			} finally {
				setLoading(false)
			}
		}, 300)

		return () => {
			if (timer.current) window.clearTimeout(timer.current)
		}
	}, [query])

	return { query, setQuery, loading, results, error }
}