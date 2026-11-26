import { useState, type ChangeEvent } from 'react';
import { Upload, Loader2, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { uploadStudioMedia, type StudioBucket } from '../../lib/storage';

interface MediaUploadFieldProps {
  label: string;
  bucket: StudioBucket;
  value: string;
  onChange: (url: string) => void;
  accept: string;
  isVideo?: boolean;
  helperText?: string;
}

export function MediaUploadField({
  label,
  bucket,
  value,
  onChange,
  accept,
  isVideo = false,
  helperText,
}: MediaUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { publicUrl } = await uploadStudioMedia(bucket, file);
      onChange(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[var(--text-primary)]">{label}</label>

      {value && (
        <div className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] max-w-xs">
          {isVideo ? (
            <video src={value} controls className="w-full aspect-video object-cover" />
          ) : (
            <img src={value} alt={label} className="w-full aspect-[4/3] object-cover" />
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste URL or upload from device..."
          className="flex-1 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
        />
        <label className="min-h-[44px] px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer shrink-0 hover:opacity-90">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {helperText && <p className="text-xs text-[var(--text-secondary)]">{helperText}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-sm rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 shadow-2xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="min-h-[44px] px-4 rounded-xl text-sm font-medium border border-[var(--border-strong)] text-[var(--text-primary)] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="min-h-[44px] px-4 rounded-xl text-sm font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

interface StatusBannerProps {
  type: 'success' | 'error';
  message: string;
  onDismiss: () => void;
}

export function StatusBanner({ type, message, onDismiss }: StatusBannerProps) {
  if (!message) return null;
  const isSuccess = type === 'success';

  return (
    <div
      role="status"
      className={`rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-sm border ${
        isSuccess
          ? 'bg-[#C9F36B]/25 border-[#C9F36B] text-[#111318] dark:text-[#F5F3ED]'
          : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isSuccess ? (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        ) : (
          <AlertTriangle className="w-4 h-4 shrink-0" />
        )}
        <span>{message}</span>
      </div>
      <button type="button" onClick={onDismiss} aria-label="Dismiss message" className="p-1 cursor-pointer">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
