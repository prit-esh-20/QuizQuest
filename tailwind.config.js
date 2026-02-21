/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    safelist: [
        { pattern: /(bg|text|border|hover:border|group-hover:bg|hover:bg|shadow|hover:shadow|drop-shadow)-(neon-blue|neon-purple|neon-pink)/ },
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f0f1a',
                neon: {
                    blue: '#00f3ff',
                    purple: '#b026ff',
                    pink: '#ff007f',
                }
            },
            boxShadow: {
                'neon-blue': '0 0 10px #00f3ff, 0 0 15px #00f3ff',
                'neon-purple': '0 0 10px #b026ff, 0 0 15px #b026ff',
                'neon-pink': '0 0 10px #ff007f, 0 0 15px #ff007f',
            },
            dropShadow: {
                'neon-blue': '0 0 5px #00f3ff',
                'neon-purple': '0 0 5px #b026ff',
                'neon-pink': '0 0 5px #ff007f',
            },
            backgroundImage: {
                'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            }
        },
    },
    plugins: [],
}
