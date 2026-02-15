/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-green': '#059669', // Emerald 600
                'brand-dark': '#064e3b', // Emerald 900
                'brand-light': '#ecfdf5', // Emerald 50
                'brand-accent': '#10b981', // Emerald 500
            },
            fontFamily: {
                'poppins': ['Poppins', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
