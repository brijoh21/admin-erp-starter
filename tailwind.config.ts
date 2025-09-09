import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-red-hat)', 'system-ui', 'sans-serif'],
        'red-hat': ['var(--font-red-hat)', 'system-ui', 'sans-serif'],
        'outfit': ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        'author': ['var(--font-author)', 'system-ui', 'sans-serif'],
        'work-sans': ['var(--font-work-sans)', 'system-ui', 'sans-serif'],
        'roundo': ['var(--font-roundo)', 'system-ui', 'sans-serif'],
        'khand': ['var(--font-khand)', 'system-ui', 'sans-serif'],
        'jetbrains-mono': ['var(--font-jetbrains-mono)', 'Consolas', 'Monaco', 'monospace'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(5%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(30px, 40px)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(-30px, -40px)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(40px, 30px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'bounce-slow': 'bounce-slow 2s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'float-medium': 'float-medium 8s ease-in-out infinite',
        'float-fast': 'float-fast 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
