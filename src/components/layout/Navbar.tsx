'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { GradientButton } from '@/components/ui/GradientButton';
import { DesktopMegaMenu } from '@/components/navigation/DesktopMegaMenu';
import { MobileNavigation } from '@/components/navigation/MobileNavigation';
import { marketingMegaMenu, technologyMegaMenu } from '@/config/navigation';
import { ROUTES } from '@/config/routes';
import { useScrolledPast } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';
import type { BusinessDivision } from '@/types';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const scrolled = useScrolledPast(28);

  const [menuState, setMenuState] = useState<{
    path: string;
    division: BusinessDivision | null;
  }>({ path: pathname, division: null });
  const [mobileState, setMobileState] = useState<{
    path: string;
    open: boolean;
  }>({ path: pathname, open: false });
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeMegaMenu = menuState.path === pathname ? menuState.division : null;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const setActiveMegaMenu = (division: BusinessDivision | null) => {
    setMenuState({ path: pathname, division });
  };

  const setMobileOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    setMobileState((prev) => {
      const current = prev.path === pathname ? prev.open : false;
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { path: pathname, open: next };
    });
  };

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMegaMenu = (division: BusinessDivision) => {
    clearCloseTimeout();
    setActiveMegaMenu(division);
    router.prefetch(division === 'marketing' ? ROUTES.marketing : ROUTES.technology);
  };

  const scheduleCloseMegaMenu = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 100);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuState((prev) => ({ ...prev, division: null }));
        setMobileState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearCloseTimeout();
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      onMouseLeave={scheduleCloseMegaMenu}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
        scrolled
          ? 'bg-[#08091B]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.75)]'
          : 'bg-transparent border-b border-white/[0.06]'
      )}
    >
      {/* Signature thin purple-to-cyan top gradient border */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-brand-gradient-horizontal"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div
          className={cn(
            'flex items-center justify-between transition-[padding] duration-300',
            scrolled ? 'py-3.5' : 'py-5'
          )}
        >
          {/* Left: MagnumKare Logo */}
          <Link
            href={ROUTES.home}
            prefetch={true}
            className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-white shrink-0"
          >
            <Logo className="w-8 h-8 sm:w-9 sm:h-9" />
            <span>
              Magnum<span className="text-brand-gradient">Kare</span>
            </span>
          </Link>

          {/* Center: Minimal Transparent Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            <Link
              href={ROUTES.home}
              prefetch={true}
              onMouseEnter={scheduleCloseMegaMenu}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors duration-200',
                isActive(ROUTES.home) ? 'text-white' : 'text-white/75 hover:text-white'
              )}
            >
              Home
            </Link>

            {/* Marketing Mega Menu Trigger */}
            <div
              onMouseEnter={() => openMegaMenu('marketing')}
              className="relative flex items-center"
            >
              <Link
                href={ROUTES.marketing}
                prefetch={true}
                onFocus={() => openMegaMenu('marketing')}
                onClick={() => setActiveMegaMenu(null)}
                aria-expanded={activeMegaMenu === 'marketing'}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-200 py-1',
                  isActive(ROUTES.marketing) || activeMegaMenu === 'marketing'
                    ? 'text-white'
                    : 'text-white/75 hover:text-white'
                )}
              >
                <span>Marketing</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    activeMegaMenu === 'marketing' && 'rotate-180 text-[#19E6C3]'
                  )}
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Technology Mega Menu Trigger */}
            <div
              onMouseEnter={() => openMegaMenu('technology')}
              className="relative flex items-center"
            >
              <Link
                href={ROUTES.technology}
                prefetch={true}
                onFocus={() => openMegaMenu('technology')}
                onClick={() => setActiveMegaMenu(null)}
                aria-expanded={activeMegaMenu === 'technology'}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-200 py-1',
                  isActive(ROUTES.technology) || activeMegaMenu === 'technology'
                    ? 'text-white'
                    : 'text-white/75 hover:text-white'
                )}
              >
                <span>Technology</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    activeMegaMenu === 'technology' && 'rotate-180 text-[#19E6C3]'
                  )}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <Link
              href={ROUTES.portfolio}
              prefetch={true}
              onMouseEnter={scheduleCloseMegaMenu}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors duration-200',
                isActive(ROUTES.portfolio) ? 'text-white' : 'text-white/75 hover:text-white'
              )}
            >
              Our Work
            </Link>

            <Link
              href={ROUTES.about}
              prefetch={true}
              onMouseEnter={scheduleCloseMegaMenu}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors duration-200',
                isActive(ROUTES.about) ? 'text-white' : 'text-white/75 hover:text-white'
              )}
            >
              About Us
            </Link>

            <Link
              href={ROUTES.contact}
              prefetch={true}
              onMouseEnter={scheduleCloseMegaMenu}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors duration-200',
                isActive(ROUTES.contact) ? 'text-white' : 'text-white/75 hover:text-white'
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Right: CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <GradientButton href={ROUTES.contact} size="sm">
                Let&apos;s Talk
              </GradientButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menus */}
        <div onMouseEnter={clearCloseTimeout}>
          <DesktopMegaMenu
            config={marketingMegaMenu}
            isOpen={activeMegaMenu === 'marketing'}
            onClose={() => setActiveMegaMenu(null)}
          />
          <DesktopMegaMenu
            config={technologyMegaMenu}
            isOpen={activeMegaMenu === 'technology'}
            onClose={() => setActiveMegaMenu(null)}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
