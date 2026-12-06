# Website Architecture — MagnumKare HealthTech Agency Pvt. Ltd.

## 1. Overview
The application uses **Next.js 16.2.6 (App Router)** with **TypeScript (strict mode)** and **Tailwind CSS v4**. The architecture establishes equal structural priority for MagnumKare's two business divisions:
1. **Healthcare Digital Marketing** (`/marketing` and `/marketing/[slug]`)
2. **Healthcare Technology & Software Development** (`/technology` and `/technology/[slug]`)

Target customers across both divisions: Hospitals, Clinics, Individual Doctors, Diagnostic Centres, and Healthcare Businesses.

## 2. Folder Structure
```text
src/
  app/                      # App Router routes (main, marketing, technology, portfolio, about, contact, careers, legal, legacy)
  components/
    layout/                 # Navbar, Footer, SectionContainer, SectionHeading
    navigation/             # DesktopMegaMenu, MobileNavigation
    ui/                     # GradientButton, SecondaryButton, ServiceIcon, Logo, ThemeToggle, CustomCursor, MagneticButton, FloatingCard
    cards/                  # ServiceCard, PortfolioCard
    sections/               # Cta + existing legacy sections
    forms/                  # ContactInquiryShell
    templates/              # DivisionHubTemplate, ServicePageTemplate, LegalPageTemplate
    providers/              # ThemeProvider, LenisProvider
  animations/
    gsap/                   # ScrollTrigger registration, scrollReveal, stagger, textReveal
    motion/                 # Framer Motion presets and reduced-motion-aware wrappers
  three/
    scenes/                 # BaseScene wrapper
    components/             # SceneCanvas, SceneLighting, SceneCamera
    shaders/                # GLSL uniform defaults / shader extension point
  hooks/                    # useReducedMotion, useMediaQuery, useScrollPosition
  config/                   # site.ts, routes.ts, navigation.ts, services-registry.ts, design-tokens.ts
  data/                     # clients.ts, services.ts, portfolio.ts
  styles/                   # tokens.css
  types/                    # Shared TypeScript interfaces
  lib/                      # cn() utility
public/
  images/                   # Organized by logo, hero, services, portfolio, clients, about, icons
  videos/                   # Hero, background, and portfolio video directories
  textures/                 # Backgrounds and materials directories
  models/                   # Hero and objects 3D model directories
  fonts/                    # Nevera-Regular.otf and future fonts
  icons/                    # SVG icons
docs/                       # Phase 1 audit, architecture, sitemap, and design system docs
```

## 3. Global Component Foundation
- **Navigation (`src/components/layout/Navbar.tsx` & `src/components/navigation/`):**
  - `Navbar`: Sticky glassmorphic top bar with Logo, `Home`, `Marketing`, `Technology`, `Our Work`, `About Us`, `Contact`, and `Let's Talk` CTA.
  - `DesktopMegaMenu`: Hover- and keyboard-accessible 3-column mega menus for Marketing (9 services) and Technology (9 services).
  - `MobileNavigation`: Touch-friendly (`min-h-[44px]`) mobile drawer with click-to-expand accordions for Marketing and Technology.
- **Footer (`src/components/layout/Footer.tsx`):** Balanced columns for Marketing, Technology, Company, verified contact info (`Shahjahanpur` & `Bengaluru`), and Legal routes.
- **UI Primitives & Layout (`src/components/ui/`, `src/components/layout/`):** `GradientButton`, `SecondaryButton`, `SectionContainer`, `SectionHeading`, `ServiceCard`, `PortfolioCard`, `Cta`.

## 4. Animation & 3D Architecture
- **GSAP (`src/animations/gsap/`):** Client-guarded `ScrollTrigger` registration plus `gsap.context()` wrappers (`createScrollReveal`, `createStaggerReveal`, `createTextReveal`) that automatically no-op when `prefers-reduced-motion: reduce` is active.
- **Framer Motion (`src/animations/motion/`):** Standardized easing/spring presets and `MotionReveal` / `MotionHoverSurface` components honoring `useReducedMotion()`.
- **Lenis (`src/components/providers/LenisProvider.tsx`):** Smooth wheel scrolling disabled automatically when reduced motion is enabled.
- **Three.js / R3F (`src/three/`):**
  - `SceneCanvas` enforces responsive DPR capping (`[1, 1.5]` mobile, `[1, 2]` desktop), switches `powerPreference` to `low-power` on mobile, disables antialiasing on small viewports, and sets `frameloop="demand"` under reduced motion.
  - `createLazyScene` wraps `next/dynamic(..., { ssr: false })` so WebGL bundles never run during SSR.

## 5. Technical Decisions & Known Limitations
- **Reusable Templates:** `/marketing/[slug]` and `/technology/[slug]` use `generateStaticParams` + `ServicePageTemplate` backed by `src/config/services-registry.ts` so all 18 service pages build statically without code duplication.
- **Backward Compatibility:** Existing `/`, `/services`, `/services/[slug]`, `/clients`, and `/clients/[slug]` routes are preserved during Phase 1 so no existing functionality breaks.
- **Pending Phase 2+ Items:** Homepage redesign, interactive contact form API submission, concept project entries, and custom 3D hero/division scenes are intentionally deferred out of Phase 1.
