import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/tailwind.css'
import './index.css'
import './styles/globals.css'

const rootEl = document.getElementById('root') || document.createElement('div')
rootEl.id = 'root'

createRoot(rootEl).render(
	<React.StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</React.StrictMode>
)