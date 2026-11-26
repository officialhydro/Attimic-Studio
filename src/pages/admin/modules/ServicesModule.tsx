import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import {
  adminDeleteService,
  adminFetchAllServices,
  adminToggleServicePublish,
  adminUpdateServiceOrder,
  adminUpsertService,
  type AdminServiceRecord,
} from '../../../lib/adminService';
import { ConfirmDialog, MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';

export function ServicesModule() {
  const [services, setServices] = useState<AdminServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminServiceRecord | null>(null);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminServiceRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const loadServices = async () => {
    setLoading(true);
    try {
      setServices(await adminFetchAllServices());
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load services.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  const openEditor = (svc: AdminServiceRecord) => {
    setEditing(svc);
    setDeliverablesText(svc.deliverables.join('\n'));
  };

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    if (!editing || !editing.title.trim() || !editing.visual_url.trim()) {
      setBanner({ type: 'error', message: 'Title and Visual URL are required.' });
      return;
    }
    setSaving(true);
    try {
      await adminUpsertService({
        ...editing,
        id: editing.id.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        deliverables: deliverablesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        published: publishState,
      });
      setBanner({ type: 'success', message: 'Service saved.' });
      setEditing(null);
      await loadServices();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save service.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= services.length) return;
    const a = services[index];
    const b = services[target];
    try {
      await Promise.all([
        adminUpdateServiceOrder(a.id, b.sort_order),
        adminUpdateServiceOrder(b.id, a.sort_order),
      ]);
      await loadServices();
    } catch (err) {
      setBanner({ type: 'error', message: err instanceof Error ? err.message : 'Reorder failed.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteService(deleteTarget.id);
      setDeleteTarget(null);
      setBanner({ type: 'success', message: 'Service deleted.' });
      await loadServices();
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
          <span>Back to Services</span>
        </button>

        <h1 className="font-display text-2xl font-bold">Edit Service</h1>

        <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Number</label>
              <input
                type="text"
                value={editing.number}
                onChange={(e) => setEditing({ ...editing, number: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-medium">Service Title *</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Headline</label>
            <input
              type="text"
              value={editing.headline}
              onChange={(e) => setEditing({ ...editing, headline: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Short Description</label>
            <textarea
              rows={2}
              value={editing.short_description}
              onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Detailed Description</label>
            <textarea
              rows={3}
              value={editing.detailed_description}
              onChange={(e) => setEditing({ ...editing, detailed_description: e.target.value })}
              className={inputClass}
            />
          </div>

          <MediaUploadField
            label="Service Visual *"
            bucket="website-assets"
            value={editing.visual_url}
            onChange={(url) => setEditing({ ...editing, visual_url: url })}
            accept="image/jpeg,image/png,image/webp,image/avif"
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Deliverables (one per line)</label>
            <textarea
              rows={4}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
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
              {saving ? 'Saving...' : 'Publish Service'}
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
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Services</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Edit, enable/disable, or reorder your studio services.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            openEditor({
              id: `service-${Date.now()}`,
              number: `0${services.length + 1}`,
              title: '',
              headline: '',
              short_description: '',
              detailed_description: '',
              deliverables: [],
              visual_url: '',
              visual_alt: '',
              media_badge: 'Studio Service',
              published: false,
              sort_order: services.length + 1,
            })
          }
          className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading services...</p>
      ) : (
        <div className="space-y-3">
          {services.map((svc, idx) => (
            <div
              key={svc.id}
              className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#C9F36B] text-[#111318] shrink-0">
                  {svc.number}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold truncate">{svc.title}</h3>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {svc.published ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] truncate">{svc.headline}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => void handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="min-h-[40px] px-2.5 rounded-xl border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleMove(idx, 1)}
                  disabled={idx === services.length - 1}
                  aria-label="Move down"
                  className="min-h-[40px] px-2.5 rounded-xl border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await adminToggleServicePublish(svc.id, !svc.published);
                    await loadServices();
                  }}
                  className="min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  {svc.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{svc.published ? 'Disable' : 'Enable'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEditor(svc)}
                  className="min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(svc)}
                  aria-label={`Delete ${svc.title}`}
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
        title="Delete Service?"
        message={`This will permanently delete "${deleteTarget?.title}".`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
