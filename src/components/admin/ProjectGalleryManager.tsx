import { useState, type ChangeEvent, type DragEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Film,
  FolderOpen,
  GripVertical,
  Image as ImageIcon,
  Loader2,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { BUCKET_RULES, uploadStudioMedia, type StudioBucket } from '../../lib/storage';
import type { MediaLibraryItem } from '../../lib/adminService';
import { ConfirmDialog } from './AdminShared';
import { MediaLibraryModal } from './MediaLibraryModal';
import type { GalleryAsset } from '../../types';

interface ProjectGalleryManagerProps {
  projectId: string;
  projectTitle: string;
  gallery: GalleryAsset[];
  heroUrl: string;
  onChange: (nextGallery: GalleryAsset[], nextHeroUrl: string, nextHeroAlt: string) => void;
}

export function ProjectGalleryManager({
  projectId,
  projectTitle,
  gallery,
  heroUrl,
  onChange,
}: ProjectGalleryManagerProps) {
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [replacingIdx, setReplacingIdx] = useState<number | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [manualUrl, setManualUrl] = useState('');
  const [manualType, setManualType] = useState<'image' | 'video'>('image');
  const [libraryOpen, setLibraryOpen] = useState(false);

  const folder = `projects/${projectId || 'general'}`;

  const commitGallery = (next: GalleryAsset[], preferredHeroUrl = heroUrl) => {
    // Deduplicate by URL
    const seen = new Set<string>();
    const deduped = next.filter((item) => {
      const clean = item.url.trim();
      if (!clean || seen.has(clean)) return false;
      seen.add(clean);
      return true;
    });

    // Ensure an image is always first as the hero
    let heroIdx = deduped.findIndex((g) => g.type === 'image' && g.url === preferredHeroUrl);
    if (heroIdx === -1) {
      heroIdx = deduped.findIndex((g) => g.type === 'image');
    }

    if (heroIdx > 0) {
      const [heroItem] = deduped.splice(heroIdx, 1);
      deduped.unshift(heroItem);
    }

    const activeHero = deduped[0]?.type === 'image' ? deduped[0] : undefined;
    onChange(deduped, activeHero?.url || '', activeHero?.alt || projectTitle);
  };

  const handleBatchUpload = async (e: ChangeEvent<HTMLInputElement>, mode: 'mixed' | 'images' | 'videos') => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;

    setErrorMsg('');
    setUploadProgress({ current: 0, total: files.length });

    const added: GalleryAsset[] = [];
    const errors: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadProgress({ current: i + 1, total: files.length });

      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');

      if (mode === 'images' && !isImage) {
        errors.push(`${file.name}: expected an image file.`);
        continue;
      }
      if (mode === 'videos' && !isVideo) {
        errors.push(`${file.name}: expected a video file.`);
        continue;
      }
      if (!isImage && !isVideo) {
        errors.push(`${file.name}: unsupported file type.`);
        continue;
      }

      const bucket: StudioBucket = isVideo ? 'project-videos' : 'project-images';
      try {
        const { publicUrl } = await uploadStudioMedia(bucket, file, folder);
        if (gallery.some((g) => g.url === publicUrl) || added.some((g) => g.url === publicUrl)) {
          errors.push(`${file.name}: duplicate asset skipped.`);
          continue;
        }
        added.push({
          type: isVideo ? 'video' : 'image',
          url: publicUrl,
          alt: projectTitle ? `${projectTitle} — ${file.name.replace(/\.[^.]+$/, '')}` : file.name,
        });
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'Upload failed'}`);
      }
    }

    setUploadProgress(null);
    if (errors.length > 0) {
      setErrorMsg(errors.join(' '));
    }
    if (added.length > 0) {
      commitGallery([...gallery, ...added]);
    }
  };

  const handleReplaceAsset = async (idx: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const existing = gallery[idx];
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isImage && !isVideo) {
      setErrorMsg('Unsupported file type for replacement.');
      return;
    }
    if (idx === 0 && isVideo) {
      setErrorMsg('The hero position (first item) must be an image, not a video.');
      return;
    }

    setReplacingIdx(idx);
    setErrorMsg('');
    try {
      const bucket: StudioBucket = isVideo ? 'project-videos' : 'project-images';
      const { publicUrl } = await uploadStudioMedia(bucket, file, folder);
      const next = [...gallery];
      next[idx] = {
        ...existing,
        type: isVideo ? 'video' : 'image',
        url: publicUrl,
      };
      commitGallery(next, idx === 0 ? publicUrl : heroUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to replace asset.');
    } finally {
      setReplacingIdx(null);
    }
  };

  const handleSetHero = (idx: number) => {
    const target = gallery[idx];
    if (!target || target.type !== 'image') {
      setErrorMsg('Only an image asset can be selected as the hero image.');
      return;
    }
    setErrorMsg('');
    commitGallery(gallery, target.url);
  };

  const moveItem = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= gallery.length || fromIdx === toIdx) return;
    if (toIdx === 0 && gallery[fromIdx]?.type === 'video') {
      setErrorMsg('A video cannot be placed in the hero (first) position. Select an image as hero.');
      return;
    }
    setErrorMsg('');
    const next = [...gallery];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    commitGallery(next, next[0]?.type === 'image' ? next[0].url : heroUrl);
  };

  const handleDrop = (targetIdx: number, e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === targetIdx) {
      setDragIndex(null);
      return;
    }
    moveItem(dragIndex, targetIdx);
    setDragIndex(null);
  };

  const handleAddManualUrl = () => {
    const clean = manualUrl.trim();
    if (!clean) return;
    if (gallery.some((g) => g.url === clean)) {
      setErrorMsg('This media URL is already in the gallery.');
      return;
    }
    setErrorMsg('');
    commitGallery([
      ...gallery,
      {
        type: manualType,
        url: clean,
        alt: projectTitle || 'Project media asset',
      },
    ]);
    setManualUrl('');
  };

  const handleConfirmDelete = () => {
    if (deleteIndex === null) return;
    const next = gallery.filter((_, i) => i !== deleteIndex);
    commitGallery(next);
    setDeleteIndex(null);
  };

  const handleSelectFromLibrary = (selected: MediaLibraryItem[]) => {
    const added: GalleryAsset[] = selected.map((item) => {
      const isVideo = item.bucket === 'project-videos' || item.mimeType.startsWith('video/');
      return {
        type: isVideo ? 'video' : 'image',
        url: item.publicUrl,
        alt: projectTitle ? `${projectTitle} — ${item.name}` : item.name,
      };
    });
    if (added.length > 0) {
      setErrorMsg('');
      commitGallery([...gallery, ...added]);
    }
  };

  return (
    <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
            PROJECT MEDIA GALLERY
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            First image is the Hero Image. Images up to {BUCKET_RULES['project-images'].maxMb} MB · Videos up to {BUCKET_RULES['project-videos'].maxMb} MB.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          {gallery.length} {gallery.length === 1 ? 'asset' : 'assets'}
        </span>
      </div>

      {/* Upload & Reuse Controls */}
      <div className="flex flex-wrap gap-2">
        <label className="min-h-[40px] px-3.5 py-2 rounded-xl inline-flex items-center gap-2 text-xs font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer hover:opacity-90">
          {uploadProgress ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          <span>
            {uploadProgress
              ? `Uploading ${uploadProgress.current} of ${uploadProgress.total}...`
              : 'Upload Images & Videos'}
          </span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime"
            onChange={(e) => void handleBatchUpload(e, 'mixed')}
            disabled={Boolean(uploadProgress)}
            className="hidden"
          />
        </label>

        <button
          type="button"
          onClick={() => setLibraryOpen(true)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl inline-flex items-center gap-2 text-xs font-semibold border border-[#C9F36B]/60 bg-[#C9F36B]/15 text-[var(--text-primary)] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>Select from Media Library</span>
        </button>

        <label className="min-h-[40px] px-3.5 py-2 rounded-xl inline-flex items-center gap-2 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] cursor-pointer hover:border-[var(--text-primary)]">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Add Multiple Images</span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => void handleBatchUpload(e, 'images')}
            disabled={Boolean(uploadProgress)}
            className="hidden"
          />
        </label>

        <label className="min-h-[40px] px-3.5 py-2 rounded-xl inline-flex items-center gap-2 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] cursor-pointer hover:border-[var(--text-primary)]">
          <Film className="w-3.5 h-3.5" />
          <span>Add Multiple Videos</span>
          <input
            type="file"
            multiple
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => void handleBatchUpload(e, 'videos')}
            disabled={Boolean(uploadProgress)}
            className="hidden"
          />
        </label>
      </div>

      {/* Add by URL */}
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          value={manualType}
          onChange={(e) => setManualType(e.target.value as 'image' | 'video')}
          className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-medium"
        >
          <option value="image">Image URL</option>
          <option value="video">Video URL</option>
        </select>
        <input
          type="text"
          value={manualUrl}
          onChange={(e) => setManualUrl(e.target.value)}
          placeholder="Or paste media URL (/images/... or https://...)"
          className="flex-1 min-h-[40px] px-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
        />
        <button
          type="button"
          onClick={handleAddManualUrl}
          className="min-h-[40px] px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add URL</span>
        </button>
      </div>

      {errorMsg && (
        <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
          {errorMsg}
        </p>
      )}

      {/* Gallery Items List */}
      {gallery.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-secondary)]">
          No media assets yet. Upload images or videos above to build this project&apos;s gallery.
        </div>
      ) : (
        <div className="space-y-2.5">
          {gallery.map((asset, idx) => {
            const isHero = idx === 0 && asset.type === 'image';
            return (
              <div
                key={`${asset.url}-${idx}`}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(idx, e)}
                onDragEnd={() => setDragIndex(null)}
                className={`rounded-xl p-3 bg-[var(--bg-surface)] border flex flex-col sm:flex-row gap-3 items-start sm:items-center transition-colors ${
                  isHero
                    ? 'border-[#C9F36B]'
                    : dragIndex === idx
                      ? 'border-[var(--text-primary)] opacity-60'
                      : 'border-[var(--border-subtle)]'
                }`}
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <GripVertical
                    className="w-4 h-4 text-[var(--text-secondary)] cursor-grab shrink-0"
                    aria-hidden="true"
                  />
                  <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shrink-0">
                    {asset.type === 'video' ? (
                      <video
                        src={`${asset.url}#t=0.1`}
                        poster={asset.thumbnailUrl}
                        preload="metadata"
                        muted
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={asset.url}
                        alt={asset.alt}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-black/70 text-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="flex-1 min-w-0 w-full space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                      {asset.type}
                    </span>
                    {isHero && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#C9F36B] text-[#111318]">
                        Hero Image
                      </span>
                    )}
                    <span className="text-[11px] text-[var(--text-secondary)] truncate max-w-[220px]">
                      {asset.url}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={asset.alt}
                      onChange={(e) => {
                        const next = [...gallery];
                        next[idx] = { ...asset, alt: e.target.value };
                        commitGallery(next);
                      }}
                      placeholder="Alt text (accessibility)"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
                    />
                    {asset.type === 'video' && (
                      <input
                        type="text"
                        value={asset.thumbnailUrl || ''}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = { ...asset, thumbnailUrl: e.target.value };
                          commitGallery(next);
                        }}
                        placeholder="Optional video poster image URL"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
                      />
                    )}
                  </div>
                </div>

                {/* Per-item Actions */}
                <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                  {asset.type === 'image' && !isHero && (
                    <button
                      type="button"
                      onClick={() => handleSetHero(idx)}
                      title="Set as Hero Image"
                      className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1 text-[11px] font-semibold border border-[var(--border-subtle)] hover:border-[#C9F36B] hover:bg-[#C9F36B]/20 cursor-pointer"
                    >
                      <Star className="w-3 h-3" />
                      <span>Hero</span>
                    </button>
                  )}

                  <label
                    title="Replace media file"
                    className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1 text-[11px] font-medium border border-[var(--border-subtle)] hover:border-[var(--text-primary)] cursor-pointer"
                  >
                    {replacingIdx === idx ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <RefreshCw className="w-3 h-3" />
                    )}
                    <span>Replace</span>
                    <input
                      type="file"
                      accept={
                        idx === 0
                          ? 'image/jpeg,image/png,image/webp,image/avif'
                          : 'image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime'
                      }
                      onChange={(e) => void handleReplaceAsset(idx, e)}
                      disabled={replacingIdx === idx}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => moveItem(idx, idx - 1)}
                    disabled={idx === 0}
                    aria-label="Move up"
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, idx + 1)}
                    disabled={idx === gallery.length - 1}
                    aria-label="Move down"
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteIndex(idx)}
                    aria-label="Remove media asset"
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-red-500 border border-[var(--border-subtle)] hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={deleteIndex !== null}
        title="Remove Media Asset?"
        message="This removes the asset from this project's gallery without deleting the original file from your Media Library."
        confirmLabel="Remove"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteIndex(null)}
      />

      <MediaLibraryModal
        open={libraryOpen}
        existingUrls={gallery.map((g) => g.url)}
        onSelect={handleSelectFromLibrary}
        onClose={() => setLibraryOpen(false)}
      />
    </div>
  );
}
