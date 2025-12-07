import { useState, useCallback } from 'react'
import { weatherApi } from '../services/weatherApi'

export const useWeather = () => {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [current, setCurrent] = useState<any | null>(null)
	const [forecast, setForecast] = useState<any | null>(null)

	const fetchByLocation = useCallback(async (loc: string, days = 3) => {
		setLoading(true)
		setError(null)
		try {
			const cur = await weatherApi.fetchCurrent(loc)
			const fc = await weatherApi.fetchForecast(loc, days)
			setCurrent(cur)
			setForecast(fc)
			return { current: cur, forecast: fc }
		} catch (err: any) {
			setError(err?.message || 'Unknown error')
			throw err
		} finally {
			setLoading(false)
		}
	}, [])

	return { loading, error, current, forecast, fetchByLocation }
}