import type { PortfolioProject } from '../types';

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'lumina-dental',
    title: 'LUMINA DENTAL',
    subtitle: 'Premium Dental Clinic & Aesthetic Studio',
    industry: 'Dental & Healthcare',
    category: ['Healthcare', 'Dental', 'Local Business'],
    projectType: 'Attimic Concept',
    description: 'Designed to build immediate clinical trust and turn anxious visitors into high-value treatment enquiries through seamless WhatsApp booking.',
    primaryHighlight: 'Direct WhatsApp Appointment Flow',
    accentColor: '#0ea5e9',
    themeStyle: 'editorial',
    challenge: 'Patients research dental clinics when anxious or in discomfort. Most local dental websites overwhelm visitors with clinical jargon, poor mobile formatting, and hidden contact numbers, causing 70%+ drop-off.',
    approach: 'We designed a serene, hospital-grade aesthetic with warm editorial imagery, transparent procedure explanations, doctor credentials, and an unmissable one-tap WhatsApp consultation flow.',
    experience: 'Visitors see clear procedure overviews, patient transformation galleries, transparent payment options, and can book an appointment or ask questions on WhatsApp in under 15 seconds.',
    outcome: 'Designed around real patient decision criteria: trust verification in 5 seconds, clear service breakdown, and zero-friction communication directly into clinic WhatsApp.',
    features: [
      'One-tap WhatsApp appointment triage',
      'Doctor credentials & hygiene transparency breakdown',
      'Interactive cosmetic treatment showcase',
      'Google Maps & clinic directions integration',
      'Full mobile responsiveness with thumb-friendly CTAs'
    ],
    metrics: [
      { label: 'Booking Friction', value: '-80%' },
      { label: 'Mobile Read Time', value: '3.4 min' },
      { label: 'Turnaround Target', value: '3 Days' }
    ],
    mockupContent: {
      badgeText: 'Aesthetic & Family Dentistry',
      heroTitle: 'Dentistry designed around comfort and quiet confidence.',
      heroSubtitle: 'Gentle, modern dental treatments with state-of-the-art 3D imaging in South Delhi.',
      ctaText: 'Book WhatsApp Consultation',
      previewCards: [
        { title: 'Invisalign & Alignment', subtitle: 'Discreet digital smile planning', metric: 'From ₹35k' },
        { title: 'Pain-Free Root Canals', subtitle: 'Single-sitting microscope therapy', metric: 'Same Day' },
        { title: 'Teeth Whitening', subtitle: 'In-office laser brilliance treatment', metric: '60 Mins' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I saw the Lumina Dental project on your site. I run a clinic and want a website designed with this level of polish.'
  },
  {
    id: 'kuro-dining',
    title: 'KURO MODERN BISTRO',
    subtitle: 'Contemporary Gastronomy & Cocktail Lounge',
    industry: 'Restaurant & Hospitality',
    category: ['Restaurant', 'Local Business'],
    projectType: 'Attimic Concept',
    description: 'Sensory-first digital presence for a progressive Japanese-inspired dining room, crafted to drive evening table reservations and private event bookings.',
    primaryHighlight: 'Mobile Sensory Menu & 1-Tap Reservation',
    accentColor: '#f59e0b',
    themeStyle: 'dark',
    challenge: 'Fine dining and high-end cafes frequently lose weekend guests because their menus are clunky PDF downloads that are unreadable on mobile screens and reservation forms require too many unnecessary fields.',
    approach: 'Crafted a dark, cinematic visual atmosphere with rich editorial typography, responsive mobile menus with dietary toggles, and direct WhatsApp table reservation concierge.',
    experience: 'Guests immediately feel the restaurant ambiance, explore tasting menus with mouth-watering photography, and book tables directly through WhatsApp without third-party reservation commissions.',
    outcome: 'Eliminated PDF menus entirely. Converted menu viewers directly into weekend table queries and private tasting bookings.',
    features: [
      'Interactive mobile menu with dietary & pairing filters',
      'Direct WhatsApp concierge for table bookings',
      'Chef philosophy & seasonal ingredient spotlight',
      'Private dining and corporate event enquiry flow',
      'Optimized load speed under 1.2s on mobile 4G'
    ],
    metrics: [
      { label: 'Mobile Menu Speed', value: '0.8s' },
      { label: 'Third-party Fees', value: '0%' },
      { label: 'Delivery Time', value: '4 Days' }
    ],
    mockupContent: {
      badgeText: 'Seasonal Tasting Menu',
      heroTitle: 'Woodfire flames meet progressive Tokyo izakaya.',
      heroSubtitle: 'An intimate 38-seat dining room dedicated to charcoal, umami, and rare vintage spirits.',
      ctaText: 'Reserve Table via WhatsApp',
      previewCards: [
        { title: 'A5 Miyazaki Wagyu', subtitle: 'Charred robata grill with sansho pepper' },
        { title: 'Hokkaido Scallop', subtitle: 'Brown butter dashi & yuzu emulsion' },
        { title: 'Smoked Plum Highball', subtitle: 'House whisky infused with umeshu' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I love the Kuro Bistro website concept. I want a similar high-end website for my restaurant.'
  },
  {
    id: 'aura-estates',
    title: 'AURA PRIME ESTATES',
    subtitle: 'Boutique Luxury Real Estate & Penthouses',
    industry: 'Real Estate & Property',
    category: ['Real Estate', 'Local Business', 'Professional Services'],
    projectType: 'Attimic Concept',
    description: 'High-ticket architectural showcase for ultra-prime residential developments, designed to attract NRI and high-net-worth property investors.',
    primaryHighlight: 'Architectural Specs & Direct Broker Chat',
    accentColor: '#10b981',
    themeStyle: 'dark',
    challenge: 'Real estate portals look cluttered, cheap, and spammy. High-value property investors demand understated architectural elegance, floor plan clarity, and private broker access.',
    approach: 'Built an Apple-inspired architectural grid with expansive imagery, floor plans, neighborhood distance charts, and direct WhatsApp brochure requests.',
    experience: 'Investors inspect penthouse specs, review master plans, calculate estimated yields, and initiate confidential WhatsApp conversations with the managing broker.',
    outcome: 'Elevated developer authority to international luxury standards. Direct WhatsApp lead pipeline without broker aggregator intermediaries.',
    features: [
      'Interactive floor plan gallery with downloadable PDFs',
      'Neighborhood connectivity & travel time matrix',
      'High-res architectural photography slideshow',
      'Private WhatsApp viewing coordinator integration',
      'Discreet investor inquiry form with instant routing'
    ],
    metrics: [
      { label: 'Brochure Inquiries', value: 'Immediate' },
      { label: 'Asset Ownership', value: '100%' },
      { label: 'Delivery Cycle', value: '5 Days' }
    ],
    mockupContent: {
      badgeText: 'Curated Residencies',
      heroTitle: 'Skyline sanctuaries built for generational living.',
      heroSubtitle: 'Limited collection of 4 & 5-bedroom duplex penthouses overlooking the golf greens.',
      ctaText: 'Request Private Tour on WhatsApp',
      previewCards: [
        { title: 'The Sky Penthouse', subtitle: '7,400 sq.ft • Private cantilever pool', metric: '₹14.2 Cr' },
        { title: 'The Garden Duplex', subtitle: '5,200 sq.ft • Double-height terrace', metric: '₹9.8 Cr' },
        { title: 'Panoramic Corner Suite', subtitle: '3,800 sq.ft • Wrap-around balcony', metric: '₹6.5 Cr' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I want a luxury real estate website similar to Aura Prime Estates for our property firm.'
  },
  {
    id: 'nox-timepieces',
    title: 'NOX TIMEPIECES',
    subtitle: 'Artisanal Watchmaker & D2C Studio',
    industry: 'E-commerce & Luxury Goods',
    category: ['E-commerce', 'Startup'],
    projectType: 'Attimic Concept',
    description: 'Minimalist direct-to-consumer store engineered with high-impact product storytelling, sapphire crystal breakdowns, and direct customer checkout.',
    primaryHighlight: 'Frictionless Product Discovery & WhatsApp Support',
    accentColor: '#6366f1',
    themeStyle: 'dark',
    challenge: 'Independent consumer brands struggle to compete with generic marketplaces because their product details look indistinguishable from low-quality knockoffs.',
    approach: 'Created an editorial luxury catalog with deep-zoom movement, mechanical movement specifications, horology story, and customer chat assistance.',
    experience: 'Shoppers inspect titanium cases, review leather craftsmanship, watch movement sweep animations, and purchase or confirm stock through WhatsApp.',
    outcome: 'Transformed an independent watch brand into an aspirational luxury object worthy of four-figure price points.',
    features: [
      'Micro-mechanical specification tabs (water resistance, caliber, glass)',
      'Direct WhatsApp order confirmation & sizing assistance',
      'Full mobile cart and streamlined checkout readiness',
      'Story-driven brand legacy section',
      'Lightweight high-definition image optimization'
    ],
    metrics: [
      { label: 'Cart Drop-off', value: '-35%' },
      { label: 'Page Load', value: '0.9s' },
      { label: 'Code Handover', value: 'Complete' }
    ],
    mockupContent: {
      badgeText: 'Automatic Caliber 80',
      heroTitle: 'Precision crafted for the obsessive minimalist.',
      heroSubtitle: 'Solid titanium case, anti-reflective sapphire crystal, and 48-hour mechanical power reserve.',
      ctaText: 'Order via WhatsApp / Checkout',
      previewCards: [
        { title: 'Chronograph 01 (Matte Black)', subtitle: 'Surgical grade 316L steel', metric: '₹18,500' },
        { title: 'Field Automatic (Sand)', subtitle: 'Hand-stitched Tuscan leather', metric: '₹14,900' },
        { title: 'Diver 300M (Ocean Indigo)', subtitle: 'Ceramic bezel & lume indices', metric: '₹22,000' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I run an e-commerce / direct-to-consumer brand. I want an online store with the design caliber of Nox Timepieces.'
  },
  {
    id: 'veda-wellness',
    title: 'VEDA INTEGRATED HEALTH',
    subtitle: 'Holistic Physiotherapy & Pain Recovery',
    industry: 'Healthcare & Wellness',
    category: ['Healthcare', 'Beauty & Wellness', 'Local Business'],
    projectType: 'Attimic Concept',
    description: 'Warm, empathetic clinical design for an integrative spinal rehab and sports medicine practice, turning chronic pain sufferers into booked patients.',
    primaryHighlight: 'Symptom Checker & Quick Consultation Flow',
    accentColor: '#14b8a6',
    themeStyle: 'editorial',
    challenge: 'Patients with persistent back or knee pain have seen multiple doctors and feel skeptical. Overly commercial or dry medical sites fail to build emotional confidence.',
    approach: 'Crafted a calming, evidence-backed layout featuring therapist bios, step-by-step recovery roadmaps, and immediate WhatsApp consultation triage.',
    experience: 'Visitors select their pain zone (Spine, Shoulder, Sports Injury), read about non-surgical treatment paths, and message the clinic directly on WhatsApp for an assessment.',
    outcome: 'Eliminated patient confusion and streamlined intake inquiries through targeted WhatsApp symptom messaging.',
    features: [
      'Visual condition breakdown (Spine, Joint, Posture, Sports Rehab)',
      'Doctor qualifications & clinical certifications spotlight',
      'WhatsApp fast-track inquiry with automated triage prompt',
      'Patient video testimonials & mobility outcome cards',
      'Clean accessibility-first typographic contrast'
    ],
    metrics: [
      { label: 'Patient Trust Score', value: 'High' },
      { label: 'Mobile UX', value: '100/100' },
      { label: 'Delivery', value: '3 Days' }
    ],
    mockupContent: {
      badgeText: 'Non-Surgical Rehabilitation',
      heroTitle: 'Restore pain-free movement without invasive surgery.',
      heroSubtitle: 'Evidence-based physical therapy, dry needling, and posture retraining in Indiranagar.',
      ctaText: 'Check Symptoms on WhatsApp',
      previewCards: [
        { title: 'Spinal Decompression', subtitle: 'Targeted relief for herniated discs' },
        { title: 'Post-Surgical Rehab', subtitle: 'Accelerated ACL & meniscus recovery' },
        { title: 'Ergonomic Posture Clinic', subtitle: 'Desk-worker neck & shoulder correction' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I have a clinic / wellness center and want a modern website like Veda Integrated Health.'
  },
  {
    id: 'vanguard-wealth',
    title: 'VANGUARD WEALTH ADVISORS',
    subtitle: 'Boutique Private Wealth & Family Office',
    industry: 'Professional Services',
    category: ['Professional Services', 'Corporate'],
    projectType: 'Attimic Concept',
    description: 'High-credibility digital headquarters for SEBI-registered portfolio managers and chartered tax consultants, built for institutional authority.',
    primaryHighlight: 'Fiduciary Credibility & Confidential Booking',
    accentColor: '#3b82f6',
    themeStyle: 'dark',
    challenge: 'Wealth management is 100% built on trust. Outdated, amateurish websites make high-net-worth clients question the financial acumen and security standards of the firm.',
    approach: 'Designed an authoritative, Swiss-banking inspired layout with restrained navy-black tones, crisp fiduciary disclosures, asset allocation philosophy, and private consultation scheduling.',
    experience: 'HNIs and business owners review investment philosophies, risk governance frameworks, and initiate discreet confidential discussions.',
    outcome: 'Positioned the boutique firm on equal footing with national investment banks, giving high-net-worth prospects complete confidence.',
    features: [
      'Transparent fiduciary fee & conflict-of-interest statement',
      'Private portfolio review WhatsApp concierge',
      'Regulatory compliance badges & partner credentials',
      'Research insights and white paper download gates',
      'Security-hardened static architecture'
    ],
    metrics: [
      { label: 'Credibility Perception', value: 'Elite' },
      { label: 'Compliance Ready', value: 'Yes' },
      { label: 'Fast Build', value: '4 Days' }
    ],
    mockupContent: {
      badgeText: 'Fiduciary Advisory',
      heroTitle: 'Preserving capital across market cycles and generations.',
      heroSubtitle: 'Unbiased portfolio management and estate structuring for business families with ₹5Cr+ liquid assets.',
      ctaText: 'Request Confidential Discussion',
      previewCards: [
        { title: 'Multi-Asset PMS', subtitle: 'Disciplined drawdown protection' },
        { title: 'Family Office Governance', subtitle: 'Intergenerational wealth transfer' },
        { title: 'Direct Indexing & Tax Alpha', subtitle: 'Custom institutional-grade mandates' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I run a financial/legal advisory firm. I want a website with the gravitas of Vanguard Wealth.'
  },
  {
    id: 'kore-athletics',
    title: 'KORE HIGH PERFORMANCE',
    subtitle: 'Elite Strength Lab & Private Coaching',
    industry: 'Fitness & Sports',
    category: ['Fitness', 'Local Business'],
    projectType: 'Attimic Concept',
    description: 'High-energy, conversion-optimized website for an exclusive athletic conditioning facility, designed to fill private coaching slots.',
    primaryHighlight: 'Class Schedule & 1-Click WhatsApp Trial Pass',
    accentColor: '#ef4444',
    themeStyle: 'dark',
    challenge: 'Gym and fitness websites are often cluttered with messy timetables, hidden prices, and dead forms, failing to capture motivated prospective members.',
    approach: 'Engineered an aggressive, athletic aesthetic with bold typography, real coaching metrics, equipment pedigree (Eleiko, Rogue), and a 1-tap WhatsApp free trial pass.',
    experience: 'Prospective members explore training blocks, coach certifications, gym tour photos, and claim their complimentary assessment on WhatsApp.',
    outcome: 'Turned casual fitness searchers into confirmed gym floor visits within minutes of landing on the site.',
    features: [
      'Interactive weekly class schedule with filterable slots',
      'Coach credentials and competitive powerlifting/crossfit backgrounds',
      '1-Tap WhatsApp "Claim Day Pass" button',
      'Facility walkthrough gallery with state-of-the-art equipment',
      'Clear membership tiers without hidden cancellation traps'
    ],
    metrics: [
      { label: 'Trial Signups', value: '+65%' },
      { label: 'Mobile Optimized', value: '100%' },
      { label: 'Turnaround', value: '3 Days' }
    ],
    mockupContent: {
      badgeText: 'Strength & Conditioning',
      heroTitle: 'No gimmicks. Real human adaptation and strength.',
      heroSubtitle: 'Olympic lifting platforms, specialized hypertrophy zones, and individualized programming in Bandra West.',
      ctaText: 'Claim Free Trial on WhatsApp',
      previewCards: [
        { title: 'Barbell Club', subtitle: 'Squat, bench & deadlift technical mastery' },
        { title: 'Metabolic Engine', subtitle: 'High-threshold conditioning & VO2 max' },
        { title: '1-on-1 Performance Coaching', subtitle: 'Direct coach feedback and nutrition audits' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I need a high-impact website for my gym / fitness studio like Kore Athletics.'
  },
  {
    id: 'apex-stone',
    title: 'APEX ARCHITECTURAL STONE',
    subtitle: 'Custom Stonework & Luxury Countertop Studio',
    industry: 'Local Business & Home Services',
    category: ['Local Business'],
    projectType: 'Attimic Concept',
    description: 'Tactile showroom website for a premier quartz, granite and Italian marble fabricator, driving showroom visits and contractor inquiries.',
    primaryHighlight: 'Slab Gallery & Instant WhatsApp Quote Estimator',
    accentColor: '#84cc16',
    themeStyle: 'light',
    challenge: 'Homeowners and interior designers want to see slab patterns, edge profiles, and pricing ranges before visiting an industrial stone yard.',
    approach: 'Built a museum-grade visual stone catalog with vein-matching previews, edge profile guides, and direct WhatsApp slab quote requests.',
    experience: 'Architects and homeowners select stone varieties, upload floor plans or rough kitchen dimensions to WhatsApp, and receive quotes in hours.',
    outcome: 'Doubled showroom visits by answering client design questions upfront and making slab quoting as simple as a WhatsApp message.',
    features: [
      'High-resolution stone catalog with marble, granite & sintered stone',
      'Edge profile and sink cutout selector guide',
      'WhatsApp "Send Kitchen Layout for Quote" prompt',
      'Commercial and residential past installations portfolio',
      'Contractor & interior designer trade partner portal info'
    ],
    metrics: [
      { label: 'Quote Velocity', value: '< 2 hrs' },
      { label: 'Local Visibility', value: 'High' },
      { label: 'Delivery', value: '4 Days' }
    ],
    mockupContent: {
      badgeText: 'Imported Marble & Quartz',
      heroTitle: 'Monolithic stone surfaces crafted for extraordinary spaces.',
      heroSubtitle: 'Direct importers of Carrara marble, Brazilian quartzite, and precision CNC edge profiling.',
      ctaText: 'Request Slab Quote on WhatsApp',
      previewCards: [
        { title: 'Calacatta Viola Marble', subtitle: 'Dramatic burgundy veining on warm ivory' },
        { title: 'Taj Mahal Quartzite', subtitle: 'Scratch-proof, heat-proof natural durability' },
        { title: 'Pure Black Granite', subtitle: 'Leathered finish for outdoor kitchens' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I run a local fabrication/home services business. I want a website like Apex Stone.'
  },
  {
    id: 'synthetix-ai',
    title: 'SYNTHETIX TECH',
    subtitle: 'Next-Gen Autonomous Agent Orchestration',
    industry: 'Technology & Startup',
    category: ['Startup'],
    projectType: 'Attimic Concept',
    description: 'Futuristic, developer-ready product landing page explaining complex enterprise AI architecture in crisp, legible visual workflows.',
    primaryHighlight: 'Interactive Workflow Demo & Founder WhatsApp Call',
    accentColor: '#38bdf8',
    themeStyle: 'dark',
    challenge: 'Deep-tech startups struggle to communicate value to both non-technical executive buyers and discerning senior developers.',
    approach: 'Engineered a dark futuristic aesthetic with interactive node diagrams, live benchmark figures, and immediate WhatsApp pilot booking for CTOs.',
    experience: 'Visitors see an animated architectural diagram, understand latency and reliability gains, and book an immediate technical pilot.',
    outcome: 'Simplified complex distributed technology into an irresistible business proposition for enterprise leaders.',
    features: [
      'Interactive architecture pipeline visualization',
      'Code snippet previews with one-click copy',
      'Direct WhatsApp pilot request line for engineering leaders',
      'Security & SOC2 readiness checklist',
      'Sub-second rendering performance'
    ],
    metrics: [
      { label: 'Product Clarity', value: 'Instant' },
      { label: 'Tech Stack', value: 'Modern React' },
      { label: 'Turnaround', value: '5 Days' }
    ],
    mockupContent: {
      badgeText: 'Enterprise AI Infrastructure',
      heroTitle: 'Deploy autonomous agents that reason, execute, and verify.',
      heroSubtitle: 'Zero-latency memory orchestration and sub-agent coordination for enterprise operations.',
      ctaText: 'Schedule Technical Pilot',
      previewCards: [
        { title: 'Distributed Context Fabric', subtitle: 'Synchronize 2M+ tokens with zero latency' },
        { title: 'Self-Correcting Sandboxes', subtitle: 'Deterministic code execution with rollback' },
        { title: 'Enterprise Audit Trail', subtitle: 'Full decision transparency and compliance logs' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, we are a software startup and need an elite product website like Synthetix.'
  },
  {
    id: 'dr-vance-brand',
    title: 'DR. ELENA VANCE',
    subtitle: 'Keynote Speaker, Neuroscientist & Author',
    industry: 'Personal Brand & Executive',
    category: ['Personal Brand', 'Professional Services'],
    projectType: 'Attimic Concept',
    description: 'High-authority personal brand platform for an international speaker and corporate advisor, designed to command five-figure keynote fees.',
    primaryHighlight: 'Keynote Reel Showcase & WhatsApp Speaker Booking',
    accentColor: '#a855f7',
    themeStyle: 'editorial',
    challenge: 'Speakers and thought leaders lose high-paying conference invitations when their personal website looks amateurish or self-made.',
    approach: 'Constructed an editorial layout reminiscent of The New Yorker and Wired, featuring press quotes, video keynote highlights, and a speaker booking concierge.',
    experience: 'Conference organizers watch keynote highlights, download the speaker one-sheet, and message the management team on WhatsApp in seconds.',
    outcome: 'Cemented international thought-leadership status and streamlined keynote inquiry responses.',
    features: [
      'Interactive keynote video showcase with audience size metrics',
      'Direct WhatsApp speaker management booking channel',
      'Downloadable speaker kit & high-res press assets',
      'Book publication showcase with direct order links',
      'Client logos including Fortune 500 summits'
    ],
    metrics: [
      { label: 'Booking Rate', value: 'Premier' },
      { label: 'Clean Code', value: '100%' },
      { label: 'Delivery', value: '3 Days' }
    ],
    mockupContent: {
      badgeText: 'Global Keynote Speaker',
      heroTitle: 'The neuroscience of high-stakes executive decision making.',
      heroSubtitle: 'Bestselling author and consultant advising Fortune 100 boards on cognitive resilience and AI augmentation.',
      ctaText: 'Book for Keynote on WhatsApp',
      previewCards: [
        { title: 'The Adaptive Brain', subtitle: 'Lead through exponential technological change' },
        { title: 'Focus in the Age of Noise', subtitle: 'Attention economics for senior executive teams' },
        { title: 'Published Works', subtitle: 'Over 250,000 copies sold worldwide across 14 languages' }
      ]
    },
    whatsappMessage: 'Hi Attimic Web, I am building my personal brand / speaker website and want a platform like Dr. Elena Vance.'
  }
];
