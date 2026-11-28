import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileEdit,
  Film,
  FolderKanban,
  HardDrive,
  Image as ImageIcon,
  Layers,
  Pencil,
  Plus,
  Upload,
} from 'lucide-react';
import {
  adminFetchAllProjects,
  adminListAllMedia,
  type AdminProjectRecord,
  type MediaLibraryItem,
} from '../../../lib/adminService';
import { formatBytes } from '../../../lib/storage';
import type { AdminTabId } from '../../../components/admin/AdminLayout';

interface DashboardModuleProps {
  onNavigate: (tab: AdminTabId) => void;
  onCreateProject: () => void;
  onEditProject: (projectId: string) => void;
}

const FREE_PLAN_STORAGE_LIMIT_BYTES = 1024 * 1024 * 1024; // 1 GB Supabase Free plan storage reference

function formatShortDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function DashboardModule({
  onNavigate,
  onCreateProject,
  onEditProject,
}: DashboardModuleProps) {
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [media, setMedia] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([adminFetchAllProjects(), adminListAllMedia()])
      .then(([projRows, mediaRows]) => {
        if (!active) return;
        setProjects(projRows);
        setMedia(mediaRows);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const publishedCount = projects.filter((p) => p.published).length;
  const draftCount = projects.length - publishedCount;
  const totalImages = media.filter(
    (m) => m.bucket === 'project-images' || m.bucket === 'website-assets' || m.mimeType.startsWith('image/')
  ).length;
  const totalVideos = media.filter(
    (m) => m.bucket === 'project-videos' || m.mimeType.startsWith('video/')
  ).length;
  const totalStorageBytes = media.reduce((sum, m) => sum + (m.size || 0), 0);
  const storageRatio = totalStorageBytes / FREE_PLAN_STORAGE_LIMIT_BYTES;

  const recentProjects = [...projects]
    .sort((a, b) => {
      const aTime = new Date(a.updated_at || a.created_at || 0).getTime();
      const bTime = new Date(b.updated_at || b.created_at || 0).getTime();
      return bTime - aTime;
    })
    .slice(0, 5);

  const recentUploads = media.slice(0, 6);

  const summaryCards = [
    { label: 'Total Projects', value: projects.length, icon: FolderKanban, tab: 'projects' as AdminTabId },
    { label: 'Published Projects', value: publishedCount, icon: CheckCircle2, tab: 'projects' as AdminTabId },
    { label: 'Draft Projects', value: draftCount, icon: FileEdit, tab: 'projects' as AdminTabId },
    { label: 'Total Media Files', value: media.length, icon: Layers, tab: 'media' as AdminTabId },
    { label: 'Total Images', value: totalImages, icon: ImageIcon, tab: 'media' as AdminTabId },
    { label: 'Total Videos', value: totalVideos, icon: Film, tab: 'media' as AdminTabId },
    {
      label: 'Storage Used',
      value: loading ? '—' : formatBytes(totalStorageBytes),
      icon: HardDrive,
      tab: 'media' as AdminTabId,
      isText: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Portfolio overview, storage usage, and recent activity.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-red-500/10 border border-red-500/30 text-sm text-red-500">
          {error}
        </div>
      )}

      {!loading && storageRatio >= 0.8 && (
        <div className="rounded-2xl p-4 bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-sm text-amber-600 dark:text-amber-400">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Storage usage ({formatBytes(totalStorageBytes)}) is approaching the 1 GB Supabase Free plan limit. Consider removing unused assets in the Media Library.
          </span>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {summaryCards.map((card) => {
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

      {/* Quick Actions */}
      <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
        <h2 className="font-display text-lg font-bold">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={onCreateProject}
            className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-semibold bg-[#C9F36B] text-[#111318] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Create New Project</span>
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium bg-[var(--bg-secondary)] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors cursor-pointer"
          >
            <span>Manage Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('media')}
            className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium bg-[var(--bg-secondary)] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors cursor-pointer"
          >
            <span>Upload Media</span>
            <Upload className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('media')}
            className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium bg-[var(--bg-secondary)] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors cursor-pointer"
          >
            <span>Open Media Library</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recent Projects & Recent Uploads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Recent Projects</h2>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              View All
            </button>
          </div>

          {loading ? (
            <p className="text-sm text-[var(--text-secondary)]">Loading projects...</p>
          ) : recentProjects.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">No projects yet.</p>
          ) : (
            <div className="space-y-2.5">
              {recentProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl p-3 bg-[var(--bg-page)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={proj.thumbnail_url}
                      alt={proj.title}
                      className="w-12 h-10 rounded-lg object-cover bg-[var(--bg-secondary)] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-sm truncate">{proj.title}</p>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                            proj.published
                              ? 'bg-[#C9F36B] text-[#111318]'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {proj.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] truncate">
                        {(proj.categories.length > 0 ? proj.categories : [proj.industry]).join(', ')} · Updated{' '}
                        {formatShortDate(proj.updated_at || proj.created_at)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEditProject(proj.id)}
                    aria-label={`Edit ${proj.title}`}
                    className="h-9 px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Recent Uploads</h2>
            <button
              type="button"
              onClick={() => onNavigate('media')}
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Open Library
            </button>
          </div>

          {loading ? (
            <p className="text-sm text-[var(--text-secondary)]">Loading uploads...</p>
          ) : recentUploads.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">No uploaded files in storage yet.</p>
          ) : (
            <div className="space-y-2.5">
              {recentUploads.map((item) => {
                const isVideo =
                  item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
                return (
                  <div
                    key={`${item.bucket}-${item.path}`}
                    className="rounded-xl p-2.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] flex items-center gap-3"
                  >
                    <div className="w-11 h-10 rounded-lg overflow-hidden bg-[var(--bg-secondary)] shrink-0 flex items-center justify-center">
                      {isVideo ? (
                        <Film className="w-4 h-4 text-[#C9F36B]" />
                      ) : (
                        <img
                          src={item.publicUrl}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{item.name}</p>
                      <p className="text-[11px] text-[var(--text-secondary)] truncate">
                        {item.bucket} · {formatBytes(item.size)} · {formatShortDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
