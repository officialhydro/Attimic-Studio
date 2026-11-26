-- ============================================================================
-- ATTIMIC Creative Studio — Seed Script 3: About Content (Single Statement)
-- ============================================================================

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
