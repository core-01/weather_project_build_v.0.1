import React from 'react'
import WeatherCard from './WeatherCard'

export default function DailyForecast({ data }: { data: any }) {
	// backend forecast shape mirrors common weather APIs: data.forecast.forecastday
	const days = data?.forecast?.forecastday || data?.forecastday || []

	if (!days || days.length === 0) return null

	return (
		<section className="mt-6">
			<h4 className="text-lg font-semibold mb-3">Forecast</h4>
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
				{days.map((d: any) => (
					<WeatherCard key={d.date || d.dt} day={d} />
				))}
			</div>
		</section>
	)
}