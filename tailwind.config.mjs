/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			keyframes: {
				'fade-left': {
					'0%': { opacity: '0', transform: 'translateX(20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				wave: {
					'0%, 100%': { transform: 'translateY(0) translateX(0)' },
					'25%': { transform: 'translateY(-5px) translateX(2px)' },
					'50%': { transform: 'translateY(-10px) translateX(0)' },
					'75%': { transform: 'translateY(-5px) translateX(-2px)' },
				},
				wiggle: {
					'0%, 100%': { transform: 'rotate(-3deg)' },
					'50%': { transform: 'rotate(3deg)' },
				},
				'fade-down': {
					'0%': { opacity: '0', transform: 'translateY(-10px)' },
					'50%': { opacity: '1', transform: 'translateY(0)' },
					'100%': { opacity: '0', transform: 'translateY(10px)' },
				},
				fadeInLeft: {
					'0%': {
						opacity: '0',
						transform: 'translateX(-100%)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					},
				}
			},
			 animation: {
				'fade-left': 'fade-left 2s ease-out forwards',
				wiggle: 'wiggle .5s ease-in-out infinite',
				fadeInLeft: 'fadeInLeft 1s ease-out forwards',
				'fade-down': 'fade-down 5s ease-out infinite',
				wave: 'wave 4s ease-in-out infinite',
			}
		},
		plugins: [
			function ({ addUtilities }) {
				addUtilities({
				  '.text-outline-black': {
					textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'
				  },
				  '.text-outline-white': {
					textShadow: '-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff'
				  }
				})
			  }
		],

	}
}

