import { useEffect, useState } from 'react';
import { FolderKanban, CheckCircle2, PauseCircle, Briefcase, Plus, ArrowRight } from 'lucide-react';
import { adminFetchAllProjects, adminFetchAllServices } from '../../../lib/adminService';
import type { AdminTabId } from '../../../components/admin/AdminLayout';

interface DashboardModuleProps {
  onNavigate: (tab: AdminTabId) => void;
}

export function DashboardModule({ onNavigate }: DashboardModuleProps) {
  const [stats, setStats] = useState({
    totalProjects: 0,
    publishedProjects: 0,
    pausedProjects: 0,
    totalServices: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([adminFetchAllProjects(), adminFetchAllServices()])
      .then(([projects, services]) => {
        if (!active) return;
        const published = projects.filter((p) => p.published).length;
        setStats({
          totalProjects: projects.length,
          publishedProjects: published,
          pausedProjects: projects.length - published,
          totalServices: services.length,
        });
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load dashboard stats.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects, icon: FolderKanban, tab: 'projects' as AdminTabId },
    { label: 'Published Projects', value: stats.publishedProjects, icon: CheckCircle2, tab: 'projects' as AdminTabId },
    { label: 'Paused Projects', value: stats.pausedProjects, icon: PauseCircle, tab: 'projects' as AdminTabId },
    { label: 'Total Services', value: stats.totalServices, icon: Briefcase, tab: 'services' as AdminTabId },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Overview of your ATTIMIC Creative Studio content.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-red-500/10 border border-red-500/30 text-sm text-red-500">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="text-left rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors space-y-3 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#C9F36B]/25 dark:bg-[#C9F36B]/15 flex items-center justify-center text-[#111318] dark:text-[#C9F36B]">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold">
                  {loading ? '—' : card.value}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                  {card.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
        <h2 className="font-display text-lg font-bold">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {[
            { label: 'Manage Projects', tab: 'projects' as AdminTabId, icon: Plus },
            { label: 'Edit Homepage', tab: 'homepage' as AdminTabId, icon: ArrowRight },
            { label: 'Upload Media', tab: 'media' as AdminTabId, icon: ArrowRight },
            { label: 'Update Services', tab: 'services' as AdminTabId, icon: ArrowRight },
            { label: 'Edit FAQs', tab: 'faqs' as AdminTabId, icon: ArrowRight },
            { label: 'Website Settings & SEO', tab: 'settings' as AdminTabId, icon: ArrowRight },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => onNavigate(action.tab)}
                className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium bg-[var(--bg-secondary)] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors cursor-pointer"
              >
                <span>{action.label}</span>
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
