/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: ["Inter", "system-ui", "sans-serif"],
			},
			colors: {
				bg: {
					DEFAULT: "#050816",
					elevated: "#090f1f",
					soft: "#0b1224",
				},
				brand: {
					primary: "#12f0ff",
					secondary: "#5b9dff",
					accent: "#48c5ff",
					purple: "#7f5dff",
				},
				text: {
					DEFAULT: "#f9fbff",
					soft: "#b5bdd9",
				},
			},
			boxShadow: {
				soft: "0 18px 45px rgba(0,0,0,0.45)",
				glass: "0 18px 60px rgba(0,0,0,0.6)",
			},
			borderRadius: {
				xl2: "1.5rem",
			},
			backgroundImage: {
				"hero-gradient":
					"radial-gradient(circle at 0% 0%, #12f0ff33 0, transparent 55%), radial-gradient(circle at 100% 0%, #7f5dff55 0, transparent 55%), radial-gradient(circle at 50% 100%, #48c5ff33 0, transparent 60%)",
				"glass-gradient":
					"linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
			},
			keyframes: {
				"float-soft": {
					"0%,100%": { transform: "translateY(0px)" },
					"50%": { transform: "translateY(-8px)" },
				},
				"pulse-glow": {
					"0%,100%": { boxShadow: "0 0 0px rgba(72, 197, 255, 0.0)" },
					"50%": { boxShadow: "0 0 40px rgba(72, 197, 255,0.55)" },
				},
				marquee: {
					"0%": { transform: "translateX(0)" },
					"100%": { transform: "translateX(-50%)" },
				},
				"hero-text": {
					"0%": {
						opacity: 0,
						transform: "translateY(40px) scale(0.98)",
					},
					"100%": { opacity: 1, transform: "translateY(0) scale(1)" },
				},
			},
			animation: {
				"float-soft": "float-soft 6s ease-in-out infinite",
				"pulse-glow": "pulse-glow 4s ease-in-out infinite",
				marquee: "marquee 35s linear infinite",
				"hero-text": "hero-text 0.9s ease-out forwards",
			},
		},
	},
	plugins: [],
};
