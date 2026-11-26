import { useEffect, useState, type FormEvent } from 'react';
import { adminFetchAbout, adminSaveAbout } from '../../../lib/adminService';
import { DEFAULT_ABOUT_CONTENT, type AboutContentData } from '../../../lib/contentService';
import { MediaUploadField, StatusBanner } from '../../../components/admin/AdminShared';

export function AboutModule() {
  const [form, setForm] = useState<AboutContentData>(DEFAULT_ABOUT_CONTENT);
  const [paragraphsText, setParagraphsText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  useEffect(() => {
    adminFetchAbout()
      .then((res) => {
        setForm(res.data);
        setParagraphsText(res.data.whoWeAreParagraphs.join('\n\n'));
      })
      .catch((err) =>
        setBanner({
          type: 'error',
          message: err instanceof Error ? err.message : 'Failed to load About content.',
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next: AboutContentData = {
        ...form,
        whoWeAreParagraphs: paragraphsText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean),
      };
      await adminSaveAbout(next, publishState);
      setBanner({
        type: 'success',
        message: publishState
          ? 'About page updated and published.'
          : 'About page saved as draft.',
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
    return <p className="text-sm text-[var(--text-secondary)]">Loading About content...</p>;
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">About Page Management</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Edit About page headings, descriptions, studio image, and philosophy.
        </p>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Hero Label</label>
          <input
            type="text"
            value={form.heroLabel}
            onChange={(e) => setForm({ ...form, heroLabel: e.target.value })}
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

        <MediaUploadField
          label="Studio Hero Image"
          bucket="website-assets"
          value={form.heroImageUrl}
          onChange={(url) => setForm({ ...form, heroImageUrl: url })}
          accept="image/jpeg,image/png,image/webp,image/avif"
        />

        <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <label className="block text-sm font-medium">Who We Are Heading</label>
          <input
            type="text"
            value={form.whoWeAreHeading}
            onChange={(e) => setForm({ ...form, whoWeAreHeading: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">
            Who We Are Paragraphs (separate with blank line)
          </label>
          <textarea
            rows={6}
            value={paragraphsText}
            onChange={(e) => setParagraphsText(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <label className="block text-sm font-medium">Philosophy Headline</label>
          <input
            type="text"
            value={form.philosophyHeading}
            onChange={(e) => setForm({ ...form, philosophyHeading: e.target.value })}
            className={inputClass}
          />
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

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Final CTA Headline</label>
          <input
            type="text"
            value={form.finalCtaHeadline}
            onChange={(e) => setForm({ ...form, finalCtaHeadline: e.target.value })}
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
            {saving ? 'Publishing...' : 'Publish About Page'}
          </button>
        </div>
      </form>
    </div>
  );
}
