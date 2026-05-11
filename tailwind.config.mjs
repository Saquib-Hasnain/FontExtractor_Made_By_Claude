/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				'bg-primary': '#0D0D0D',
				'bg-secondary': '#1A1A1A',
				'bg-tertiary': '#252525',
				'accent': '#F5A623',
				'accent-light': '#FFD666',
				'accent-glow': '#FFAA00',
				'accent-secondary': '#E8D5B7',
				'text-primary': '#FAFAFA',
				'text-secondary': '#9CA3AF',
				'border-color': '#333333',
				'success': '#10B981',
			},
			fontFamily: {
				'display': ['Playfair Display', 'serif'],
				'body': ['DM Sans', 'sans-serif'],
				'mono': ['JetBrains Mono', 'monospace'],
			},
			animation: {
				'float': 'float 6s ease-in-out infinite',
				'shimmer': 'shimmer 3s linear infinite',
				'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
				'slide-up': 'slideUp 0.6s ease-out',
				'gradient-x': 'gradientX 4s ease infinite',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				shimmer: {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' },
				},
				pulseGlow: {
					'0%, 100%': { boxShadow: '0 0 20px rgba(245,166,35,0.3)' },
					'50%': { boxShadow: '0 0 40px rgba(245,166,35,0.6)' },
				},
				slideUp: {
					'0%': { transform: 'translateY(20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				gradientX: {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
				},
			},
		},
	},
	plugins: [],
}