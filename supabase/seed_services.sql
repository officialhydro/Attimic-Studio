-- ============================================================================
-- ATTIMIC Creative Studio — Seed Script 4: Services (Single Statement)
-- ============================================================================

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
