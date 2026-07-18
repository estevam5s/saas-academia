import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'bg-accent-blue', 'bg-accent-cyan', 'bg-accent-emerald', 'bg-accent-amber',
    'bg-accent-blue/15', 'bg-accent-cyan/15', 'bg-accent-emerald/15', 'bg-accent-amber/15',
    'bg-accent-blue/20', 'bg-accent-cyan/20', 'bg-accent-emerald/20', 'bg-accent-amber/20',
    'bg-accent-blue/30', 'bg-accent-cyan/30', 'bg-accent-emerald/30', 'bg-accent-amber/30',
    'bg-accent-blue/40', 'bg-accent-cyan/40', 'bg-accent-emerald/40', 'bg-accent-amber/40',
    'text-accent-blue', 'text-accent-cyan', 'text-accent-emerald', 'text-accent-amber',
    'border-accent-blue/20', 'border-accent-cyan/20', 'border-accent-emerald/20', 'border-accent-amber/20',
    'border-accent-blue/40', 'border-accent-cyan/40', 'border-accent-emerald/40', 'border-accent-amber/40',
    'from-accent-blue', 'from-accent-cyan', 'from-accent-emerald', 'from-accent-amber',
    'to-accent-blue', 'to-accent-cyan', 'to-accent-emerald', 'to-accent-amber',
    'via-accent-blue', 'via-accent-cyan', 'via-accent-emerald', 'via-accent-amber',
    // Standard tailwind color variants used in dashboard and inner pages
    'bg-blue-400', 'bg-cyan-400', 'bg-emerald-400', 'bg-amber-400', 'bg-red-400',
    'bg-blue-500/15', 'bg-cyan-500/15', 'bg-emerald-500/15', 'bg-amber-500/15', 'bg-red-500/15',
    'bg-blue-500/20', 'bg-cyan-500/20', 'bg-emerald-500/20', 'bg-amber-500/20', 'bg-red-500/20',
    'bg-blue-500/30', 'bg-cyan-500/30', 'bg-emerald-500/30', 'bg-amber-500/30', 'bg-red-500/30',
    'bg-blue-500/40', 'bg-cyan-500/40', 'bg-emerald-500/40', 'bg-amber-500/40', 'bg-red-500/40',
    'text-blue-400', 'text-cyan-400', 'text-emerald-400', 'text-amber-400', 'text-red-400',
    'text-blue-300', 'text-cyan-300', 'text-emerald-300', 'text-amber-300',
    'border-blue-500/20', 'border-cyan-500/20', 'border-emerald-500/20', 'border-amber-500/20',
    'border-blue-500/30', 'border-cyan-500/30', 'border-emerald-500/30', 'border-amber-500/30',
    'border-blue-500/40', 'border-cyan-500/40', 'border-emerald-500/40', 'border-amber-500/40',
    'border-cyan-500/30',
    'from-blue-500', 'from-cyan-500', 'from-emerald-500', 'from-amber-500',
    'to-blue-400', 'to-cyan-400', 'to-emerald-400', 'to-amber-400',
    'from-emerald-500/40', 'from-red-500/40', 'to-emerald-400', 'to-red-400',
    'from-emerald-500/30', 'from-blue-500/30', 'to-emerald-400', 'to-cyan-400',
    'from-blue-500/30', 'to-cyan-500/30',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#1ed760',
          'green-dim': '#1db954',
        },
        bg: {
          base: '#0a0f1e',
          surface: '#0f172a',
          card: '#141c2f',
          elevated: '#1a2440',
        },
        accent: {
          blue: '#3b82f6',
          cyan: '#06b6d4',
          emerald: '#10b981',
          amber: '#f59e0b',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        float: 'float 4s ease-in-out infinite',
        'float-delayed': 'float 4s ease-in-out infinite 1.5s',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
