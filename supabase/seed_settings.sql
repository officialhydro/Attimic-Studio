-- ============================================================================
-- ATTIMIC Creative Studio — Seed Script 1: Website Settings (Single Statement)
-- ============================================================================

insert into public.website_settings (
  id, brand_name, business_name, tagline, contact_email, is_placeholder_email,
  instagram_url, behance_url, linkedin_url, copyright_year, published
) values (
  'default',
  'ATTIMIC',
  'ATTIMIC Creative Studio',
  'An independent creative studio building distinctive advertising creatives and visual experiences for modern brands.',
  'hello@attimic.studio',
  true,
  '',
  '',
  '',
  2026,
  true
) on conflict (id) do nothing;
