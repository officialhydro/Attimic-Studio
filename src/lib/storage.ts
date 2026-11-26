import { supabase } from './supabase';

export type StudioBucket = 'project-images' | 'project-videos' | 'website-assets';

interface BucketRule {
  maxBytes: number;
  allowedTypes: string[];
  label: string;
}

const BUCKET_RULES: Record<StudioBucket, BucketRule> = {
  'project-images': {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    label: 'JPEG, PNG, WebP, or AVIF image up to 5 MB',
  },
  'project-videos': {
    maxBytes: 50 * 1024 * 1024, // 50 MB (Supabase Free plan limit)
    allowedTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
    label: 'MP4, WebM, or MOV video up to 50 MB',
  },
  'website-assets': {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/avif'],
    label: 'JPEG, PNG, WebP, AVIF, or SVG asset up to 5 MB',
  },
};

export function validateUploadFile(bucket: StudioBucket, file: File): string | null {
  const rule = BUCKET_RULES[bucket];
  if (!rule.allowedTypes.includes(file.type)) {
    return `Unsupported file type (${file.type || 'unknown'}). Allowed: ${rule.label}.`;
  }
  if (file.size > rule.maxBytes) {
    const maxMb = Math.round(rule.maxBytes / (1024 * 1024));
    return `File exceeds the ${maxMb} MB limit for ${bucket}.`;
  }
  return null;
}

export async function uploadStudioMedia(
  bucket: StudioBucket,
  file: File,
  folder = 'uploads'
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

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { publicUrl: data.publicUrl, path };
}
