# Design System — MagnumKare HealthTech Agency Pvt. Ltd.

Centralized source of truth:
- CSS variables & utility classes: `src/styles/tokens.css` & `src/app/globals.css`
- TypeScript token registry: `src/config/design-tokens.ts`

## 1. Color Palette
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| Primary Background (`--bg-primary`) | `#08091B` | Page canvas, footer, deep midnight base |
| Secondary Background (`--bg-secondary`) | `#10132B` | Alternating sections, cards, secondary button surface |
| Elevated Surface (`--bg-elevated`) | `#161A3A` | Hover states, nested panels |
| Brand Purple (`--brand-purple`) | `#8B20FF` | Marketing division accent & gradient start |
| Electric Blue (`--brand-blue`) | `#397BFF` | Primary interactive accent & gradient midpoint |
| Brand Cyan (`--brand-cyan`) | `#19E6C3` | Technology division accent & gradient end |
| Primary Text (`--text-primary`) | `#FFFFFF` | Headings, active nav items, primary copy |
| Secondary Text (`--text-secondary`) | `#A8AEC5` | Descriptions, metadata, supporting labels |

### Gradient Direction
- **Brand Gradient:** `Purple (#8B20FF) → Electric Blue (#397BFF) → Cyan (#19E6C3)`
- Utility classes: `.bg-brand-gradient`, `.bg-brand-gradient-horizontal`, `.text-brand-gradient`, `.text-gradient`.

## 2. Typography
- **Body Font:** `Inter` (`--font-inter`) via `next/font/google`
- **Heading / Display Font:** `Outfit` (`--font-outfit`) via `next/font/google`
- **Legacy Accent Display Font:** `Nevera-Regular.otf` (`--font-nevera`) retained for existing pages
- **Responsive Fluid Scale:**
  - Hero: `clamp(2.5rem, 6vw, 5.25rem)`
  - H1: `clamp(2.25rem, 4.5vw, 4rem)`
  - H2: `clamp(1.875rem, 3.5vw, 3rem)`
  - H3: `clamp(1.375rem, 2vw, 1.75rem)`

## 3. Layout, Spacing, Radii & Containers
- **Container Widths (`SectionContainer`):** `sm` (`768px`), `md` (`1024px`), `lg` (`1200px`), `xl` (`1320px`), `full` (`100%`).
- **Section Vertical Rhythm:** `sm` (`py-12 md:py-16`), `md` (`py-16 md:py-24`), `lg` (`py-20 md:py-28 lg:py-32`).
- **Border Radiuses:** `sm` (`8px`), `md` (`12px`), `lg` (`16px`), `xl` (`24px`), `2xl` (`32px`), `pill` (`9999px`).
- **Glassmorphism:** `.surface-glass` and `.surface-glass-strong` with translucent `#10132B` / `#08091B` backgrounds and subtle `rgba(255,255,255,0.08)` borders.

## 4. Button Tokens
- **Primary (`GradientButton`):** Brand gradient background (`#8B20FF → #397BFF → #19E6C3`), white text, pill radius, touch-friendly height (`40px` sm / `46px` md / `54px` lg).
- **Secondary (`SecondaryButton`):** `#10132B` glass surface, `rgba(255,255,255,0.15)` border, cyan hover border.

## 5. Responsive Breakpoints & Reduced Motion
- Breakpoints: `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`).
- `@media (prefers-reduced-motion: reduce)` CSS safeguard in `src/styles/tokens.css`, paired with `useReducedMotion()` across GSAP, Framer Motion, Lenis, and Three.js `SceneCanvas`.
