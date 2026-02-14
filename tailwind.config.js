/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Navy & Beige Palette (User Requested)
                primary: '#2F4156',   // Navy (Brand/Heading)
                secondary: '#567C8D', // Teal (Accent/Button)
                accent: '#CBD9E6',    // Sky Blue (Subtle BG)
                background: '#F5EFEB',// Beige (Main BG)
                surface: '#FFFFFF',   // White (Cards)
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
        },
    },
    plugins: [],
}
