-- ============================================================================
-- ATTIMIC Creative Studio — Seed Script 5: Industries (Single Statement)
-- ============================================================================

insert into public.industries (
  id, name, filter_category, visual_url, visual_alt, description, published, sort_order
) values
  ('health-fitness', 'Health & Fitness', 'Health & Fitness', '/images/work-protein.jpg', 'Health and fitness supplement product advertising visual', 'High-energy supplement, hydration, and athletic gear campaigns built for clarity and conversion.', true, 1),
  ('luxury-fragrance', 'Luxury & Fragrance', 'Luxury', '/images/work-perfume.jpg', 'Luxury fragrance bottle illuminated by warm light on dark stone', 'Atmospheric lighting, rich textures, and restrained elegance for prestige fragrance and luxury goods.', true, 2),
  ('watches-accessories', 'Watches & Accessories', 'Luxury', '/images/work-watch.jpg', 'Macro luxury wristwatch on dark charcoal concrete', 'Precision macro compositions that celebrate craftsmanship, materials, and fine mechanical detail.', true, 3),
  ('beauty-skincare', 'Beauty & Skincare', 'Beauty & Skincare', '/images/work-skincare.jpg', 'Minimalist skincare dropper bottle and jar on travertine stone', 'Clean, tactile product storytelling that communicates purity, texture, and modern skincare rituals.', true, 4),
  ('food-restaurant', 'Food & Restaurant', 'Food & Restaurant', '/images/work-restaurant.jpg', 'Artisanal gourmet burger on dark ceramic plate in warm studio light', 'Appetite-first social media creatives and menu visuals engineered for hospitality and dining brands.', true, 5),
  ('fashion-lifestyle', 'Fashion & Lifestyle', 'Fashion', '/images/work-fashion.jpg', 'Minimalist fashion overcoat and leather bag editorial lookbook', 'Editorial lookbooks, seasonal campaign direction, and lifestyle visuals with architectural poise.', true, 6)
on conflict (id) do nothing;
