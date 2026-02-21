/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            gridTemplateColumns: {
                'auto': 'repeat(auto-fit, minmax(200px, 1fr))'
            },
            fontFamily: {
                Outfit: ["Outfit", "sans-serif"],
                Ovo: ["Ovo", "serif"]
            },
            animation: {
                spin_slow: 'spin 6s linear infinite'
            },
            colors: {
                lightHover: '#f0f9ff',
                darkHover: '#1e293b',
                darkTheme: '#020617',
                primary: '#0d9488',
                secondary: '#0ea5e9',
                accent: '#2dd4bf'
            },
            boxShadow: {
                'black': '4px 4px 0 #000',
                'white': '4px 4px 0 #fff',
                'primary': '4px 4px 0 #0d9488',
                'secondary': '4px 4px 0 #0ea5e9'
            }
        },
    },
    darkMode: 'selector',
    plugins: [],
}