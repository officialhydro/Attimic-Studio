# ATTIMIC Creative Studio — Supabase Setup Guide

This guide explains how to connect your **ATTIMIC Creative Studio** frontend to your Supabase project (compatible with the **Supabase Free Plan**).

---

## 1. Environment Variables

Create a `.env.local` file in the root of `attimic-web/` (copy from `.env.example`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

- **Security rule:** Never place your `service_role` key in any `VITE_*` variable or frontend file.
- `.env.local` is ignored by `.gitignore` and must never be committed.

---

## 2. Create Database Schema, Storage Buckets & RLS Policies

1. Open your Supabase Dashboard -> **SQL Editor**.
2. Paste and run **`supabase/schema.sql`**. This creates:
   - Tables: `projects`, `services`, `industries`, `homepage_content`, `about_content`, `faqs`, `website_settings`, `contact_inquiries`, and `admin_users`.
   - Security-definer helper: `public.is_admin()` (checks `auth.uid()` against `public.admin_users`).
   - Row Level Security (RLS):
     - Public (`anon` / `authenticated`) can only `SELECT` rows where `published = true`.
     - Public can `INSERT` into `contact_inquiries` (with `status = 'new'`).
     - Only authorized administrators in `public.admin_users` can `INSERT`, `UPDATE`, `DELETE`, or read unpublished records and inquiries.
   - Storage buckets (`storage.buckets` + `storage.objects` RLS):
     - `project-images` (public read, max 5 MB, JPEG/PNG/WebP/AVIF)
     - `project-videos` (public read, max 50 MB, MP4/WebM/QuickTime — Free plan compatible)
     - `website-assets` (public read, max 5 MB, JPEG/PNG/WebP/SVG/AVIF)
     - Only admins in `public.admin_users` can upload, update, or delete files.

3. Next, paste and run **`supabase/seed.sql`** in the SQL Editor to populate initial published content.

---

## 3. Configure Administrator Access

1. In Supabase Dashboard -> **Authentication -> Providers -> Email**, ensure **Email** sign-in is enabled (disable public signups if you want invite-only admin access).
2. In **Authentication -> Users**, create your administrator account (email + password) and copy its **User UID**.
3. Run the following SQL in the **SQL Editor** (replace with your actual User UID and email):

```sql
insert into public.admin_users (user_id, email, role)
values ('YOUR-USER-UUID-HERE', 'admin@yourdomain.com', 'super_admin');
```

---

## 4. Verify the Connection

Start the dev server (`npm run dev`) after creating `.env.local`. All public pages (`Home`, `Our Work`, `Services`, `About`, `Contact`, `Footer`) will automatically load published data from Supabase and submit contact inquiries to `public.contact_inquiries`.
