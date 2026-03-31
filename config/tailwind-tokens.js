/**
 * Tailwind CSS Configuration with Design Tokens
 * Extends Tailwind with semantic design tokens
 *
 * Usage in tailwind.config.ts:
 * import { tailwindTokens } from '@/config/tailwind-tokens'
 *
 * export default {
 *   ...
 *   theme: {
 *     extend: tailwindTokens,
 *   },
 * }
 */

const tailwindTokens = {
  colors: {
    // Surface colors
    'surface-base': 'hsl(0 0% 100%)',
    'surface-subtle': 'hsl(0 0% 98%)',
    'surface-muted': 'hsl(0 0% 95%)',
    'surface-dark': 'hsl(0 0% 5%)',

    // Border colors (with glassmorphism support)
    'border-subtle': 'rgba(255, 255, 255, 0.1)',
    'border-minimal': 'rgba(255, 255, 255, 0.03)',
    'border-dark': 'rgba(0, 0, 0, 0.1)',

    // Text colors
    'text-primary': 'hsl(0 0% 95%)',
    'text-secondary': 'hsl(0 0% 70%)',
    'text-muted': 'hsl(220 13% 20%)',

    // Accent colors
    'accent-blue': 'hsl(220 90% 55%)',
    'accent-blue-light': 'hsl(220 85% 65%)',

    // Status colors
    'status-success': 'hsl(142 71% 45%)',
    'status-error': 'hsl(0 84% 60%)',
  },

  spacing: {
    'xs': '0.25rem',     // 4px
    'sm': '0.5rem',      // 8px
    'md': '1rem',        // 16px
    'lg': '1.5rem',      // 24px
    'xl': '2rem',        // 32px
  },

  borderRadius: {
    'sm': '0.375rem',    // 6px
    'md': '0.5rem',      // 8px
    'lg': '0.75rem',     // 12px
  },

  fontFamily: {
    'heading': 'Outfit, system-ui, sans-serif',
    'body': "Space Grotesk, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  // Semantic utility extensions
  // These can be used as class names in addition to utility classes
  backdropBlur: {
    'glass': '10px',     // Glassmorphism blur effect
  },

  backgroundColor: {
    'glass': 'rgba(255, 255, 255, 0.08)',
  },

  borderColor: {
    'glass': 'rgba(255, 255, 255, 0.1)',
  },
};

module.exports = {
  tailwindTokens,
};

/**
 * Usage examples:
 *
 * <!-- Surface colors -->
 * <div className="bg-surface-base border border-border-subtle rounded-lg p-lg">
 *
 * <!-- Text colors -->
 * <h1 className="text-text-primary font-heading">Heading</h1>
 * <p className="text-text-secondary font-body">Body text</p>
 *
 * <!-- Status colors -->
 * <span className="bg-status-success text-text-primary px-md py-sm rounded-md">Success</span>
 * <span className="bg-status-error text-text-primary px-md py-sm rounded-md">Error</span>
 *
 * <!-- Accent colors for interactive elements -->
 * <button className="bg-accent-blue hover:bg-accent-blue-light text-text-primary px-lg py-md rounded-lg">
 *   Click me
 * </button>
 *
 * <!-- Glassmorphism patterns -->
 * <div className="bg-glass backdrop-blur-glass border border-glass rounded-lg p-lg">
 *   Glassmorphism card
 * </div>
 *
 * <!-- Spacing utilities -->
 * <div className="px-lg py-md gap-md flex">
 *   Spaced content
 * </div>
 */
