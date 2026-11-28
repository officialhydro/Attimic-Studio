import * as tus from 'tus-js-client';
import { supabase } from './supabase';

export type StudioBucket = 'project-images' | 'project-videos' | 'website-assets';

export interface BucketRule {
  maxBytes: number;
  maxMb: number;
  allowedTypes: string[];
  label: string;
}

export const BUCKET_RULES: Record<StudioBucket, BucketRule> = {
  'project-images': {
    maxBytes: 25 * 1024 * 1024, // 25 MB
    maxMb: 25,
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    label: 'JPEG, PNG, WebP, or AVIF image up to 25 MB',
  },
  'project-videos': {
    maxBytes: 50 * 1024 * 1024, // 50 MB (Supabase Free plan single-file limit)
    maxMb: 50,
    allowedTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
    label: 'MP4, WebM, or MOV video up to 50 MB',
  },
  'website-assets': {
    maxBytes: 10 * 1024 * 1024, // 10 MB
    maxMb: 10,
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/avif'],
    label: 'JPEG, PNG, WebP, AVIF, or SVG asset up to 10 MB',
  },
};

const TUS_THRESHOLD_BYTES = 6 * 1024 * 1024; // 6 MB

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / Math.pow(1024, idx);
  return `${val >= 10 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`;
}

export function validateUploadFile(bucket: StudioBucket, file: File): string | null {
  const rule = BUCKET_RULES[bucket];
  if (!rule.allowedTypes.includes(file.type)) {
    return `Unsupported file type (${file.type || 'unknown'}). Allowed: ${rule.label}.`;
  }
  if (file.size > rule.maxBytes) {
    return `File exceeds the ${rule.maxMb} MB limit for ${bucket} (file is ${formatBytes(file.size)}).`;
  }
  return null;
}

async function uploadWithTus(
  bucket: StudioBucket,
  path: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.');

  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;
  if (!accessToken) {
    throw new Error('Authentication session required for resumable upload.');
  }

  const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
  const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  const endpoint = `${supabaseUrl}/storage/v1/upload/resumable`;

  await new Promise<void>((resolve, reject) => {
    const upload = new tus.Upload(file, {
      endpoint,
      retryDelays: [0, 1500, 3000, 5000],
      headers: {
        authorization: `Bearer ${accessToken}`,
        'x-upsert': 'false',
      },
      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,
      metadata: {
        bucketName: bucket,
        objectName: path,
        contentType: file.type,
        cacheControl: '3600',
      },
      chunkSize: 6 * 1024 * 1024,
      onError: (err) => {
        reject(new Error(err.message || 'Resumable upload failed.'));
      },
      onProgress: (bytesUploaded, bytesTotal) => {
        if (onProgress && bytesTotal > 0) {
          onProgress(Math.min(99, Math.round((bytesUploaded / bytesTotal) * 100)));
        }
      },
      onSuccess: () => {
        if (onProgress) onProgress(100);
        resolve();
      },
    });

    upload.findPreviousUploads().then((previousUploads) => {
      if (previousUploads.length > 0) {
        upload.resumeFromPreviousUpload(previousUploads[0]);
      }
      upload.start();
    }).catch(() => {
      upload.start();
    });
  });
}

export async function uploadStudioMedia(
  bucket: StudioBucket,
  file: File,
  folder = 'uploads',
  onProgress?: (percent: number) => void
): Promise<{ publicUrl: string; path: string }> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const validationError = validateUploadFile(bucket, file);
  if (validationError) {
    throw new Error(validationError);
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const path = `${folder}/${Date.now()}-${cleanName}`;

  if (file.size > TUS_THRESHOLD_BYTES) {
    await uploadWithTus(bucket, path, file, onProgress);
  } else {
    onProgress?.(20);
    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });
    if (error) {
      throw new Error(error.message);
    }
    onProgress?.(100);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { publicUrl: data.publicUrl, path };
}
