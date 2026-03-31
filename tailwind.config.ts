import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic design tokens
        'surface-base': 'hsl(0 0% 100%)',
        'surface-subtle': 'hsl(0 0% 98%)',
        'surface-muted': 'hsl(0 0% 95%)',
        'surface-dark': 'hsl(0 0% 5%)',
        'border-subtle': 'rgba(255, 255, 255, 0.1)',
        'border-minimal': 'rgba(255, 255, 255, 0.03)',
        'border-dark': 'rgba(0, 0, 0, 0.1)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 70%)',
        'text-muted': 'hsl(220 13% 20%)',
        'accent-blue': 'hsl(220 90% 55%)',
        'accent-blue-light': 'hsl(220 85% 65%)',
        'status-success': 'hsl(142 71% 45%)',
        'status-error': 'hsl(0 84% 60%)',

        // Legacy colors (kept for backward compatibility)
        primary: '#3B82F6',
        success: '#22C55E',
        error: '#EF4444',
        warning: '#FBBF24',
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        xxl: '2.5rem',
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
      },
      fontFamily: {
        heading: 'Outfit, system-ui, sans-serif',
        body: "Space Grotesk, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      },
      backdropBlur: {
        glass: '10px',
      },
    },
  },
  plugins: [],
}
export default config
