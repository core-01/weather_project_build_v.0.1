import React from 'react'

export default function Header(){
	return (
		<header className="w-full py-4 px-6 flex items-center justify-between glass-strong">
			<div className="flex items-center gap-3">
				<div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow float-subtle">
					<svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M6.995 12c0 2.761 2.246 5 5.005 5 2.76 0 4.999-2.239 4.999-5 0-2.761-2.239-5-4.999-5-1.03 0-1.98.296-2.789.803" stroke="rgba(255,255,255,0.95)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
						<circle cx="12" cy="7" r="2.2" fill="rgba(255,255,255,0.9)" />
					</svg>
				</div>
				<div>
					<div className="text-lg font-semibold">Weatherly</div>
					<div className="text-xs text-white/70">Live forecasts & beautiful visuals</div>
				</div>
			</div>

			<div className="text-sm text-white/70">Powered by weatherapi.com</div>
		</header>
	)
}