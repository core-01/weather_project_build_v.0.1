import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import SearchPage from './pages/SearchPage'
import NotFoundPage from './pages/NotFoundPage'
import Header from './components/layout/Header'
import MainLayout from './components/layout/MainLayout'

export default function App() {
	return (
		<div className="min-h-screen text-slate-100 app-container">
			<div className="max-w-6xl mx-auto px-4">
				<Header />
			</div>

			<MainLayout>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/dashboard" element={<DashboardPage />} />
					<Route path="/search" element={<SearchPage />} />
					<Route path="*" element={<NotFoundPage />} />
				</Routes>
			</MainLayout>
		</div>
	)
}