import { useEffect, useMemo, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Edit3,
  Film,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  adminDeleteMedia,
  adminFetchAllProjects,
  adminListBucketMedia,
  adminRenameMedia,
  getMediaUsageMap,
  type AdminProjectRecord,
  type MediaLibraryItem,
} from '../../../lib/adminService';
import { BUCKET_RULES, formatBytes, uploadStudioMedia, type StudioBucket } from '../../../lib/storage';
import { ConfirmDialog, StatusBanner } from '../../../components/admin/AdminShared';

const BUCKETS: Array<{ id: StudioBucket; label: string; accept: string; limitText: string }> = [
  {
    id: 'project-images',
    label: 'Project Images',
    accept: 'image/jpeg,image/png,image/webp,image/avif',
    limitText: `Max ${BUCKET_RULES['project-images'].maxMb} MB per image`,
  },
  {
    id: 'project-videos',
    label: 'Project Videos',
    accept: 'video/mp4,video/webm,video/quicktime',
    limitText: `Max ${BUCKET_RULES['project-videos'].maxMb} MB per video (TUS resumable > 6 MB)`,
  },
  {
    id: 'website-assets',
    label: 'Website Assets',
    accept: 'image/jpeg,image/png,image/webp,image/svg+xml,image/avif',
    limitText: `Max ${BUCKET_RULES['website-assets'].maxMb} MB per asset`,
  },
];

