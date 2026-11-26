import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { Upload, Search, Copy, Trash2, Loader2, Check } from 'lucide-react';
import {
  adminDeleteMedia,
  adminListBucketMedia,
  type MediaLibraryItem,
} from '../../../lib/adminService';
import { uploadStudioMedia, type StudioBucket } from '../../../lib/storage';
import { ConfirmDialog, StatusBanner } from '../../../components/admin/AdminShared';

const BUCKETS: Array<{ id: StudioBucket; label: string; accept: string }> = [
  {
    id: 'project-images',
    label: 'Project Images (5 MB)',
    accept: 'image/jpeg,image/png,image/webp,image/avif',
  },
  {
    id: 'project-videos',
    label: 'Project Videos (50 MB)',
    accept: 'video/mp4,video/webm,video/quicktime',
  },
  {
    id: 'website-assets',
    label: 'Website Assets (5 MB)',
    accept: 'image/jpeg,image/png,image/webp,image/svg+xml,image/avif',
  },
];

export function MediaModule() {
  const [bucket, setBucket] = useState<StudioBucket>('project-images');
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedUrl, setCopiedUrl] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<MediaLibraryItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const loadMedia = async (targetBucket: StudioBucket) => {
    setLoading(true);
    try {
      setItems(await adminListBucketMedia(targetBucket));
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load media.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMedia(bucket);
  }, [bucket]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadStudioMedia(bucket, file);
      setBanner({ type: 'success', message: `Uploaded ${file.name} to ${bucket}.` });
      await loadMedia(bucket);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Upload failed.',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(''), 2000);
    } catch {
      setBanner({ type: 'error', message: 'Could not copy URL to clipboard.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteMedia(deleteTarget.bucket, deleteTarget.path);
      setDeleteTarget(null);
      setBanner({ type: 'success', message: 'File deleted from storage.' });
      await loadMedia(bucket);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.name.toLowerCase().includes(q));
  }, [items, search]);

  const activeBucketMeta = BUCKETS.find((b) => b.id === bucket)!;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Media Library</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Upload, preview, search, reuse URLs, and manage studio files.
          </p>
        </div>

        <label className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
          <input
            type="file"
            accept={activeBucketMeta.accept}
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {/* Bucket Switcher */}
      <div className="flex flex-wrap gap-2">
        {BUCKETS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setBucket(b.id)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer ${
              bucket === b.id
                ? 'bg-[#C9F36B] text-[#111318] border-[#C9F36B] font-semibold'
                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files by name..."
          className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        />
      </div>

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading media files...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl p-8 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 text-center text-sm text-[var(--text-secondary)]">
          No files in {bucket} yet. Tap &ldquo;Upload File&rdquo; to upload from your phone.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.path}
              className="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col"
            >
              <div className="aspect-[4/3] bg-[var(--bg-secondary)] overflow-hidden">
                {bucket === 'project-videos' ? (
                  <video src={item.publicUrl} controls className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={item.publicUrl}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {item.size ? `${(item.size / (1024 * 1024)).toFixed(2)} MB` : 'Uploaded'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(item.publicUrl)}
                    className="flex-1 min-h-[38px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                  >
                    {copiedUrl === item.publicUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Delete ${item.name}`}
                    className="min-h-[38px] px-3 rounded-xl text-red-500 border border-[var(--border-subtle)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media File?"
        message={`This will permanently remove "${deleteTarget?.name}" from Supabase Storage.`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
