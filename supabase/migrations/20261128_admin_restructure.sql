-- Additive migration for ATTIMIC Admin Panel restructure & Supabase Free plan limits.
-- Safe to run on existing databases; preserves all existing project rows and storage files.

-- 1. Optional SEO, additional info, and slug redirect history on public.projects
alter table public.projects
  add column if not exists additional_info text not null default '',
  add column if not exists seo_title text not null default '',
  add column if not exists seo_description text not null default '',
  add column if not exists seo_image_url text not null default '',
  add column if not exists previous_slugs text[] not null default '{}';

-- 2. Update storage bucket size limits (compatible with Supabase Free plan 50 MB max)
update storage.buckets
set file_size_limit = 26214400 -- 25 MB
where id = 'project-images';

update storage.buckets
set file_size_limit = 52428800 -- 50 MB
where id = 'project-videos';

update storage.buckets
set file_size_limit = 10485760 -- 10 MB
where id = 'website-assets';
