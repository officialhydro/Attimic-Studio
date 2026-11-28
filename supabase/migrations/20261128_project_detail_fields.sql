-- Additive migration for enhanced Project Detail & Admin Gallery fields.
-- Safe to run on existing databases; preserves all existing project rows.

alter table public.projects
  add column if not exists tagline text not null default '',
  add column if not exists creative_approach text not null default '',
  add column if not exists related_project_ids text[] not null default '{}';
