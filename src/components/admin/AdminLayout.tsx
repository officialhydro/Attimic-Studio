import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  Building2,
  Home,
  Info,
  HelpCircle,
  Image as ImageIcon,
  Settings,
  Shield,
  Sun,
  Moon,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { AttimicLogo } from '../AttimicLogo';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export type AdminTabId =
  | 'dashboard'
  | 'projects'
  | 'services'
  | 'industries'
  | 'homepage'
  | 'about'
  | 'faqs'
  | 'media'
  | 'settings'
  | 'account';

export const ADMIN_TABS: Array<{ id: AdminTabId; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'industries', label: 'Industries', icon: Building2 },
  { id: 'homepage', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'media', label: 'Media', icon: ImageIcon },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'account', label: 'Account', icon: Shield },
];

interface AdminLayoutProps {
  activeTab: AdminTabId;
  onSelectTab: (tab: AdminTabId) => void;
  children: ReactNode;
}

export function AdminLayout({ activeTab, onSelectTab, children }: AdminLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] pb-20 lg:pb-0">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 glass-nav border-b border-[var(--border-subtle)] px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AttimicLogo size="sm" showWordmark={false} />
          <span className="font-display font-bold text-sm sm:text-base tracking-tight">
            ATTIMIC Admin
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="min-h-[38px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C9F36B]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void signOut()}
            aria-label="Sign out"
            title="Sign out"
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-red-500 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row mx-auto max-w-7xl w-full">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-[var(--border-subtle)] p-4 gap-1">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C9F36B] text-[#111318] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile Bottom Navigation (Touch-Friendly Horizontal Scrollable Bar, zero page overflow) */}
      <nav
        aria-label="Admin mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass-nav border-t border-[var(--border-subtle)] px-2 py-1.5 overflow-x-auto"
      >
        <div className="flex items-center gap-1 min-w-max">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`min-h-[44px] px-3 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C9F36B] text-[#111318] font-semibold'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
