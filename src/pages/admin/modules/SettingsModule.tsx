import { useEffect, useState, type FormEvent } from 'react';
import { adminFetchSettings, adminSaveSettings } from '../../../lib/adminService';
import { DEFAULT_WEBSITE_SETTINGS, type WebsiteSettingsData } from '../../../lib/contentService';
import { MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';

export function SettingsModule() {
  const [form, setForm] = useState<WebsiteSettingsData>(DEFAULT_WEBSITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  useEffect(() => {
    adminFetchSettings()
      .then((res) => setForm(res.data))
      .catch((err) =>
        setBanner({
          type: 'error',
          message: err instanceof Error ? err.message : 'Failed to load settings.',
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveSettings(form, true);
      setBanner({ type: 'success', message: 'Website settings saved and published.' });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]';

  if (loading) {
    return <p className="text-sm text-[var(--text-secondary)]">Loading website settings...</p>;
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Website Settings</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage contact email, social links, logo, favicon, and SEO metadata.
        </p>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Brand Name</label>
            <input
              type="text"
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Business Name</label>
            <input
              type="text"
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Footer Tagline</label>
          <textarea
            rows={2}
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Official Contact Email</label>
          <input
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className={inputClass}
          />
          <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isPlaceholderEmail}
              onChange={(e) => setForm({ ...form, isPlaceholderEmail: e.target.checked })}
            />
            <span>Mark as placeholder email</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Instagram URL</label>
            <input
              type="url"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              placeholder="https://instagram.com/..."
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Behance URL</label>
            <input
              type="url"
              value={form.behanceUrl}
              onChange={(e) => setForm({ ...form, behanceUrl: e.target.value })}
              placeholder="https://behance.net/..."
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/..."
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
          <MediaUploadField
            label="Custom Logo (optional)"
            bucket="website-assets"
            value={form.logoUrl}
            onChange={(url) => setForm({ ...form, logoUrl: url })}
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            helperText="Leave empty to use default ATTIMIC mark."
          />
          <MediaUploadField
            label="Favicon (optional)"
            bucket="website-assets"
            value={form.faviconUrl}
            onChange={(url) => setForm({ ...form, faviconUrl: url })}
            accept="image/png,image/svg+xml,image/webp"
          />
        </div>

        <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Basic SEO
          </p>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Default SEO Title</label>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Default Meta Description</label>
            <textarea
              rows={3}
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
              className={inputClass}
            />
          </div>
          <MediaUploadField
            label="Default Open Graph Image"
            bucket="website-assets"
            value={form.seoOgImageUrl}
            onChange={(url) => setForm({ ...form, seoOgImageUrl: url })}
            accept="image/jpeg,image/png,image/webp"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] px-6 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Website Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
