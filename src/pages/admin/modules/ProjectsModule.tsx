import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, Star, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import {
  adminDeleteProject,
  adminFetchAllProjects,
  adminUpdateProjectFlags,
  adminUpsertProject,
  type AdminProjectRecord,
} from '../../../lib/adminService';
import { INDUSTRY_FILTERS } from '../../../data/portfolioData';
import { ConfirmDialog, MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';
import type { IndustryCategory, MediaType, ServiceType } from '../../../types';

const SERVICE_TYPES: ServiceType[] = [
  'Image Advertising',
  'Video Advertising',
  'Product Creative',
  'Creative Direction',
];

const MEDIA_TYPES: MediaType[] = ['Images', 'Videos', 'Others'];

const INDUSTRY_CHOICES = INDUSTRY_FILTERS.filter(
  (c): c is Exclude<IndustryCategory, 'All Projects'> => c !== 'All Projects'
);

function createEmptyProject(sortOrder: number): AdminProjectRecord {
  return {
    id: `project-${Date.now()}`,
    title: '',
    brand_name: '',
    industry: 'E-commerce',
    categories: ['E-commerce'],
    service_type: 'Image Advertising',
    media_type: 'Images',
    thumbnail_url: '',
    thumbnail_alt: '',
    gallery: [],
    description: '',
    creative_objectives: [],
    deliverables: [],
    tags: [],
    featured: false,
    is_demo_sample: false,
    published: false,
    sort_order: sortOrder,
  };
}

export function ProjectsModule() {
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminProjectRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminProjectRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  // Comma/newline text helpers for editing arrays cleanly on mobile
  const [objectivesText, setObjectivesText] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [videoAssetUrl, setVideoAssetUrl] = useState('');

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await adminFetchAllProjects();
      setProjects(data);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load projects.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const openEditor = (proj: AdminProjectRecord) => {
    setEditing(proj);
    setObjectivesText(proj.creative_objectives.join('\n'));
    setDeliverablesText(proj.deliverables.join('\n'));
    setTagsText(proj.tags.join(', '));
    const existingVid = proj.gallery.find((g) => g.type === 'video')?.url || '';
    setVideoAssetUrl(existingVid);
  };

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.brand_name.trim() || !editing.thumbnail_url.trim()) {
      setBanner({ type: 'error', message: 'Title, Brand Name, and Thumbnail are required.' });
      return;
    }

    setSaving(true);
    try {
      const nextGallery = [...editing.gallery.filter((g) => g.type !== 'video')];
      if (videoAssetUrl.trim()) {
        nextGallery.unshift({
          type: 'video',
          url: videoAssetUrl.trim(),
          alt: editing.title.trim(),
          caption: 'Campaign video asset',
        });
      }
      if (nextGallery.length === 0) {
        nextGallery.push({
          type: 'image',
          url: editing.thumbnail_url.trim(),
          alt: editing.thumbnail_alt.trim() || editing.title.trim(),
        });
      }

      const payload: AdminProjectRecord = {
        ...editing,
        id: editing.id.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        title: editing.title.trim(),
        brand_name: editing.brand_name.trim(),
        thumbnail_url: editing.thumbnail_url.trim(),
        thumbnail_alt: editing.thumbnail_alt.trim() || editing.title.trim(),
        description: editing.description.trim(),
        categories: Array.from(new Set([editing.industry, ...editing.categories])),
        creative_objectives: objectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        deliverables: deliverablesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        tags: tagsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        gallery: nextGallery,
        published: publishState,
      };

      await adminUpsertProject(payload);
      setBanner({
        type: 'success',
        message: publishState ? 'Project published to live website.' : 'Project saved as draft.',
      });
      setEditing(null);
      await loadProjects();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save project.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (proj: AdminProjectRecord) => {
    try {
      await adminUpdateProjectFlags(proj.id, { published: !proj.published });
      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, published: !p.published } : p))
      );
      setBanner({
        type: 'success',
        message: !proj.published ? 'Project published.' : 'Project paused (hidden from public site).',
      });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Update failed.',
      });
    }
  };

  const handleToggleFeatured = async (proj: AdminProjectRecord) => {
    try {
      await adminUpdateProjectFlags(proj.id, { featured: !proj.featured });
      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, featured: !p.featured } : p))
      );
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Update failed.',
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteProject(deleteTarget.id);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setBanner({ type: 'success', message: 'Project deleted.' });
      setDeleteTarget(null);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]';

  if (editing) {
    return (
      <div className="space-y-5 max-w-2xl">
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <h1 className="font-display text-2xl font-bold">
          {projects.some((p) => p.id === editing.id) ? 'Edit Project' : 'New Project'}
        </h1>

        <StatusBanner
          type={banner.type}
          message={banner.message}
          onDismiss={() => setBanner({ ...banner, message: '' })}
        />

        <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Project Title *</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={inputClass}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Brand Name *</label>
              <input
                type="text"
                value={editing.brand_name}
                onChange={(e) => setEditing({ ...editing, brand_name: e.target.value })}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Industry</label>
              <select
                value={editing.industry}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    industry: e.target.value as Exclude<IndustryCategory, 'All Projects'>,
                  })
                }
                className={inputClass}
              >
                {INDUSTRY_CHOICES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Service Type</label>
              <select
                value={editing.service_type}
                onChange={(e) =>
                  setEditing({ ...editing, service_type: e.target.value as ServiceType })
                }
                className={inputClass}
              >
                {SERVICE_TYPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Media Type</label>
              <select
                value={editing.media_type}
                onChange={(e) =>
                  setEditing({ ...editing, media_type: e.target.value as MediaType })
                }
                className={inputClass}
              >
                {MEDIA_TYPES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <MediaUploadField
            label="Thumbnail Image *"
            bucket="project-images"
            value={editing.thumbnail_url}
            onChange={(url) => setEditing({ ...editing, thumbnail_url: url })}
            accept="image/jpeg,image/png,image/webp,image/avif"
            helperText="Max 5 MB (JPEG, PNG, WebP, AVIF)"
          />

          <MediaUploadField
            label="Optional Video Asset"
            bucket="project-videos"
            value={videoAssetUrl}
            onChange={setVideoAssetUrl}
            accept="video/mp4,video/webm,video/quicktime"
            isVideo
            helperText="Max 50 MB (MP4, WebM, MOV)"
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Description</label>
            <textarea
              rows={3}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Creative Objectives (one per line)</label>
            <textarea
              rows={3}
              value={objectivesText}
              onChange={(e) => setObjectivesText(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Deliverables (one per line)</label>
            <textarea
              rows={3}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Tags (comma separated)</label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Feature on Homepage</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_demo_sample}
                onChange={(e) => setEditing({ ...editing, is_demo_sample: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Mark as Sample Concept</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="button"
              disabled={saving}
              onClick={(e) => void handleSave(e, false)}
              className="min-h-[44px] px-5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] cursor-pointer"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] px-6 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Publish Project'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Projects</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add, edit, feature, publish, or pause portfolio projects.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(createEmptyProject(projects.length + 1))}
          className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading projects...</p>
      ) : (
        <div className="space-y-3">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={proj.thumbnail_url}
                  alt={proj.title}
                  className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[var(--bg-secondary)]"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-base truncate">{proj.title}</h3>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                        proj.published
                          ? 'bg-[#C9F36B] text-[#111318]'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {proj.published ? 'Published' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {proj.industry} · {proj.service_type}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => void handleToggleFeatured(proj)}
                  title={proj.featured ? 'Remove from Homepage Featured' : 'Feature on Homepage'}
                  className={`min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium border cursor-pointer ${
                    proj.featured
                      ? 'bg-[#C9F36B]/25 border-[#C9F36B] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>{proj.featured ? 'Featured' : 'Feature'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleTogglePublish(proj)}
                  className="min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  {proj.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{proj.published ? 'Pause' : 'Publish'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openEditor(proj)}
                  className="min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(proj)}
                  aria-label={`Delete ${proj.title}`}
                  className="min-h-[40px] px-3 rounded-xl inline-flex items-center justify-center text-red-500 border border-[var(--border-subtle)] hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project?"
        message={`This will permanently delete "${deleteTarget?.title}".`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
