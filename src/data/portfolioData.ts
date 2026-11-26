import type { PortfolioProject, IndustryCategory, MediaType } from '../types';

export const INDUSTRY_FILTERS: IndustryCategory[] = [
  'All Projects',
  'E-commerce',
  'Luxury',
  'Beauty & Skincare',
  'Fashion',
  'Food & Restaurant',
  'Lifestyle',
  'Health & Fitness',
  'Technology',
  'Other Industries',
];

export const MEDIA_FILTERS: Array<'All Work' | MediaType> = [
  'All Work',
  'Images',
  'Videos',
  'Others',
];

/**
 * Structured portfolio catalog for ATTIMIC Creative Studio.
 * Entries marked with `isDemoSample: true` are studio concept/demo showcases
 * representing ATTIMIC's creative capabilities until live client assets are added.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'aura-whey-isolate',
    title: 'Aura Whey Isolate — Pure Performance',
    brandName: 'Aura Nutrition (Sample Concept)',
    industry: 'Health & Fitness',
    categories: ['Health & Fitness', 'E-commerce'],
    serviceType: 'Image Advertising',
    mediaType: 'Images',
    thumbnail: '/images/work-protein.jpg',
    thumbnailAlt: 'Minimalist matte-black protein supplement tub with electric lime trim and suspended water droplets on dark slate stone',
    gallery: [
      {
        type: 'image',
        url: '/images/work-protein.jpg',
        alt: 'Aura Whey Isolate hero campaign visual',
        caption: 'Primary e-commerce hero creative — High-contrast studio lighting',
      },
      {
        type: 'image',
        url: '/images/hero-campaign.jpg',
        alt: 'Studio product composition study',
        caption: 'Secondary architectural lighting study',
      },
    ],
    description:
      'High-impact performance supplement campaign built to elevate e-commerce conversion and cut through crowded social feeds with crisp lighting and sculptural product staging.',
    creativeObjectives: [
      'Position a clean-label supplement brand with premium athletic authority',
      'Create thumb-stopping paid social and marketplace hero visuals',
      'Highlight purity and hydration cues through dynamic water-droplet staging',
    ],
    deliverables: [
      'Hero E-commerce Key Visuals',
      'Paid Social Static Ad Suite (1:1, 4:5, 9:16)',
      'Product Launch Banner Pack',
    ],
    tags: ['Protein', 'Supplement', 'E-commerce', 'Fitness', 'Paid Social', 'Product Ad'],
    featured: true,
    isDemoSample: true,
  },
  {
    id: 'nocturne-eau-de-parfum',
    title: 'Nocturne — Amber & Obsidian',
    brandName: 'Maison Nocturne (Sample Concept)',
    industry: 'Luxury',
    categories: ['Luxury', 'Lifestyle'],
    serviceType: 'Video Advertising',
    mediaType: 'Videos',
    thumbnail: '/images/work-perfume.jpg',
    thumbnailAlt: 'Sculpted glass perfume bottle with amber liquid on wet obsidian stone with warm golden light refraction',
    gallery: [
      {
        type: 'image',
        url: '/images/work-perfume.jpg',
        alt: 'Nocturne fragrance key frame',
        caption: 'Campaign key frame — Golden refraction on wet obsidian',
      },
      {
        type: 'image',
        url: '/images/about-studio.jpg',
        alt: 'Lighting and material direction reference',
        caption: 'Material & shadow direction board',
      },
    ],
    description:
      'Atmospheric fragrance film and key-visual series pairing wet obsidian textures with warm golden refraction to evoke depth, warmth, and modern luxury.',
    creativeObjectives: [
      'Translate scent notes of amber and smoked cedar into tactile visual storytelling',
      'Deliver a modular video ad suite for digital flagship and social placements',
    ],
    deliverables: [
      '15s & 30s Commercial Video Cutdowns',
      'Vertical Reel & Story Motion Assets',
      'Campaign Key Visual Stills',
    ],
    tags: ['Perfume', 'Fragrance', 'Luxury', 'Video Ad', 'Commercial', 'Motion'],
    featured: true,
    isDemoSample: true,
  },
  {
    id: 'verve-chronograph',
    title: 'Verve Titanium Chronograph',
    brandName: 'Verve Horology (Sample Concept)',
    industry: 'Luxury',
    categories: ['Luxury', 'Fashion'],
    serviceType: 'Product Creative',
    mediaType: 'Images',
    thumbnail: '/images/work-watch.jpg',
    thumbnailAlt: 'Brushed titanium mechanical wristwatch on dark charcoal concrete with specular highlights',
    gallery: [
      {
        type: 'image',
        url: '/images/work-watch.jpg',
        alt: 'Verve Chronograph macro study',
        caption: 'Macro study — Brushed titanium bezel and sapphire crystal',
      },
    ],
    description:
      'Precision macro product creative showcasing brushed titanium engineering, sapphire crystal clarity, and understated Swiss-inspired horology.',
    creativeObjectives: [
      'Emphasize craftsmanship and material finish at macro scale',
      'Maintain minimalist restraint with controlled specular highlights',
    ],
    deliverables: [
      'Macro Product Photography Concepts',
      'Launch Lookbook Spreads',
      'Detail Crop Series for Product Pages',
    ],
    tags: ['Watch', 'Horology', 'Luxury', 'Macro', 'Accessories', 'Product Creative'],
    featured: true,
    isDemoSample: true,
  },
  {
    id: 'solis-botanical-serum',
    title: 'Solis Botanical Barrier Serum',
    brandName: 'Solis Skin (Sample Concept)',
    industry: 'Beauty & Skincare',
    categories: ['Beauty & Skincare', 'E-commerce'],
    serviceType: 'Product Creative',
    mediaType: 'Images',
    thumbnail: '/images/work-skincare.jpg',
    thumbnailAlt: 'Frosted glass serum dropper bottle and ceramic cream jar on warm ivory travertine stone',
    gallery: [
      {
        type: 'image',
        url: '/images/work-skincare.jpg',
        alt: 'Solis Skincare travertine composition',
        caption: 'Natural morning light on travertine stone',
      },
    ],
    description:
      'Sunlit skincare product visuals crafted on warm travertine stone with crisp botanical water-droplet accents for clean, modern beauty branding.',
    creativeObjectives: [
      'Communicate clinical purity and natural botanical hydration',
      'Build a cohesive visual language across serum and moisturizer SKUs',
    ],
    deliverables: [
      'Product Composition Suite',
      'PDP Gallery Visuals',
      'Seasonal Campaign Stills',
    ],
    tags: ['Skincare', 'Beauty', 'Serum', 'Cosmetics', 'Clean Beauty', 'Travertine'],
    featured: false,
    isDemoSample: true,
  },
  {
    id: 'brioche-and-flame',
    title: 'Brioche & Flame — Late Night Drop',
    brandName: 'Katsu & Co. Kitchen (Sample Concept)',
    industry: 'Food & Restaurant',
    categories: ['Food & Restaurant', 'Lifestyle'],
    serviceType: 'Video Advertising',
    mediaType: 'Videos',
    thumbnail: '/images/work-restaurant.jpg',
    thumbnailAlt: 'Gourmet double smash burger on toasted brioche bun with melted cheddar on dark matte ceramic plate',
    gallery: [
      {
        type: 'image',
        url: '/images/work-restaurant.jpg',
        alt: 'Brioche & Flame food creative',
        caption: 'Hero frame — Moody studio food lighting',
      },
    ],
    description:
      'Appetite-driven social video and static campaign designed for high-frequency restaurant promotions, menu launches, and local delivery ads.',
    creativeObjectives: [
      'Maximize immediate appetite appeal on mobile screens',
      'Create repeatable templates for weekly menu drops and seasonal specials',
    ],
    deliverables: [
      'Short-Form Social Video Ads',
      'Menu Highlight Stills',
      'Delivery App Hero Banners',
    ],
    tags: ['Restaurant', 'Burger', 'Food', 'Social Media', 'Video Ad', 'Cafe'],
    featured: false,
    isDemoSample: true,
  },
  {
    id: 'kinetic-atelier',
    title: 'Kinetic Atelier — Autumn Tailoring',
    brandName: 'Atelier K (Sample Concept)',
    industry: 'Fashion',
    categories: ['Fashion', 'Lifestyle'],
    serviceType: 'Creative Direction',
    mediaType: 'Images',
    thumbnail: '/images/work-fashion.jpg',
    thumbnailAlt: 'Tailored charcoal wool overcoat and structured black leather crossbody bag on concrete plinth',
    gallery: [
      {
        type: 'image',
        url: '/images/work-fashion.jpg',
        alt: 'Kinetic Atelier seasonal lookbook',
        caption: 'Architectural tailoring — Autumn/Winter direction',
      },
    ],
    description:
      'Editorial fashion campaign direction uniting architectural concrete geometry, warm ivory daylight, and restrained garment styling.',
    creativeObjectives: [
      'Establish a cohesive seasonal visual system across lookbook and paid media',
      'Highlight fabric drape, structure, and leather craft',
    ],
    deliverables: [
      'Seasonal Art Direction',
      'Editorial Lookbook Visuals',
      'Campaign Typography & Layout System',
    ],
    tags: ['Fashion', 'Apparel', 'Lookbook', 'Creative Direction', 'Accessories'],
    featured: false,
    isDemoSample: true,
  },
  {
    id: 'aether-studio-acoustics',
    title: 'Aether One — Reference Acoustics',
    brandName: 'Aether Audio (Sample Concept)',
    industry: 'Technology',
    categories: ['Technology', 'E-commerce'],
    serviceType: 'Video Advertising',
    mediaType: 'Videos',
    thumbnail: '/images/work-audio.jpg',
    thumbnailAlt: 'Anodized aluminum wireless over-ear headphones and machined metal audio dial on light grey surface',
    gallery: [
      {
        type: 'image',
        url: '/images/work-audio.jpg',
        alt: 'Aether One industrial design study',
        caption: 'Industrial precision — Anodized aluminum & knurled dial',
      },
    ],
    description:
      'Precision-focused launch film and product visual system for flagship wireless headphones, celebrating industrial design and tactile controls.',
    creativeObjectives: [
      'Showcase CNC-machined hardware details with Apple-grade clarity',
      'Drive pre-launch awareness across YouTube, Reels, and product landing pages',
    ],
    deliverables: [
      'Product Launch Film',
      'Hardware Detail Motion Loops',
      'E-commerce Feature Visuals',
    ],
    tags: ['Audio', 'Headphones', 'Technology', 'Electronics', 'Launch Video'],
    featured: false,
    isDemoSample: true,
  },
  {
    id: 'pulse-hydration-system',
    title: 'Pulse — Dual-Sense Brand System',
    brandName: 'Pulse Labs (Sample Concept)',
    industry: 'Health & Fitness',
    categories: ['Health & Fitness', 'Technology', 'Other Industries'],
    serviceType: 'Creative Direction',
    mediaType: 'Others',
    thumbnail: '/images/hero-campaign.jpg',
    thumbnailAlt: 'Sculptural matte-black headphones and glass flacon arranged on stepped travertine stone blocks',
    gallery: [
      {
        type: 'image',
        url: '/images/hero-campaign.jpg',
        alt: 'Dual-sense brand world composition',
        caption: 'Cross-category creative direction & lighting bible',
      },
    ],
    description:
      'Comprehensive creative direction framework defining lighting rules, material palettes, and modular ad grids for a multi-SKU lifestyle brand.',
    creativeObjectives: [
      'Unify product photography, video pacing, and campaign typography under one system',
      'Enable rapid scaling of seasonal creatives without losing brand consistency',
    ],
    deliverables: [
      'Brand Creative System & Guidelines',
      'Lighting & Composition Bible',
      'Modular Ad Grid Templates',
    ],
    tags: ['Creative Direction', 'Brand System', 'Art Direction', 'Guidelines'],
    featured: false,
    isDemoSample: true,
  },
  {
    id: 'atelier-monolith',
    title: 'Monolith — Studio Material Study',
    brandName: 'ATTIMIC Lab (Sample Concept)',
    industry: 'Other Industries',
    categories: ['Other Industries', 'Lifestyle'],
    serviceType: 'Creative Direction',
    mediaType: 'Others',
    thumbnail: '/images/about-studio.jpg',
    thumbnailAlt: 'Minimalist studio table with color swatches, camera lens, and ceramic product prototypes in natural light',
    gallery: [
      {
        type: 'image',
        url: '/images/about-studio.jpg',
        alt: 'ATTIMIC studio material and lighting study',
        caption: 'In-studio color, lens, and surface calibration',
      },
    ],
    description:
      'Internal studio R&D exploring tactile surfaces, natural daylight falloff, and minimalist object placement for upcoming brand campaigns.',
    creativeObjectives: [
      'Develop signature lighting and surface pairings for client campaigns',
      'Test high-contrast monochrome and warm ivory tonal balance',
    ],
    deliverables: [
      'Art Direction Lookbook',
      'Surface & Color Calibration Boards',
      'Prototype Visual Studies',
    ],
    tags: ['Studio', 'Art Direction', 'Material Study', 'Minimalist', 'Creative System'],
    featured: false,
    isDemoSample: true,
  },
];
