import type { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'image-advertising',
    number: '01',
    title: 'Image Advertising',
    headline: 'Campaign visuals engineered to stop the scroll and convert.',
    shortDescription:
      'High-impact advertising images designed to capture attention, communicate product value, and make brands stand out.',
    detailedDescription:
      'We craft performance-ready advertising stills built specifically for modern digital placements—combining sharp art direction, clear product hierarchy, and unmistakable brand presence.',
    deliverables: [
      'Product ad images',
      'Campaign visuals',
      'Social media ads',
      'Promotional creatives',
    ],
    visual: '/images/work-protein.jpg',
    visualAlt: 'High-impact product advertising image of a matte-black supplement container with water droplets',
    mediaBadge: 'Campaign Stills',
  },
  {
    id: 'video-advertising',
    number: '02',
    title: 'Video Advertising',
    headline: 'Motion-first commercials that hold attention from frame one.',
    shortDescription:
      'Engaging video advertisements created for digital platforms, product campaigns, and brand promotion.',
    detailedDescription:
      'From punchy 15-second social hooks to atmospheric product launch films, our video creatives blend rhythmic pacing, intentional sound design, and crisp visual storytelling.',
    deliverables: [
      'Product video ads',
      'Social media video ads',
      'Cinematic commercials',
      'Launch and promotional videos',
    ],
    visual: '/images/work-perfume.jpg',
    visualAlt: 'Cinematic fragrance commercial frame with amber glass bottle on wet obsidian stone',
    mediaBadge: 'Commercial Motion',
  },
  {
    id: 'product-creative',
    number: '03',
    title: 'Product Creative',
    headline: 'Sculptural product presentation through light, surface, and form.',
    shortDescription:
      'Distinctive product visuals that showcase products through thoughtful composition, lighting, and creative concepts.',
    detailedDescription:
      'Distinct from campaign ad layouts, Product Creative focuses purely on elevating the physical object—using bespoke set styling, tactile materials, and studio lighting to make every SKU feel iconic.',
    deliverables: [
      'Product photography concepts',
      'Lifestyle visuals',
      'Product compositions',
      'Product launch creatives',
    ],
    visual: '/images/work-skincare.jpg',
    visualAlt: 'Minimalist skincare bottle and ceramic jar arranged on travertine stone in morning light',
    mediaBadge: 'Studio Composition',
  },
  {
    id: 'creative-direction',
    number: '04',
    title: 'Creative Direction',
    headline: 'Cohesive visual systems that turn campaigns into recognizable brands.',
    shortDescription:
      'Creative concepts, visual direction, and strategic guidance that help maintain consistency and strengthen a brand’s visual communication.',
    detailedDescription:
      'We define the overarching visual language behind your campaigns—aligning typography, color, lighting, and narrative so every touchpoint speaks with one unmistakable voice.',
    deliverables: [
      'Campaign concepts',
      'Art direction',
      'Visual storytelling',
      'Brand creative systems',
    ],
    visual: '/images/work-fashion.jpg',
    visualAlt: 'Editorial fashion creative direction featuring tailored coat and leather bag on concrete plinth',
    mediaBadge: 'Visual Systems',
  },
];
