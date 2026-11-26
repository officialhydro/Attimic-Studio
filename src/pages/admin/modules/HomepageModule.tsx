import { useEffect, useState, type FormEvent } from 'react';
import { adminFetchHomepage, adminSaveHomepage } from '../../../lib/adminService';
import { DEFAULT_HOMEPAGE_CONTENT, type HomepageContentData } from '../../../lib/contentService';
import { MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';

export function HomepageModule() {
  const [form, setForm] = useState<HomepageContentData>(DEFAULT_HOMEPAGE_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  useEffect(() => {
    adminFetchHomepage()
      .then((res) => setForm(res.data))
      .catch((err) =>
        setBanner({
          type: 'error',
          message: err instanceof Error ? err.message : 'Failed to load homepage content.',
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveHomepage(form, publishState);
      setBanner({
        type: 'success',
        message: publishState
          ? 'Homepage updated and published to live site.'
          : 'Homepage saved as draft.',
      });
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
    return <p className="text-sm text-[var(--text-secondary)]">Loading homepage content...</p>;
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Homepage Management</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Edit hero headlines, descriptions, CTAs, background media, and philosophy.
        </p>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Hero Badge</label>
          <input
            type="text"
            value={form.heroBadge}
            onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Hero Headline</label>
          <input
            type="text"
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Hero Description</label>
          <textarea
            rows={3}
            value={form.heroDescription}
            onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Primary CTA Text</label>
            <input
              type="text"
              value={form.heroPrimaryCtaLabel}
              onChange={(e) => setForm({ ...form, heroPrimaryCtaLabel: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Secondary CTA Text</label>
            <input
              type="text"
              value={form.heroSecondaryCtaLabel}
              onChange={(e) => setForm({ ...form, heroSecondaryCtaLabel: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <MediaUploadField
          label="Hero Background Image"
          bucket="website-assets"
          value={form.heroImageUrl}
          onChange={(url) => setForm({ ...form, heroImageUrl: url })}
          accept="image/jpeg,image/png,image/webp,image/avif"
        />

        <MediaUploadField
          label="Optional Hero Background Video"
          bucket="project-videos"
          value={form.heroVideoUrl}
          onChange={(url) => setForm({ ...form, heroVideoUrl: url })}
          accept="video/mp4,video/webm,video/quicktime"
          isVideo
          helperText="Leave empty to display the Hero Background Image."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Philosophy Heading</label>
            <input
              type="text"
              value={form.philosophyHeading}
              onChange={(e) => setForm({ ...form, philosophyHeading: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Philosophy Lime Accent Text</label>
            <input
              type="text"
              value={form.philosophyAccentText}
              onChange={(e) => setForm({ ...form, philosophyAccentText: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Philosophy Description</label>
          <textarea
            rows={3}
            value={form.philosophyDescription}
            onChange={(e) => setForm({ ...form, philosophyDescription: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Final CTA Headline</label>
            <input
              type="text"
              value={form.finalCtaHeadline}
              onChange={(e) => setForm({ ...form, finalCtaHeadline: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Final CTA Button Text</label>
            <input
              type="text"
              value={form.finalCtaLabel}
              onChange={(e) => setForm({ ...form, finalCtaLabel: e.target.value })}
              className={inputClass}
            />
          </div>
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
            {saving ? 'Publishing...' : 'Publish Homepage'}
          </button>
        </div>
      </form>
    </div>
  );
}
