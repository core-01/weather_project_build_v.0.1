type UIState = {
	theme: 'light' | 'dark'
}

type Listener = (s: UIState) => void

const state: UIState = {
	theme: (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light',
}

const listeners = new Set<Listener>()

export const uiStore = {
	getState(): UIState {
		return { ...state }
	},
	subscribe(fn: Listener) {
		listeners.add(fn)
		return () => listeners.delete(fn)
	},
	setTheme(t: 'light' | 'dark') {
		state.theme = t
		try {
			if (typeof document !== 'undefined') {
				document.documentElement.classList.toggle('dark', t === 'dark')
			}
		} catch (e) {}
		listeners.forEach((l) => l({ ...state }))
	},
	toggleTheme() {
		this.setTheme(state.theme === 'dark' ? 'light' : 'dark')
	}
}

export default uiStore