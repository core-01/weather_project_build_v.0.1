module.exports = {
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx,js,jsx,html}'
	],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#0ea5a4',
					50: '#f1fdfa',
					100: '#dcf9f8',
					200: '#b8f2ef',
					300: '#8be9e2',
					400: '#47dcd3',
					500: '#0ea5a4',
					600: '#0b8f8e',
					700: '#0a6f6e',
					800: '#084f4e',
					900: '#053636',
				},
				accent: '#7c3aed',
				glass: 'rgba(255,255,255,0.12)'
			},
			boxShadow: {
				'glass-xl': '0 10px 30px rgba(2,6,23,0.35), inset 0 1px 0 rgba(255,255,255,0.03)'
			},
			keyframes: {
				'float': {
					'0%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-6px)' },
					'100%': { transform: 'translateY(0px)' }
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(8px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'shine': {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' }
				}
			},
			animation: {
				'float-slow': 'float 6s ease-in-out infinite',
				'fade-in-up-fast': 'fade-in-up 400ms ease-out both',
				'shine-slow': 'shine 2.5s linear infinite'
			}
		},
	},
	plugins: [],
}