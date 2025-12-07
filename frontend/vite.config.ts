import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy /weather requests to the backend (assumes backend at localhost:8000)
export default defineConfig({
	plugins: [react()],
	server: {
		port: 5173,
		proxy: {
			'/weather': {
				target: 'http://localhost:8000',
				changeOrigin: true,
				secure: false,
			},
		},
	},
})
