/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Poppins', 'Plus Jakarta Sans', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
            },
            colors: {
                brand: {
                    50: '#FFF9F5',
                    100: '#FFEFE5',
                    200: '#FED7C3',
                    300: '#FDB693',
                    400: '#FB8958',
                    500: '#FF5A1F', // Signature warm burnt tangerine
                    600: '#EA4B13',
                    700: '#C43809',
                    800: '#9E2D07',
                    900: '#7E2405',
                },
                warm: {
                    50: '#FAF7F2',
                    100: '#F5EFE6',
                    200: '#EAE2D5',
                    300: '#DDD3C3',
                    700: '#232530',
                    800: '#17181F',
                    900: '#0F1015',
                },
                dark: {
                    950: '#090A0D',
                    900: '#0F1015',
                    850: '#15161E',
                    800: '#1C1E28',
                    750: '#232634',
                    700: '#2D3042',
                    600: '#3D4158',
                },
                primary: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    200: '#c7d2fe',
                    300: '#a5b4fc',
                    400: '#818cf8',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    800: '#3730a3',
                    900: '#312e81',
                    950: '#1e1b4b',
                },
                secondary: {
                    50: '#f0fdfa',
                    100: '#ccfbf1',
                    200: '#99f6e4',
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    700: '#0f766e',
                    800: '#115e59',
                    900: '#134e4a',
                    950: '#042f2e',
                },
                violet: {
                    400: '#a78bfa',
                    500: '#8b5cf6',
                    600: '#7c3aed',
                    700: '#6d28d9',
                },
                emerald: {
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                },
                cyan: {
                    400: '#22d3ee',
                    500: '#06b6d4',
                    600: '#0891b2',
                }
            },
            boxShadow: {
                'glow-sm': '0 0 15px -3px rgba(99, 102, 241, 0.25)',
                'glow': '0 0 30px -5px rgba(99, 102, 241, 0.35)',
                'glow-lg': '0 0 60px -10px rgba(99, 102, 241, 0.45)',
                'glow-emerald': '0 0 30px -5px rgba(16, 185, 129, 0.35)',
                'glow-cyan': '0 0 30px -5px rgba(6, 182, 212, 0.35)',
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
                    '50%': { opacity: '1', transform: 'scale(1.05)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            },
            animation: {
                marquee: 'marquee 35s linear infinite',
                'slide-in-right': 'slideInRight 0.3s ease-out forwards',
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
                'shimmer': 'shimmer 2.5s infinite linear',
            }
        },
    },
    plugins: [],
}
