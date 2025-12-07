import React from 'react'

export default function MainLayout({ children }: { children: React.ReactNode }){
	return (
		<div className="app-container">
			<div className="max-w-6xl mx-auto w-full px-4 py-6">
				<main className="glass p-6 rounded-2xl shadow-glass-xl">
					{children}
				</main>
			</div>
		</div>
	)
}