import { useEffect, useMemo, useState } from 'react';
import { Check, Film, Search, X } from 'lucide-react';
import { adminListAllMedia, type MediaLibraryItem } from '../../lib/adminService';
import { formatBytes, type StudioBucket } from '../../lib/storage';

interface MediaLibraryModalProps {
  open: boolean;
  allowedTypes?: 'all' | 'image' | 'video';
  existingUrls?: string[];
  onSelect: (items: MediaLibraryItem[]) => void;
  onClose: () => void;
}

export function MediaLibraryModal({
  open,
  allowedTypes = 'all',
  existingUrls = [],
  onSelect,
  onClose,
}: MediaLibraryModalProps) {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [bucketFilter, setBucketFilter] = useState<'all' | StudioBucket>('all');
  const [selected, setSelected] = useState<Record<string, MediaLibraryItem>>({});

  useEffect(() => {
    if (!open) return;
    setSelected({});
    setLoading(true);
    setError('');
    adminListAllMedia()
      .then((rows) => setItems(rows))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load media library.'))
      .finally(() => setLoading(false));
  }, [open]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const isVideo = item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
      if (allowedTypes === 'image' && isVideo) return false;
      if (allowedTypes === 'video' && !isVideo) return false;
      if (bucketFilter !== 'all' && item.bucket !== bucketFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.path.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, allowedTypes, bucketFilter, search]);

  if (!open) return null;

  const toggleItem = (item: MediaLibraryItem) => {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[item.publicUrl]) {
        delete next[item.publicUrl];
      } else {
        next[item.publicUrl] = item;
      }
      return next;
    });
  };

  const selectedList = Object.values(selected);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Select from Media Library"
    >
      <div className="w-full max-w-4xl max-h-[85vh] flex flex-col rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold">Select from Media Library</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Reuse existing uploaded files without creating duplicate copies.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search filename..."
              className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
            />
          </div>
          <select
            value={bucketFilter}
            onChange={(e) => setBucketFilter(e.target.value as 'all' | StudioBucket)}
            className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
          >
            <option value="all">All Categories</option>
            <option value="project-images">Project Images</option>
            <option value="project-videos">Project Videos</option>
            <option value="website-assets">Website Assets</option>
          </select>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
          {loading ? (
            <p className="text-sm text-[var(--text-secondary)]">Loading media files...</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)] text-center py-10">
              No matching media files found.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map((item) => {
                const isVideo =
                  item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
                const alreadyInProject = existingUrls.includes(item.publicUrl);
                const isSelected = Boolean(selected[item.publicUrl]);
                return (
                  <button
                    key={`${item.bucket}-${item.path}`}
                    type="button"
                    disabled={alreadyInProject}
                    onClick={() => toggleItem(item)}
                    className={`relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      alreadyInProject
                        ? 'opacity-45 border-[var(--border-subtle)] cursor-not-allowed'
                        : isSelected
                          ? 'border-[#C9F36B] ring-2 ring-[#C9F36B]'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-[var(--bg-secondary)] relative flex items-center justify-center">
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
                          className="w-full h-full object-cover"
                        />
                      )}
                      {isVideo && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] inline-flex items-center gap-1">
                          <Film className="w-3 h-3 text-[#C9F36B]" />
                          Video
                        </span>
                      )}
                      {isSelected && (
                        <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#C9F36B] text-[#111318] flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                      {alreadyInProject && (
                        <span className="absolute inset-x-0 bottom-0 bg-black/75 text-white text-[10px] text-center py-0.5">
                          Already in gallery
                        </span>
                      )}
                    </div>
                    <div className="p-2 bg-[var(--bg-page)]">
                      <p className="text-[11px] font-medium truncate">{item.name}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">
                        {formatBytes(item.size)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <span className="text-xs text-[var(--text-secondary)]">
            {selectedList.length} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 rounded-xl text-xs font-medium border border-[var(--border-strong)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={selectedList.length === 0}
              onClick={() => {
                onSelect(selectedList);
                onClose();
              }}
              className="min-h-[40px] px-4 rounded-xl text-xs font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] disabled:opacity-40 cursor-pointer"
            >
              Add Selected ({selectedList.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
