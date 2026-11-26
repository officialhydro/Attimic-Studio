import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, ArrowLeft } from 'lucide-react';
import {
  adminDeleteIndustry,
  adminFetchAllIndustries,
  adminUpsertIndustry,
  type AdminIndustryRecord,
} from '../../../lib/adminService';
import { INDUSTRY_FILTERS } from '../../../data/portfolioData';
import { ConfirmDialog, MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';

export function IndustriesModule() {
  const [industries, setIndustries] = useState<AdminIndustryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminIndustryRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminIndustryRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const loadIndustries = async () => {
    setLoading(true);
    try {
      setIndustries(await adminFetchAllIndustries());
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load industries.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadIndustries();
  }, []);

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    if (!editing || !editing.name.trim() || !editing.visual_url.trim()) {
      setBanner({ type: 'error', message: 'Industry Name and Visual are required.' });
      return;
    }
    setSaving(true);
    try {
      await adminUpsertIndustry({
        ...editing,
        id: editing.id.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        published: publishState,
      });
      setBanner({ type: 'success', message: 'Industry saved.' });
      setEditing(null);
      await loadIndustries();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save industry.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteIndustry(deleteTarget.id);
      setDeleteTarget(null);
      setBanner({ type: 'success', message: 'Industry deleted.' });
      await loadIndustries();
    } catch (err) {
      setBanner({ type: 'error', message: err instanceof Error ? err.message : 'Delete failed.' });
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
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Industries</span>
        </button>
        <h1 className="font-display text-2xl font-bold">Edit Industry</h1>

        <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Display Name *</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className={inputClass}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Portfolio Filter Category</label>
              <select
                value={editing.filter_category}
                onChange={(e) => setEditing({ ...editing, filter_category: e.target.value })}
                className={inputClass}
              >
                {INDUSTRY_FILTERS.filter((f) => f !== 'All Projects').map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <MediaUploadField
            label="Industry Card Visual *"
            bucket="website-assets"
            value={editing.visual_url}
            onChange={(url) => setEditing({ ...editing, visual_url: url })}
            accept="image/jpeg,image/png,image/webp,image/avif"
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

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={(e) => void handleSave(e, false)}
              className="min-h-[44px] px-5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] cursor-pointer"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] px-6 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Publish Industry'}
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
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Industries</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Manage industry cards shown on the Services page.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `industry-${Date.now()}`,
              name: '',
              filter_category: 'E-commerce',
              visual_url: '',
              visual_alt: '',
              description: '',
              published: false,
              sort_order: industries.length + 1,
            })
          }
          className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Industry</span>
        </button>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading industries...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {industries.map((ind) => (
            <div
              key={ind.id}
              className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={ind.visual_url}
                  alt={ind.name}
                  className="w-14 h-11 rounded-xl object-cover shrink-0 bg-[var(--bg-secondary)]"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold truncate">{ind.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    Filter: {ind.filter_category} · {ind.published ? 'Published' : 'Draft'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditing(ind)}
                  aria-label={`Edit ${ind.name}`}
                  className="min-h-[40px] px-3 rounded-xl border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(ind)}
                  aria-label={`Delete ${ind.name}`}
                  className="min-h-[40px] px-3 rounded-xl text-red-500 border border-[var(--border-subtle)] cursor-pointer"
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
        title="Delete Industry?"
        message={`This will permanently delete "${deleteTarget?.name}".`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