interface UploadQueueItem {
  id: string;
  file: File;
  name: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

export function MediaModule() {
  const [bucket, setBucket] = useState<StudioBucket>('project-images');
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadQueue, setUploadQueue] = useState<UploadQueueItem[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'image' | 'video'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [copiedUrl, setCopiedUrl] = useState('');
  const [previewItem, setPreviewItem] = useState<MediaLibraryItem | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [renaming, setRenaming] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<MediaLibraryItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const loadData = async (targetBucket: StudioBucket) => {
    setLoading(true);
    try {
      const [mediaRows, projRows] = await Promise.all([
        adminListBucketMedia(targetBucket),
        adminFetchAllProjects(),
      ]);
      setItems(mediaRows);
      setProjects(projRows);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load media library.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData(bucket);
  }, [bucket]);

  const usageMap = useMemo(() => getMediaUsageMap(projects), [projects]);

  const runUploads = async (files: File[]) => {
    if (files.length === 0) return;

    const initialEntries: UploadQueueItem[] = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      file,
      name: file.name,
      progress: 0,
      status: 'uploading',
    }));
    setUploadQueue((prev) => [...initialEntries, ...prev]);

    // Controlled concurrency (2 files at a time)
    let cursor = 0;
    const worker = async () => {
      while (cursor < initialEntries.length) {
        const entry = initialEntries[cursor++];
        try {
          await uploadStudioMedia(bucket, entry.file, 'uploads', (pct) => {
            setUploadQueue((prev) =>
              prev.map((q) => (q.id === entry.id ? { ...q, progress: pct } : q))
            );
          });
          setUploadQueue((prev) =>
            prev.map((q) => (q.id === entry.id ? { ...q, status: 'success', progress: 100 } : q))
          );
        } catch (err) {
          setUploadQueue((prev) =>
            prev.map((q) =>
              q.id === entry.id
                ? {
                    ...q,
                    status: 'error',
                    error: err instanceof Error ? err.message : 'Upload failed.',
                  }
                : q
            )
          );
        }
      }
    };

    await Promise.all([worker(), worker()]);
    await loadData(bucket);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    void runUploads(files);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const files = Array.from(e.dataTransfer.files ?? []);
    void runUploads(files);
  };

  const handleRetryUpload = async (entry: UploadQueueItem) => {
    setUploadQueue((prev) =>
      prev.map((q) =>
        q.id === entry.id ? { ...q, status: 'uploading', progress: 0, error: undefined } : q
      )
    );
    try {
      await uploadStudioMedia(bucket, entry.file, 'uploads', (pct) => {
        setUploadQueue((prev) =>
          prev.map((q) => (q.id === entry.id ? { ...q, progress: pct } : q))
        );
      });
      setUploadQueue((prev) =>
        prev.map((q) => (q.id === entry.id ? { ...q, status: 'success', progress: 100 } : q))
      );
      await loadData(bucket);
    } catch (err) {
      setUploadQueue((prev) =>
        prev.map((q) =>
          q.id === entry.id
            ? { ...q, status: 'error', error: err instanceof Error ? err.message : 'Retry failed.' }
            : q
        )
      );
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

  const handleRename = async () => {
    if (!previewItem || !renameValue.trim()) return;
    setRenaming(true);
    try {
      await adminRenameMedia(previewItem.bucket, previewItem.path, renameValue);
      setBanner({ type: 'success', message: 'File renamed in storage.' });
      setPreviewItem(null);
      await loadData(bucket);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to rename file.',
      });
    } finally {
      setRenaming(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const usedBy = usageMap[deleteTarget.publicUrl] ?? [];
    if (usedBy.length > 0) {
      setBanner({
        type: 'error',
        message: `Cannot delete "${deleteTarget.name}" while used by: ${usedBy.map((u) => u.title).join(', ')}.`,
      });
      setDeleteTarget(null);
      return;
    }

    setDeleting(true);
    try {
      await adminDeleteMedia(deleteTarget.bucket, deleteTarget.path);
      setDeleteTarget(null);
      setPreviewItem(null);
      setBanner({ type: 'success', message: 'Unused file permanently deleted from storage.' });
      await loadData(bucket);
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
    const list = items.filter((item) => {
      const isVideo = item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
      if (typeFilter === 'image' && isVideo) return false;
      if (typeFilter === 'video' && !isVideo) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.path.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    return sortOrder === 'newest' ? list : [...list].reverse();
  }, [items, search, typeFilter, sortOrder]);

  const activeBucketMeta = BUCKETS.find((b) => b.id === bucket)!;
  const anyUploading = uploadQueue.some((q) => q.status === 'uploading');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Media Library</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Centralized asset storage. Reuse images and videos across projects without duplicate uploads.
          </p>
        </div>

        <label className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer">
          {anyUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{anyUploading ? 'Uploading...' : 'Upload Files'}</span>
          <input
            type="file"
            multiple
            accept={activeBucketMeta.accept}
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {/* Category Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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
        <span className="text-xs font-medium text-[var(--text-secondary)]">
          {activeBucketMeta.limitText}
        </span>
      </div>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingOver(true);
        }}
        onDragLeave={() => setIsDraggingOver(false)}
        onDrop={handleDrop}
        className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
          isDraggingOver
            ? 'border-[#C9F36B] bg-[#C9F36B]/10'
            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30'
        }`}
      >
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          Drag and drop multiple files here to upload to <strong>{activeBucketMeta.label}</strong> (
          {activeBucketMeta.limitText}).
        </p>
      </div>

      {/* Upload Progress Queue */}
      {uploadQueue.length > 0 && (
        <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Upload Queue
            </span>
            {!anyUploading && (
              <button
                type="button"
                onClick={() => setUploadQueue([])}
                className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          {uploadQueue.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs gap-2">
                <span className="truncate font-medium">{entry.name}</span>
                {entry.status === 'uploading' && (
                  <span className="font-mono text-[var(--text-secondary)]">{entry.progress}%</span>
                )}
                {entry.status === 'success' && (
                  <span className="text-[#7EB814] dark:text-[#C9F36B] font-semibold">Uploaded</span>
                )}
                {entry.status === 'error' && (
                  <button
                    type="button"
                    onClick={() => void handleRetryUpload(entry)}
                    className="inline-flex items-center gap-1 text-red-500 font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Retry
                  </button>
                )}
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    entry.status === 'error' ? 'bg-red-500' : 'bg-[#C9F36B]'
                  }`}
                  style={{ width: `${entry.status === 'error' ? 100 : entry.progress}%` }}
                />
              </div>
              {entry.error && <p className="text-[11px] text-red-500">{entry.error}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Search, Filter & Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files by filename..."
            className="w-full min-h-[42px] pl-10 pr-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'all' | 'image' | 'video')}
          className="min-h-[42px] px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        >
          <option value="all">All Types</option>
          <option value="image">Images Only</option>
          <option value="video">Videos Only</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
          className="min-h-[42px] px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading media files...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl p-8 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 text-center text-sm text-[var(--text-secondary)]">
          No files in {activeBucketMeta.label} matching your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const isVideo =
              item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
            const usedBy = usageMap[item.publicUrl] ?? [];
            return (
              <div
                key={`${item.bucket}-${item.path}`}
                className="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    setPreviewItem(item);
                    setRenameValue(item.name);
                  }}
                  className="aspect-[4/3] bg-[var(--bg-secondary)] relative overflow-hidden cursor-pointer group"
                >
                  {isVideo ? (
                    <video
                      src={`${item.publicUrl}#t=0.1`}
                      preload="metadata"
                      muted
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.publicUrl}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  {isVideo && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/75 text-white text-[10px] inline-flex items-center gap-1">
                      <Film className="w-3 h-3 text-[#C9F36B]" />
                      Video
                    </span>
                  )}
                  <span
                    className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      usedBy.length > 0
                        ? 'bg-[#C9F36B] text-[#111318]'
                        : 'bg-black/70 text-white'
                    }`}
                  >
                    {usedBy.length > 0
                      ? `${usedBy.length} ${usedBy.length === 1 ? 'project' : 'projects'}`
                      : 'Unused'}
                  </span>
                </button>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      {item.mimeType || (isVideo ? 'video' : 'image')} · {formatBytes(item.size)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopy(item.publicUrl)}
                      className="flex-1 min-h-[34px] px-2.5 rounded-lg inline-flex items-center justify-center gap-1 text-[11px] font-medium border border-[var(--border-subtle)] cursor-pointer"
                    >
                      {copiedUrl === item.publicUrl ? (
                        <Check className="w-3 h-3 text-[#7EB814] dark:text-[#C9F36B]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedUrl === item.publicUrl ? 'Copied' : 'Copy URL'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.name}`}
                      className="min-h-[34px] px-2.5 rounded-lg inline-flex items-center justify-center text-red-500 border border-[var(--border-subtle)] hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview & Details Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full max-w-2xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <p className="font-semibold text-sm truncate">{previewItem.name}</p>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="rounded-2xl overflow-hidden bg-black/90 flex items-center justify-center max-h-[340px]">
                {previewItem.bucket === 'project-videos' ||
                previewItem.mimeType.startsWith('video/') ? (
                  <video
                    src={previewItem.publicUrl}
                    controls
                    playsInline
                    className="max-h-[340px] w-auto max-w-full"
                  />
                ) : (
                  <img
                    src={previewItem.publicUrl}
                    alt={previewItem.name}
                    className="max-h-[340px] w-auto max-w-full object-contain"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[var(--text-secondary)]">Category:</span>{' '}
                  <span className="font-medium">{previewItem.bucket}</span>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">Size:</span>{' '}
                  <span className="font-medium">{formatBytes(previewItem.size)}</span>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">Type:</span>{' '}
                  <span className="font-medium">{previewItem.mimeType || '—'}</span>
                </div>
              </div>

              {/* Project Usage */}
              <div className="rounded-xl p-3.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Project Usage
                </p>
                {(usageMap[previewItem.publicUrl] ?? []).length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">
                    Not currently referenced by any project. Safe to delete.
                  </p>
                ) : (
                  <ul className="space-y-1 text-xs">
                    {(usageMap[previewItem.publicUrl] ?? []).map((proj) => (
                      <li key={proj.id} className="flex items-center justify-between">
                        <span className="font-medium">{proj.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            proj.published
                              ? 'bg-[#C9F36B] text-[#111318]'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {proj.published ? 'Published' : 'Draft'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Rename File */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  aria-label="Rename file"
                  className="flex-1 min-h-[40px] px-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
                />
                <button
                  type="button"
                  disabled={renaming || renameValue === previewItem.name}
                  onClick={() => void handleRename()}
                  className="min-h-[40px] px-3.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-semibold border border-[var(--border-strong)] disabled:opacity-40 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{renaming ? 'Renaming...' : 'Rename'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Safe Deletion Confirm Dialog */}
      {deleteTarget && (usageMap[deleteTarget.publicUrl] ?? []).length > 0 ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold">Asset Is Currently In Use</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  &ldquo;{deleteTarget.name}&rdquo; is referenced by the following projects. Remove it from those projects first before deleting from storage:
                </p>
                <ul className="text-xs font-medium space-y-1 pt-1">
                  {(usageMap[deleteTarget.publicUrl] ?? []).map((p) => (
                    <li key={p.id}>
                      • {p.title} ({p.published ? 'Published' : 'Draft'})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[40px] px-4 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      ) : (
        <ConfirmDialog
          open={Boolean(deleteTarget)}
          title="Delete Unused File?"
          message={`Permanently delete "${deleteTarget?.name}" from ${deleteTarget?.bucket}?`}
          loading={deleting}
          onConfirm={() => void handleDelete()}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
