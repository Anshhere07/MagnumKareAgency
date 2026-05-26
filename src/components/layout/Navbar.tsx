'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import Link from 'next/link';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Software Products', href: '/#software' },
    { name: 'Growth Marketing', href: '/#marketing' },
    { name: 'Services', href: '/services' },
    { name: 'Clients', href: '/clients' },
    { name: 'Contact Us', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-4 transition-all duration-300 ${
            scrolled
              ? 'glass-panel bg-white/40 dark:bg-black/40'
              : 'bg-transparent'
          }`}
        >
          <Link href="/" className="relative z-10 text-xl sm:text-2xl font-bold tracking-tighter">
            Magnum<span className="text-gradient">Kare</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <MagneticButton key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </MagneticButton>
            ))}
            <ThemeToggle />
            <MagneticButton>
              <Link
                href="#contact"
                className="group relative inline-flex items-center justify-center rounded-full bg-black dark:bg-white px-6 py-2.5 text-sm font-medium text-white dark:text-black transition-transform hover:scale-105"
              >
                <span>Book Strategy Call</span>
                <div className="absolute inset-0 rounded-full ring-2 ring-black/20 dark:ring-white/20 scale-[1.05] opacity-0 group-hover:animate-ping" />
              </Link>
            </MagneticButton>
          </nav>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center space-x-4 relative z-10">
            <ThemeToggle />
            <button
              className="relative w-10 h-10 flex flex-col items-center justify-center space-y-1.5 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span
                className={`block w-6 h-0.5 bg-black dark:bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black dark:bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black dark:bg-white transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 px-4 sm:px-6 lg:hidden"
          >
            <div className="glass-panel bg-white/90 dark:bg-black/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col space-y-6 shadow-2xl border border-black/5 dark:border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-black/80 dark:text-white/80 hover:text-black dark:hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center rounded-full bg-black dark:bg-white px-6 py-3 text-sm font-medium text-white dark:text-black transition-transform hover:scale-105"
              >
                Book Strategy Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
