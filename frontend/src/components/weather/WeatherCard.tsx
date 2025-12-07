import React from 'react'

function Metric({label, value}:{label:string; value:React.ReactNode}){
	return (
		<div className="flex flex-col items-center text-xs">
			<div className="text-white/70">{label}</div>
			<div className="font-medium">{value}</div>
		</div>
	)
}

export default function WeatherCard({day}:{day:any}){
	const date = day?.date || day?.dt || ''
	const d = day?.day || day
	const maxt = d?.maxtemp_c ?? d?.max_temp ?? d?.temp?.max
	const mint = d?.mintemp_c ?? d?.min_temp ?? d?.temp?.min
	const condition = d?.condition?.text || d?.condition || ''
	const icon = d?.condition?.icon || d?.icon || ''
	const humidity = d?.avghumidity ?? d?.humidity ?? d?.max_humidity ?? '-'
	const wind = d?.maxwind_kph ?? d?.maxwind_kph ?? d?.wind_kph ?? d?.wind?.speed ?? '-'
	const precip = d?.daily_chance_of_rain ?? d?.daily_chance_of_precip ?? d?.totalprecip_mm ?? '-'
	const uv = d?.uv ?? '-'

	return (
		<article className="glass p-4 rounded-lg shadow transition hover:scale-[1.02] hover:shadow-lg fade-in-up">
			<div className="flex items-center justify-between">
				<div>
					<div className="text-sm text-white/70">{date}</div>
					<div className="mt-1 text-lg font-semibold">{maxt}° / <span className="text-white/60">{mint}°</span></div>
				</div>

				<div className="flex items-center gap-3">
					{icon ? <img src={(icon+'').replace('http:','')} alt={condition} className="w-12 h-12" /> : <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full" />}
					<div className="text-sm text-white/70">{condition}</div>
				</div>
			</div>

			<div className="mt-4 grid grid-cols-3 gap-3">
				<Metric label="Humidity" value={`${humidity}%`} />
				<Metric label="Wind" value={`${wind} kph`} />
				<Metric label="Precip" value={`${precip}`} />
			</div>

			<div className="mt-4 flex items-center justify-between text-sm text-white/70">
				<div>UV <span className="ml-2 text-white/90 font-medium">{uv}</span></div>
				{day?.astro && (
					<div className="text-right">
						<div>Sunrise <span className="ml-1 text-white/90">{day.astro.sunrise}</span></div>
						<div>Sunset <span className="ml-1 text-white/90">{day.astro.sunset}</span></div>
					</div>
				)}
			</div>
		</article>
	)
}