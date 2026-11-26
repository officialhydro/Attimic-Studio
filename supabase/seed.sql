-- ============================================================================
-- ATTIMIC Creative Studio — Initial Seed Data
-- Run this in Supabase SQL Editor AFTER running supabase/schema.sql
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

insert into public.about_content (
  id, hero_label, hero_headline, hero_description, hero_image_url,
  who_we_are_heading, who_we_are_paragraphs,
  philosophy_heading, philosophy_description,
  beliefs_heading, beliefs,
  approach_heading, approach_steps,
  final_cta_headline, published
) values (
  'default',
  'ABOUT ATTIMIC',
  'Behind Every Great Creative Is a Great Idea.',
  'ATTIMIC is an independent creative studio focused on distinctive advertising creatives and visual experiences for modern brands.',
  '/images/about-studio.jpg',
  'Built for Modern Brands.',
  array[
    'ATTIMIC Creative Studio is an independent studio specializing in advertising creatives, product visuals, video advertising, and creative direction.',
    'We work with ambitious consumer brands across e-commerce, luxury, beauty, fitness, food, fashion, and technology—helping them present their products with clarity, restraint, and unmistakable visual impact.',
    'Rather than producing generic, high-volume templates, we focus on intentional art direction and craft so every asset strengthens how your brand is perceived.'
  ],
  'Creativity Is the Strategy. Design Is the Execution.',
  'Great visual communication is never accidental. It begins with a sharp idea, evolves through disciplined visual storytelling, and lands through thoughtful execution that respects both the product and the viewer.',
  'Core Principles',
  '[
    {"title":"Ideas before execution","description":"Strong visuals start with a clear concept. Before lighting a product or cutting a frame, we define what the creative needs to say."},
    {"title":"Quality over quantity","description":"One memorable, well-crafted creative outperforms dozens of forgettable assets."},
    {"title":"Purposeful visual communication","description":"Every composition, color choice, and typographic hierarchy exists to clarify value and earn attention."},
    {"title":"Attention to detail","description":"Subtle refinements in shadow, proportion, and pacing are what elevate a campaign from good to unmistakable."},
    {"title":"Continuous creative improvement","description":"Visual culture moves fast. We study craft, test new techniques, and sharpen our standards with every project."}
  ]'::jsonb,
  'How We Work',
  '[
    {"number":"01","title":"Understand","description":"We study your product, brand positioning, and audience so every creative decision is grounded in context."},
    {"number":"02","title":"Imagine","description":"We explore visual directions, mood, lighting, and campaign concepts tailored to your brand identity."},
    {"number":"03","title":"Create","description":"We bring the selected concept to life across advertising stills, video creatives, or product compositions."},
    {"number":"04","title":"Refine","description":"We polish every detail and format deliverables cleanly for the platforms where your brand shows up."}
  ]'::jsonb,
  'Let''s Build Something Worth Noticing.',
  true
) on conflict (id) do nothing;

insert into public.services (
  id, number, title, headline, short_description, detailed_description,
  deliverables, visual_url, visual_alt, media_badge, published, sort_order
) values
  (
    'image-advertising', '01', 'Image Advertising',
    'Campaign visuals engineered to stop the scroll and convert.',
    'High-impact advertising images designed to capture attention, communicate product value, and make brands stand out.',
    'We craft performance-ready advertising stills built specifically for modern digital placements—combining sharp art direction, clear product hierarchy, and unmistakable brand presence.',
    array['Product ad images','Campaign visuals','Social media ads','Promotional creatives'],
    '/images/work-protein.jpg',
    'High-impact product advertising image of a matte-black supplement container with water droplets',
    'Campaign Stills', true, 1
  ),
  (
    'video-advertising', '02', 'Video Advertising',
    'Motion-first commercials that hold attention from frame one.',
    'Engaging video advertisements created for digital platforms, product campaigns, and brand promotion.',
    'From punchy 15-second social hooks to atmospheric product launch films, our video creatives blend rhythmic pacing, intentional sound design, and crisp visual storytelling.',
    array['Product video ads','Social media video ads','Cinematic commercials','Launch and promotional videos'],
    '/images/work-perfume.jpg',
    'Cinematic fragrance commercial frame with amber glass bottle on wet obsidian stone',
    'Commercial Motion', true, 2
  ),
  (
    'product-creative', '03', 'Product Creative',
    'Sculptural product presentation through light, surface, and form.',
    'Distinctive product visuals that showcase products through thoughtful composition, lighting, and creative concepts.',
    'Distinct from campaign ad layouts, Product Creative focuses purely on elevating the physical object—using bespoke set styling, tactile materials, and studio lighting to make every SKU feel iconic.',
    array['Product photography concepts','Lifestyle visuals','Product compositions','Product launch creatives'],
    '/images/work-skincare.jpg',
    'Minimalist skincare bottle and ceramic jar arranged on travertine stone in morning light',
    'Studio Composition', true, 3
  ),
  (
    'creative-direction', '04', 'Creative Direction',
    'Cohesive visual systems that turn campaigns into recognizable brands.',
    'Creative concepts, visual direction, and strategic guidance that help maintain consistency and strengthen a brand’s visual communication.',
    'We define the overarching visual language behind your campaigns—aligning typography, color, lighting, and narrative so every touchpoint speaks with one unmistakable voice.',
    array['Campaign concepts','Art direction','Visual storytelling','Brand creative systems'],
    '/images/work-fashion.jpg',
    'Editorial fashion creative direction featuring tailored coat and leather bag on concrete plinth',
    'Visual Systems', true, 4
  )
