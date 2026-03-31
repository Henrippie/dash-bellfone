/**
 * Design System Tokens - TypeScript Definitions
 * Auto-generated type definitions for design tokens
 *
 * Usage:
 *   import { colors, spacing, radius } from '@/lib/tokens'
 *
 *   // In components:
 *   <div style={{ backgroundColor: colors.surface.base }}>
 */

export const colors = {
  surface: {
    base: 'hsl(0 0% 100%)',
    subtle: 'hsl(0 0% 98%)',
    muted: 'hsl(0 0% 95%)',
    dark: 'hsl(0 0% 5%)',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.1)',
    minimal: 'rgba(255, 255, 255, 0.03)',
    dark: 'rgba(0, 0, 0, 0.1)',
  },
  text: {
    primary: 'hsl(0 0% 95%)',
    secondary: 'hsl(0 0% 70%)',
    muted: 'hsl(220 13% 20%)',
  },
  accent: {
    blue: 'hsl(220 90% 55%)',
    blueLight: 'hsl(220 85% 65%)',
  },
  status: {
    success: 'hsl(142 71% 45%)',
    error: 'hsl(0 84% 60%)',
  },
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
} as const;

export const radius = {
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
} as const;

export const typography = {
  heading: {
    family: 'Outfit',
  },
  body: {
    family: "Space Grotesk, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
} as const;

/**
 * Type definitions for design tokens
 */
export type SurfaceToken = keyof typeof colors.surface;
export type BorderToken = keyof typeof colors.border;
export type TextToken = keyof typeof colors.text;
export type AccentToken = keyof typeof colors.accent;
export type StatusToken = keyof typeof colors.status;
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;

export type ColorToken =
  | `surface.${SurfaceToken}`
  | `border.${BorderToken}`
  | `text.${TextToken}`
  | `accent.${AccentToken}`
  | `status.${StatusToken}`;

/**
 * Semantic helper functions for common patterns
 */
export const getColorToken = (path: ColorToken): string => {
  // Simple lookup: convert dot notation to nested access
  const tokenMap: Record<string, string> = {
    'surface.base': colors.surface.base,
    'surface.subtle': colors.surface.subtle,
    'surface.muted': colors.surface.muted,
    'surface.dark': colors.surface.dark,
    'border.subtle': colors.border.subtle,
    'border.minimal': colors.border.minimal,
    'border.dark': colors.border.dark,
    'text.primary': colors.text.primary,
    'text.secondary': colors.text.secondary,
    'text.muted': colors.text.muted,
    'accent.blue': colors.accent.blue,
    'accent.blueLight': colors.accent.blueLight,
    'status.success': colors.status.success,
    'status.error': colors.status.error,
  };
  return tokenMap[path] || '';
};

/**
 * Usage examples:
 *
 * // Direct access
 * colors.surface.base          // 'hsl(0 0% 100%)'
 * colors.accent.blue           // 'hsl(220 90% 55%)'
 * colors.status.success        // 'hsl(142 71% 45%)'
 *
 * // Spacing
 * spacing.md                   // '1rem'
 * spacing.lg                   // '1.5rem'
 *
 * // Border radius
 * radius.lg                    // '0.75rem'
 *
 * // In styled components:
 * const Card = styled.div`
 *   background-color: ${colors.surface.base};
 *   border: 1px solid ${colors.border.subtle};
 *   border-radius: ${radius.lg};
 *   padding: ${spacing.lg};
 * `;
 *
 * // In Tailwind:
 * // <div className="bg-white border-white/10 rounded-lg p-6">
 * //   Using token values directly in Tailwind config
 * // </div>
 */
