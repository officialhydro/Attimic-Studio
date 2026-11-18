import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenLeadModal: (defaultNote?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenLeadModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Industries', href: '#industries' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? 'bg-neutral-950/85 backdrop-blur-md border-b border-neutral-800/80 py-3 shadow-lg shadow-black/20'
              : 'bg-white/90 backdrop-blur-md border-b border-neutral-200/90 py-3 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg p-1"
            >
              <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700/60 dark:border-neutral-600 flex items-center justify-center font-display font-bold text-sky-400 group-hover:border-sky-500 transition-colors shadow-inner">
                <span className="text-base tracking-tighter">A</span>
                <span className="text-[10px] text-sky-300 ml-[-2px]">W</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg tracking-tight leading-none text-neutral-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                  ATTIMIC <span className="font-medium text-neutral-500 dark:text-neutral-400">WEB</span>
                </span>
                <span className="text-[9px] tracking-widest font-mono uppercase text-neutral-400 dark:text-neutral-500 font-semibold mt-0.5">
                  BY ATTIMIC STUDIO
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-neutral-100/70 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800/80 rounded-full px-3 py-1.5 backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors rounded-full hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right CTAs & Theme Toggle */}
            <div className="flex items-center gap-2.5">
              {/* Theme Switcher */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white bg-neutral-100 dark:bg-neutral-900 transition-all hover:scale-105"
              >
                {darkMode ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-neutral-700" />}
              </button>

              {/* Primary Action Button */}
              <button
                type="button"
                onClick={() => onOpenLeadModal('Header CTA')}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-950 bg-sky-400 hover:bg-sky-300 active:bg-sky-500 rounded-full shadow-sm hover:shadow-md hover:shadow-sky-400/25 transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle size={14} className="fill-current" />
                <span>Get Free Demo</span>
                <ArrowUpRight size={14} />
              </button>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                className="md:hidden p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-900"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 md:hidden bg-neutral-950/70 backdrop-blur-md pt-20 px-6 flex flex-col justify-between pb-8 animate-in fade-in duration-200"
        >
          <div className="space-y-3 pt-4">
            <div className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-2">
              Menu Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block text-2xl font-display font-semibold text-white hover:text-sky-400 transition-colors py-2 border-b border-neutral-800"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-6 space-y-4">
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-left">
              <span className="text-xs font-mono text-sky-400 font-semibold block mb-1">
                Zero Risk Guarantee
              </span>
              <p className="text-xs text-neutral-400">
                Personalized website demo before payment. Starting ₹2,000.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLeadModal('Mobile Menu CTA');
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-sky-400 text-neutral-950 font-bold uppercase tracking-wider text-sm shadow-lg shadow-sky-400/20 active:scale-98 transition-all"
            >
              <MessageCircle size={18} className="fill-current" />
              <span>Get My Free Website Demo</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
