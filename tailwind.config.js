/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // User requested easy color modification.
                // Change these hex values to update the site's theme.
                primary: '#FFC107', // Amber/Yellow from the design
                secondary: '#1F2937', // Dark Gray/Black
                accent: '#F3F4F6', // Light Gray/White
                'text-dark': '#111827',
                'text-light': '#FFFFFF',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
