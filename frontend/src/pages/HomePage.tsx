import React, { useState } from 'react'
import SearchBar from '../components/search/SearchBar'
import CurrentWeather from '../components/weather/CurrentWeather'
import DailyForecast from '../components/weather/DailyForecast'
import { useWeather } from '../hooks/useWeather'

export default function HomePage() {
	const { loading, error, current, forecast, fetchByLocation } = useWeather()
	const [lastQuery, setLastQuery] = useState<string | null>(null)

	async function onSearch(q: string) {
		setLastQuery(q)
		try {
			await fetchByLocation(q, 3)
		} catch (err) {
			// error handled by hook
		}
	}

	return (
		<div>
			<div className="mb-6">
				<SearchBar onSearch={onSearch} />
			</div>

			{loading && <div className="text-slate-500">Loading...</div>}
			{error && <div className="text-red-500">{error}</div>}

			{current && <CurrentWeather data={current} />}

			{forecast && <DailyForecast data={forecast} />}

			{!current && !forecast && (
				<div className="mt-8 text-slate-500">Search a city to view current weather and forecast.</div>
			)}
		</div>
	)
}