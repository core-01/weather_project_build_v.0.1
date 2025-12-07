type WeatherState = {
	current: any | null
	forecast: any | null
	lastQuery: string | null
}

type Listener = (s: WeatherState) => void

const state: WeatherState = {
	current: null,
	forecast: null,
	lastQuery: null,
}

const listeners = new Set<Listener>()

export const weatherStore = {
	getState(): WeatherState {
		return { ...state }
	},
	subscribe(fn: Listener) {
		listeners.add(fn)
		return () => listeners.delete(fn)
	},
	setWeather(current: any, forecast: any, query?: string) {
		state.current = current
		state.forecast = forecast
		if (query) state.lastQuery = query
		listeners.forEach((l) => l({ ...state }))
	},
	clear() {
		state.current = null
		state.forecast = null
		state.lastQuery = null
		listeners.forEach((l) => l({ ...state }))
	},
}

export default weatherStore