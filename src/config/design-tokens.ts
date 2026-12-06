/**
 * Centralized Design System Tokens for MagnumKare HealthTech Agency Pvt. Ltd.
 * Keep all color, typography, spacing, container, radius, gradient, and breakpoint
 * definitions here so CSS, Tailwind, Framer Motion, GSAP, and Three.js stay aligned.
 */

export const designTokens = {
  colors: {
    background: {
      primary: '#08091B',
      secondary: '#10132B',
      elevated: '#161A3A',
      glass: 'rgba(16, 19, 43, 0.68)',
      glassStrong: 'rgba(8, 9, 27, 0.86)',
    },
    brand: {
      purple: '#8B20FF',
      electricBlue: '#397BFF',
      cyan: '#19E6C3',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#A8AEC5',
      muted: '#737B99',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.08)',
      medium: 'rgba(255, 255, 255, 0.14)',
      accentCyan: 'rgba(25, 230, 195, 0.35)',
      accentPurple: 'rgba(139, 32, 255, 0.35)',
    },
  },
  gradients: {
    brand: 'linear-gradient(135deg, #8B20FF 0%, #397BFF 50%, #19E6C3 100%)',
    brandHorizontal: 'linear-gradient(90deg, #8B20FF 0%, #397BFF 50%, #19E6C3 100%)',
    surfaceGlow:
      'radial-gradient(circle at 50% 0%, rgba(57, 123, 255, 0.14) 0%, rgba(139, 32, 255, 0.06) 45%, transparent 75%)',
  },
  typography: {
    fontFamilies: {
      sans: 'var(--font-inter), system-ui, -apple-system, sans-serif',
      display: 'var(--font-outfit), var(--font-inter), system-ui, sans-serif',
      accentDisplay: 'var(--font-nevera), var(--font-outfit), sans-serif',
    },
    scale: {
      hero: 'clamp(2.5rem, 6vw, 5.25rem)',
      h1: 'clamp(2.25rem, 4.5vw, 4rem)',
      h2: 'clamp(1.875rem, 3.5vw, 3rem)',
      h3: 'clamp(1.375rem, 2vw, 1.75rem)',
      bodyLg: '1.125rem',
      body: '1rem',
      bodySm: '0.875rem',
      caption: '0.75rem',
    },
  },
  spacing: {
    sectionY: {
      sm: '4rem',
      md: '6rem',
      lg: '7.5rem',
    },
    containerX: {
      mobile: '1rem',
      tablet: '1.5rem',
      desktop: '2rem',
    },
  },
  containers: {
    sm: '768px',
    md: '1024px',
    lg: '1200px',
    xl: '1320px',
    full: '100%',
  },
  radii: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    pill: '9999px',
  },
  buttons: {
    heights: {
      sm: '2.5rem',
      md: '2.875rem',
      lg: '3.375rem',
    },
    paddingX: {
      sm: '1.125rem',
      md: '1.5rem',
      lg: '2rem',
    },
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
  zIndex: {
    base: 0,
    content: 10,
    sticky: 30,
    navbar: 50,
    megaMenu: 55,
    mobileNav: 60,
    cursor: 9999,
  },
} as const;

export type DesignTokens = typeof designTokens;
