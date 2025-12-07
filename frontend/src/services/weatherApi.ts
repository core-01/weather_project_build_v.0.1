type ApiResponse<T> = {
	status: string
	api?: string
	data: T
	[k: string]: any
}

const base = '' // relative to current origin; backend mounted under /weather

async function request<T>(path: string) {
	const res = await fetch(`${base}${path}`)
	if (!res.ok) {
		const txt = await res.text()
		throw new Error(`API error ${res.status}: ${txt}`)
	}

	const contentType = res.headers.get('content-type') || ''
	if (!contentType.includes('application/json')) {
		const txt = await res.text()
		// This often means the request hit the frontend dev server and returned HTML (index.html)
		throw new Error(`Expected JSON response but received: ${txt.slice(0, 300)}`)
	}

	const json = (await res.json()) as ApiResponse<T>
	return json.data
}

export const weatherApi = {
	fetchCurrent: (location: string) => request<any>(`/weather/current?location=${encodeURIComponent(location)}`),
	fetchForecast: (q: string, days = 3) => request<any>(`/weather/forecast?q=${encodeURIComponent(q)}&days=${days}`),
	search: (q: string) => request<any>(`/weather/search?q=${encodeURIComponent(q)}`),
	generic: (apiName: string, params = '') => request<any>(`/weather/api/${encodeURIComponent(apiName)}${params ? '?' + params : ''}`),
}