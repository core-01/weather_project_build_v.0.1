import React from 'react'

export default function CurrentWeather({ data }: { data: any }) {
	const loc = data?.location || data?.data?.location || null
	const cur = data?.current || data?.data?.current || data

	const name = loc?.name || ''
	const region = loc?.region || ''
	const temp = cur?.temp_c ?? cur?.temp
	const condition = cur?.condition?.text || cur?.weather?.[0]?.description || ''
	const icon = cur?.condition?.icon || ''

	return (
		<section className="glass-strong p-5 rounded-xl mb-6 flex items-center gap-6 fade-in-up">
			<div className="w-28 h-28 rounded-lg flex items-center justify-center bg-white/6">
				{icon ? (
					<img src={icon.replace('http:', '')} alt={condition} className="w-20 h-20" />
				) : (
					<div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full" />
				)}
			</div>

			<div className="flex-1">
				<div className="flex items-baseline gap-3">
					<h3 className="text-2xl font-semibold">{name}</h3>
					<span className="text-sm text-white/70">{region}</span>
				</div>
				<div className="mt-1 flex items-end gap-4">
					<div className="text-5xl font-extrabold tracking-tight">{temp}°C</div>
					<div className="text-sm text-white/70">{condition}</div>
				</div>
			</div>

			<div className="text-right">
				<div className="text-sm text-white/60">Feels like</div>
				<div className="text-lg font-medium">{cur?.feelslike_c ?? cur?.feels_like ?? '-'}°</div>
			</div>

			{/* compact metrics row */}
			<div className="w-full mt-4 border-t border-white/6 pt-4 flex gap-4 justify-between">
				<div className="text-center">
					<div className="text-xs text-white/70">Humidity</div>
					<div className="font-medium">{cur?.humidity ?? cur?.avghumidity ?? '-'}%</div>
				</div>
				<div className="text-center">
					<div className="text-xs text-white/70">Wind</div>
					<div className="font-medium">{cur?.wind_kph ?? cur?.wind?.speed ?? '-'} kph</div>
				</div>
				<div className="text-center">
					<div className="text-xs text-white/70">Pressure</div>
					<div className="font-medium">{cur?.pressure_mb ?? cur?.pressure ?? '-'} mb</div>
				</div>
				<div className="text-center">
					<div className="text-xs text-white/70">UV</div>
					<div className="font-medium">{cur?.uv ?? '-'} </div>
				</div>
			</div>
		</section>
	)
}