-- ============================================================================
-- ATTIMIC Creative Studio — Supabase Database Schema, Storage & RLS Policies
-- Compatible with Supabase Free Plan
-- ============================================================================

-- 1. Extensions
create extension if not exists "pgcrypto";

-- 2. Administrator Authorization Table & Helper
-- Only users listed in public.admin_users are authorized to mutate content.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admins can view their own admin record"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Security-definer helper used by all RLS policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 3. Content Tables
-- ============================================================================

-- 3a. Projects
create table if not exists public.projects (
  id text primary key,
  title text not null,
  brand_name text not null,
  industry text not null,
  categories text[] not null default '{}',
  service_type text not null,
  media_type text not null check (media_type in ('Images', 'Videos', 'Others')),
  thumbnail_url text not null,
  thumbnail_alt text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  tagline text not null default '',
  description text not null,
  creative_approach text not null default '',
  creative_objectives text[] not null default '{}',
  deliverables text[] not null default '{}',
  tags text[] not null default '{}',
  additional_info text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  seo_image_url text not null default '',
  previous_slugs text[] not null default '{}',
  related_project_ids text[] not null default '{}',
  featured boolean not null default false,
  is_demo_sample boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- 3b. Services
create table if not exists public.services (
  id text primary key,
  number text not null,
  title text not null,
  headline text not null,
  short_description text not null,
  detailed_description text not null,
  deliverables text[] not null default '{}',
  visual_url text not null,
  visual_alt text not null default '',
  media_badge text not null default '',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

alter table public.services enable row level security;

create policy "Public can read published services"
  on public.services for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert services"
  on public.services for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update services"
  on public.services for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete services"
  on public.services for delete
  to authenticated
  using (public.is_admin());

-- 3c. Industries
create table if not exists public.industries (
  id text primary key,
  name text not null,
  filter_category text not null,
  visual_url text not null,
  visual_alt text not null default '',
  description text not null,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger industries_set_updated_at
  before update on public.industries
  for each row execute function public.set_updated_at();

alter table public.industries enable row level security;

create policy "Public can read published industries"
  on public.industries for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert industries"
  on public.industries for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update industries"
  on public.industries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete industries"
  on public.industries for delete
  to authenticated
  using (public.is_admin());

-- 3d. Homepage Content (single row id = 'default')
create table if not exists public.homepage_content (
  id text primary key default 'default',
  hero_badge text not null,
  hero_headline text not null,
  hero_description text not null,
  hero_image_url text not null,
  selected_work_heading text not null,
  what_we_do_heading text not null,
  why_choose_heading text not null,
  why_choose_items jsonb not null default '[]'::jsonb,
  philosophy_heading text not null,
  philosophy_accent_text text not null,
  philosophy_description text not null,
  final_cta_headline text not null,
  final_cta_supporting text not null,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create trigger homepage_content_set_updated_at
  before update on public.homepage_content
  for each row execute function public.set_updated_at();

alter table public.homepage_content enable row level security;

create policy "Public can read published homepage content"
  on public.homepage_content for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can upsert homepage content"
  on public.homepage_content for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update homepage content"
  on public.homepage_content for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete homepage content"
  on public.homepage_content for delete
  to authenticated
  using (public.is_admin());

-- 3e. About Page Content (single row id = 'default')
create table if not exists public.about_content (
  id text primary key default 'default',
  hero_label text not null,
  hero_headline text not null,
  hero_description text not null,
  hero_image_url text not null,
  who_we_are_heading text not null,
  who_we_are_paragraphs text[] not null default '{}',
  philosophy_heading text not null,
  philosophy_description text not null,
  beliefs_heading text not null,
  beliefs jsonb not null default '[]'::jsonb,
  approach_heading text not null,
  approach_steps jsonb not null default '[]'::jsonb,
  final_cta_headline text not null,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create trigger about_content_set_updated_at
  before update on public.about_content
  for each row execute function public.set_updated_at();

alter table public.about_content enable row level security;

create policy "Public can read published about content"
  on public.about_content for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert about content"
  on public.about_content for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update about content"
  on public.about_content for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete about content"
  on public.about_content for delete
  to authenticated
  using (public.is_admin());

-- 3f. FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger faqs_set_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

alter table public.faqs enable row level security;

create policy "Public can read published faqs"
  on public.faqs for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert faqs"
  on public.faqs for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update faqs"
  on public.faqs for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete faqs"
  on public.faqs for delete
  to authenticated
  using (public.is_admin());

-- 3g. Website Settings (single row id = 'default')
create table if not exists public.website_settings (
  id text primary key default 'default',
  brand_name text not null default 'ATTIMIC',
  business_name text not null default 'ATTIMIC Creative Studio',
  tagline text not null,
  contact_email text not null,
  is_placeholder_email boolean not null default true,
  instagram_url text not null default '',
  behance_url text not null default '',
  linkedin_url text not null default '',
  copyright_year integer not null default 2026,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create trigger website_settings_set_updated_at
  before update on public.website_settings
  for each row execute function public.set_updated_at();

alter table public.website_settings enable row level security;

create policy "Public can read published website settings"
  on public.website_settings for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins can insert website settings"
  on public.website_settings for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update website settings"
  on public.website_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete website settings"
  on public.website_settings for delete
  to authenticated
  using (public.is_admin());

-- 3h. Contact Inquiries (Public insert, Admin-only read/update/delete)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 1),
  work_email text not null check (work_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  brand_name text not null check (char_length(trim(brand_name)) >= 1),
  website_or_social text not null default '',
  service_required text not null,
  budget text not null default '',
  timeline text not null default '',
  description text not null check (char_length(trim(description)) >= 15),
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

create policy "Public can submit contact inquiries"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (status = 'new');

create policy "Admins can read contact inquiries"
  on public.contact_inquiries for select
  to authenticated
  using (public.is_admin());

create policy "Admins can update contact inquiries"
  on public.contact_inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete contact inquiries"
  on public.contact_inquiries for delete
  to authenticated
  using (public.is_admin());

-- ============================================================================
-- 4. Storage Buckets & Policies (Supabase Free Plan compatible)
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-images',
    'project-images',
    true,
    26214400, -- 25 MB
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'project-videos',
    'project-videos',
    true,
    52428800, -- 50 MB (Supabase Free plan single-file limit)
    array['video/mp4', 'video/webm', 'video/quicktime']
  ),
  (
    'website-assets',
    'website-assets',
    true,
    10485760, -- 10 MB
    array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/avif']
  )
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read access for published media buckets
create policy "Public can view studio media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('project-images', 'project-videos', 'website-assets'));

-- Admin-only upload/update/delete
create policy "Admins can upload studio media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('project-images', 'project-videos', 'website-assets')
    and public.is_admin()
  );

create policy "Admins can update studio media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('project-images', 'project-videos', 'website-assets')
    and public.is_admin()
  )
  with check (
    bucket_id in ('project-images', 'project-videos', 'website-assets')
    and public.is_admin()
  );

create policy "Admins can delete studio media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('project-images', 'project-videos', 'website-assets')
    and public.is_admin()
  );
