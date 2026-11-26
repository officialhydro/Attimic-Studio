-- ============================================================================
-- ATTIMIC Creative Studio — Seed Script 2: Homepage Content (Single Statement)
-- ============================================================================

insert into public.homepage_content (
  id, hero_badge, hero_headline, hero_description, hero_image_url,
  selected_work_heading, what_we_do_heading, why_choose_heading, why_choose_items,
  philosophy_heading, philosophy_accent_text, philosophy_description,
  final_cta_headline, final_cta_supporting, published
) values (
  'default',
  'ATTIMIC Creative Studio',
  'WE BUILD CREATIVES THAT SELL.',
  'ATTIMIC is an independent creative studio crafting high-impact advertising creatives, product visuals, and campaign direction for modern brands ready to stand out.',
  '/images/hero-campaign.jpg',
  'Our Recent Works',
  'ATTIMIC Builds Creatives That Sell.',
  'Not Just Design. A Higher Creative Standard.',
  '[
    {"title":"Concept-Driven Creativity","description":"Every campaign begins with a clear, original idea—ensuring visuals communicate a message rather than simply decorating a frame."},
    {"title":"Attention to Detail","description":"From lighting falloff and material texture to typographic balance, we refine every pixel before a single asset is delivered."},
    {"title":"Brand-Focused Approach","description":"We build creatives around your product positioning and audience expectations so your brand feels cohesive and unmistakable."},
    {"title":"Consistent Creative Quality","description":"Whether producing a single hero visual or a full multi-format campaign, every deliverable meets the same studio standard."}
  ]'::jsonb,
  'Creativity That Sets',
  'the Standard.',
  'In a market saturated with noise, intentional art direction and sharp creative execution are what separate memorable brands from everything else.',
  'WANT TO SET THE STANDARD?',
  'Let''s create something that makes your brand shine.',
  true
) on conflict (id) do nothing;