on conflict (id) do nothing;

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

insert into public.faqs (question, answer, published, sort_order) values
  ('What types of brands does ATTIMIC work with?', 'ATTIMIC works with modern product, e-commerce, luxury, beauty, fitness, food, fashion, and technology brands that want their advertising creatives and visual identity to stand out with a higher creative standard.', true, 1),
  ('Do you create both image and video advertisements?', 'Yes. We produce both high-impact static advertising images (for paid social, e-commerce, and launch campaigns) and engaging video advertisements (short-form social ads, product films, and launch videos).', true, 2),
  ('Can I request multiple creative variations?', 'Yes. Campaigns often require testing different hooks, compositions, or aspect ratios. We can deliver structured creative variations tailored to your target placements and campaign goals.', true, 3),
  ('Can you create creatives for social media campaigns?', 'Yes. Social media advertising is one of our core strengths. We design and format creatives specifically for vertical, square, and landscape feeds so your brand looks sharp everywhere it appears.', true, 4),
  ('How does the project process work?', 'Every project follows four clear stages: Discover (understanding your brand, product, and goals), Concept (developing the creative direction), Create (producing and refining the visuals), and Deliver (handing over finalized assets in your required formats).', true, 5),
  ('How can I start a project?', 'Visit our Contact page and submit the project inquiry form with your brand details, service selection, timeline, and goals. We will review your brief and follow up to discuss the next steps.', true, 6);

