import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { AttimicLogo } from './AttimicLogo';
import { useTheme } from '../context/ThemeContext';
import { useWebsiteSettings } from '../hooks/useStudioData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Our Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { data: settings } = useWebsiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="glass-nav rounded-2xl px-4 sm:px-5 h-16 flex items-center justify-between transition-all duration-300"
        >
          {/* Logo */}
          <Link
            to="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9F36B] rounded-lg py-1"
            aria-label="ATTIMIC Creative Studio Home"
          >
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.brandName}
                className="h-7 w-auto object-contain"
              />
            ) : (
              <AttimicLogo size="md" />
            )}
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to} className="flex items-center">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl text-sm font-medium leading-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] ${
                      isActive
                        ? 'text-[var(--text-primary)] bg-[#C9F36B]/28 dark:bg-[#C9F36B]/18'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`rounded-full bg-[#C9F36B] transition-all duration-300 ${
                          isActive
                            ? 'w-1.5 h-1.5 opacity-100 scale-100 ring-2 ring-[#111318]/10 dark:ring-white/10'
                            : 'w-0 h-0 opacity-0 scale-0'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Controls: Theme Toggle + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#C9F36B]" />
              ) : (
                <Moon className="w-4 h-4 text-[#111318]" />
              )}
            </button>

            <Link
              to="/contact"
              className="btn-smooth group hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 glass-nav rounded-2xl p-4 space-y-2 animate-in fade-in duration-200">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#C9F36B] text-[#111318] font-semibold'
                          : 'text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