insert into public.projects (
  id, title, brand_name, industry, categories, service_type, media_type,
  thumbnail_url, thumbnail_alt, gallery, description, creative_objectives,
  deliverables, tags, featured, is_demo_sample, published, sort_order
) values
  (
    'aura-whey-isolate',
    'Aura Whey Isolate — Pure Performance',
    'Aura Nutrition (Sample Concept)',
    'Health & Fitness',
    array['Health & Fitness', 'E-commerce'],
    'Image Advertising',
    'Images',
    '/images/work-protein.jpg',
    'Minimalist matte-black protein supplement tub with electric lime trim and suspended water droplets on dark slate stone',
    '[{"type":"image","url":"/images/work-protein.jpg","alt":"Aura Whey Isolate hero campaign visual","caption":"Primary e-commerce hero creative — High-contrast studio lighting"},{"type":"image","url":"/images/hero-campaign.jpg","alt":"Studio product composition study","caption":"Secondary architectural lighting study"}]'::jsonb,
    'High-impact performance supplement campaign built to elevate e-commerce conversion and cut through crowded social feeds with crisp lighting and sculptural product staging.',
    array['Position a clean-label supplement brand with premium athletic authority','Create thumb-stopping paid social and marketplace hero visuals','Highlight purity and hydration cues through dynamic water-droplet staging'],
    array['Hero E-commerce Key Visuals','Paid Social Static Ad Suite (1:1, 4:5, 9:16)','Product Launch Banner Pack'],
    array['Protein','Supplement','E-commerce','Fitness','Paid Social','Product Ad'],
    true, true, true, 1
  ),
  (
    'nocturne-eau-de-parfum',
    'Nocturne — Amber & Obsidian',
    'Maison Nocturne (Sample Concept)',
    'Luxury',
    array['Luxury', 'Lifestyle'],
    'Video Advertising',
    'Videos',
    '/images/work-perfume.jpg',
    'Sculpted glass perfume bottle with amber liquid on wet obsidian stone with warm golden light refraction',
    '[{"type":"image","url":"/images/work-perfume.jpg","alt":"Nocturne fragrance key frame","caption":"Campaign key frame — Golden refraction on wet obsidian"}]'::jsonb,
    'Atmospheric fragrance film and key-visual series pairing wet obsidian textures with warm golden refraction to evoke depth, warmth, and modern luxury.',
    array['Translate scent notes of amber and smoked cedar into tactile visual storytelling','Deliver a modular video ad suite for digital flagship and social placements'],
    array['15s & 30s Commercial Video Cutdowns','Vertical Reel & Story Motion Assets','Campaign Key Visual Stills'],
    array['Perfume','Fragrance','Luxury','Video Ad','Commercial','Motion'],
    true, true, true, 2
  ),
  (
    'verve-chronograph',
    'Verve Titanium Chronograph',
    'Verve Horology (Sample Concept)',
    'Luxury',
    array['Luxury', 'Fashion'],
    'Product Creative',
    'Images',
    '/images/work-watch.jpg',
    'Brushed titanium mechanical wristwatch on dark charcoal concrete with specular highlights',
    '[{"type":"image","url":"/images/work-watch.jpg","alt":"Verve Chronograph macro study","caption":"Macro study — Brushed titanium bezel and sapphire crystal"}]'::jsonb,
    'Precision macro product creative showcasing brushed titanium engineering, sapphire crystal clarity, and understated Swiss-inspired horology.',
    array['Emphasize craftsmanship and material finish at macro scale','Maintain minimalist restraint with controlled specular highlights'],
    array['Macro Product Photography Concepts','Launch Lookbook Spreads','Detail Crop Series for Product Pages'],
    array['Watch','Horology','Luxury','Macro','Accessories','Product Creative'],
    true, true, true, 3
  ),
  (
    'solis-botanical-serum',
    'Solis Botanical Barrier Serum',
    'Solis Skin (Sample Concept)',
    'Beauty & Skincare',
    array['Beauty & Skincare', 'E-commerce'],
    'Product Creative',
    'Images',
    '/images/work-skincare.jpg',
    'Frosted glass serum dropper bottle and ceramic cream jar on warm ivory travertine stone',
    '[{"type":"image","url":"/images/work-skincare.jpg","alt":"Solis Skincare travertine composition","caption":"Natural morning light on travertine stone"}]'::jsonb,
    'Sunlit skincare product visuals crafted on warm travertine stone with crisp botanical water-droplet accents for clean, modern beauty branding.',
    array['Communicate clinical purity and natural botanical hydration','Build a cohesive visual language across serum and moisturizer SKUs'],
    array['Product Composition Suite','PDP Gallery Visuals','Seasonal Campaign Stills'],
    array['Skincare','Beauty','Serum','Cosmetics','Clean Beauty','Travertine'],
    false, true, true, 4
  ),
  (
    'brioche-and-flame',
    'Brioche & Flame — Late Night Drop',
    'Katsu & Co. Kitchen (Sample Concept)',
    'Food & Restaurant',
    array['Food & Restaurant', 'Lifestyle'],
    'Video Advertising',
    'Videos',
    '/images/work-restaurant.jpg',
    'Gourmet double smash burger on toasted brioche bun with melted cheddar on dark matte ceramic plate',
    '[{"type":"image","url":"/images/work-restaurant.jpg","alt":"Brioche & Flame food creative","caption":"Hero frame — Moody studio food lighting"}]'::jsonb,
    'Appetite-driven social video and static campaign designed for high-frequency restaurant promotions, menu launches, and local delivery ads.',
    array['Maximize immediate appetite appeal on mobile screens','Create repeatable templates for weekly menu drops and seasonal specials'],
    array['Short-Form Social Video Ads','Menu Highlight Stills','Delivery App Hero Banners'],
    array['Restaurant','Burger','Food','Social Media','Video Ad','Cafe'],
    false, true, true, 5
  ),
  (
    'kinetic-atelier',
    'Kinetic Atelier — Autumn Tailoring',
    'Atelier K (Sample Concept)',
    'Fashion',
    array['Fashion', 'Lifestyle'],
    'Creative Direction',
    'Images',
    '/images/work-fashion.jpg',
    'Tailored charcoal wool overcoat and structured black leather crossbody bag on concrete plinth',
    '[{"type":"image","url":"/images/work-fashion.jpg","alt":"Kinetic Atelier seasonal lookbook","caption":"Architectural tailoring — Autumn/Winter direction"}]'::jsonb,
    'Editorial fashion campaign direction uniting architectural concrete geometry, warm ivory daylight, and restrained garment styling.',
    array['Establish a cohesive seasonal visual system across lookbook and paid media','Highlight fabric drape, structure, and leather craft'],
    array['Seasonal Art Direction','Editorial Lookbook Visuals','Campaign Typography & Layout System'],
    array['Fashion','Apparel','Lookbook','Creative Direction','Accessories'],
    false, true, true, 6
  ),
  (
    'aether-studio-acoustics',
    'Aether One — Reference Acoustics',
    'Aether Audio (Sample Concept)',
    'Technology',
    array['Technology', 'E-commerce'],
    'Video Advertising',
    'Videos',
    '/images/work-audio.jpg',
    'Anodized aluminum wireless over-ear headphones and machined metal audio dial on light grey surface',
    '[{"type":"image","url":"/images/work-audio.jpg","alt":"Aether One industrial design study","caption":"Industrial precision — Anodized aluminum & knurled dial"}]'::jsonb,
    'Precision-focused launch film and product visual system for flagship wireless headphones, celebrating industrial design and tactile controls.',
    array['Showcase CNC-machined hardware details with Apple-grade clarity','Drive pre-launch awareness across YouTube, Reels, and product landing pages'],
    array['Product Launch Film','Hardware Detail Motion Loops','E-commerce Feature Visuals'],
    array['Audio','Headphones','Technology','Electronics','Launch Video'],
    false, true, true, 7
  ),
  (
    'pulse-hydration-system',
    'Pulse — Dual-Sense Brand System',
    'Pulse Labs (Sample Concept)',
    'Health & Fitness',
    array['Health & Fitness', 'Technology', 'Other Industries'],
    'Creative Direction',
    'Others',
    '/images/hero-campaign.jpg',
    'Sculptural matte-black headphones and glass flacon arranged on stepped travertine stone blocks',
    '[{"type":"image","url":"/images/hero-campaign.jpg","alt":"Dual-sense brand world composition","caption":"Cross-category creative direction & lighting bible"}]'::jsonb,
    'Comprehensive creative direction framework defining lighting rules, material palettes, and modular ad grids for a multi-SKU lifestyle brand.',
    array['Unify product photography, video pacing, and campaign typography under one system','Enable rapid scaling of seasonal creatives without losing brand consistency'],
    array['Brand Creative System & Guidelines','Lighting & Composition Bible','Modular Ad Grid Templates'],
    array['Creative Direction','Brand System','Art Direction','Guidelines'],
    false, true, true, 8
  ),
  (
    'atelier-monolith',
    'Monolith — Studio Material Study',
    'ATTIMIC Lab (Sample Concept)',
    'Other Industries',
    array['Other Industries', 'Lifestyle'],
    'Creative Direction',
    'Others',
    '/images/about-studio.jpg',
    'Minimalist studio table with color swatches, camera lens, and ceramic product prototypes in natural light',
    '[{"type":"image","url":"/images/about-studio.jpg","alt":"ATTIMIC studio material and lighting study","caption":"In-studio color, lens, and surface calibration"}]'::jsonb,
    'Internal studio R&D exploring tactile surfaces, natural daylight falloff, and minimalist object placement for upcoming brand campaigns.',
    array['Develop signature lighting and surface pairings for client campaigns','Test high-contrast monochrome and warm ivory tonal balance'],
    array['Art Direction Lookbook','Surface & Color Calibration Boards','Prototype Visual Studies'],
    array['Studio','Art Direction','Material Study','Minimalist','Creative System'],
    false, true, true, 9
  )
on conflict (id) do nothing;
