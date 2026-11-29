import { isSupabaseConfigured, supabase } from './supabase';
import { portfolioProjects } from '../data/portfolioData';
import { servicesData } from '../data/servicesData';
import { industriesData } from '../data/industriesData';
import { faqData } from '../data/faqData';
import { siteConfig } from '../data/siteConfig';
import type {
  FAQItem,
  GalleryAsset,
  IndustryCardItem,
  IndustryCategory,
  MediaType,
  PortfolioProject,
  ServiceItem,
  ServiceType,
} from '../types';

export interface HomepageContentData {
  heroBadge: string;
  heroHeadline: string;
  heroDescription: string;
  heroImageUrl: string;
  heroVideoUrl: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  selectedWorkHeading: string;
  whatWeDoHeading: string;
  whyChooseHeading: string;
  whyChooseItems: Array<{ title: string; description: string }>;
  philosophyHeading: string;
  philosophyAccentText: string;
  philosophyDescription: string;
  finalCtaHeadline: string;
  finalCtaSupporting: string;
  finalCtaLabel: string;
}

export interface AboutContentData {
  heroLabel: string;
  heroHeadline: string;
  heroDescription: string;
  heroImageUrl: string;
  whoWeAreHeading: string;
  whoWeAreParagraphs: string[];
  philosophyHeading: string;
  philosophyDescription: string;
  beliefsHeading: string;
  beliefs: Array<{ title: string; description: string }>;
  approachHeading: string;
  approachSteps: Array<{ number: string; title: string; description: string }>;
  finalCtaHeadline: string;
}

export interface WebsiteSettingsData {
  brandName: string;
  businessName: string;
  tagline: string;
  contactEmail: string;
  isPlaceholderEmail: boolean;
  instagramUrl: string;
  behanceUrl: string;
  linkedinUrl: string;
  copyrightYear: number;
  logoUrl: string;
  faviconUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoOgImageUrl: string;
}

export interface ContactInquiryInput {
  fullName: string;
  workEmail: string;
  brandName: string;
  websiteOrSocial: string;
  serviceRequired: string;
  budget: string;
  timeline: string;
  description: string;
}

function mapProjectRow(row: Record<string, unknown>): PortfolioProject {
  return {
    id: String(row.id),
    title: String(row.title),
    tagline: typeof row.tagline === 'string' ? row.tagline : '',
    brandName: String(row.brand_name),
    industry: row.industry as Exclude<IndustryCategory, 'All Projects'>,
    categories: Array.isArray(row.categories)
      ? (row.categories as Exclude<IndustryCategory, 'All Projects'>[])
      : [],
    serviceType: row.service_type as ServiceType,
    mediaType: row.media_type as MediaType,
    thumbnail: String(row.thumbnail_url),
    thumbnailAlt: String(row.thumbnail_alt || row.title),
    gallery: Array.isArray(row.gallery) ? (row.gallery as GalleryAsset[]) : [],
    description: String(row.description),
    creativeApproach: typeof row.creative_approach === 'string' ? row.creative_approach : '',
    creativeObjectives: Array.isArray(row.creative_objectives)
      ? (row.creative_objectives as string[])
      : [],
    deliverables: Array.isArray(row.deliverables) ? (row.deliverables as string[]) : [],
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    additionalInfo: typeof row.additional_info === 'string' ? row.additional_info : '',
    seoTitle: typeof row.seo_title === 'string' ? row.seo_title : '',
    seoDescription: typeof row.seo_description === 'string' ? row.seo_description : '',
    seoImageUrl: typeof row.seo_image_url === 'string' ? row.seo_image_url : '',
    previousSlugs: Array.isArray(row.previous_slugs) ? (row.previous_slugs as string[]) : [],
    relatedProjectIds: Array.isArray(row.related_project_ids)
      ? (row.related_project_ids as string[])
      : [],
    featured: Boolean(row.featured),
    isDemoSample: Boolean(row.is_demo_sample),
  };
}

function mapServiceRow(row: Record<string, unknown>): ServiceItem {
  const id = String(row.id);
  const rawVisual = String(row.visual_url);
  const visual =
    id === 'image-ad-creatives' && rawVisual === '/images/work-protein.jpg'
      ? '/images/service-image-ads.jpg'
      : id === 'video-ad-creatives' && rawVisual === '/images/work-perfume.jpg'
        ? '/images/service-video-ads.jpg'
        : id === 'product-creatives' && rawVisual === '/images/work-skincare.jpg'
          ? '/images/service-product-creatives.jpg'
          : id === 'social-media-creatives' && rawVisual === '/images/work-fashion.jpg'
            ? '/images/service-social-media.jpg'
            : rawVisual;

  return {
    id,
    number: String(row.number),
    title: row.title as ServiceType,
    headline: String(row.headline),
    shortDescription: String(row.short_description),
    detailedDescription: String(row.detailed_description),
    deliverables: Array.isArray(row.deliverables) ? (row.deliverables as string[]) : [],
    visual,
    visualAlt: String(row.visual_alt || row.title),
    mediaBadge: String(row.media_badge || ''),
  };
}

function mapIndustryRow(row: Record<string, unknown>): IndustryCardItem {
  return {
    id: String(row.id),
    name: String(row.name),
    filterCategory: row.filter_category as IndustryCategory,
    visual: String(row.visual_url),
    visualAlt: String(row.visual_alt || row.name),
    description: String(row.description),
  };
}

export async function fetchPublishedProjects(): Promise<PortfolioProject[]> {
  if (!supabase) return portfolioProjects;
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[ATTIMIC] Failed to fetch published projects from Supabase:', error.message);
    return portfolioProjects;
  }
  if (!data || data.length === 0) {
    return portfolioProjects;
  }
  return data.map(mapProjectRow);
}

export async function fetchPublishedProjectById(id: string): Promise<PortfolioProject | null> {
  if (!supabase) {
    return portfolioProjects.find((p) => p.id === id) ?? null;
  }
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .eq('published', true)
    .maybeSingle();

  if (!error && data) {
    return mapProjectRow(data);
  }

  // Fallback: check previous_slugs for preserved old URLs after slug changes (if migration applied)
  try {
    const { data: redirectMatch, error: redirectError } = await supabase
      .from('projects')
      .select('*')
      .contains('previous_slugs', [id])
      .eq('published', true)
      .maybeSingle();

    if (!redirectError && redirectMatch) {
      return mapProjectRow(redirectMatch);
    }
  } catch {
    // Ignore if previous_slugs column is not yet migrated
  }

  return portfolioProjects.find((p) => p.id === id) ?? null;
}

export async function fetchPublishedServices(): Promise<ServiceItem[]> {
  if (!supabase) return servicesData;
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return servicesData;
  }
  return data.map(mapServiceRow);
}

export async function fetchPublishedIndustries(): Promise<IndustryCardItem[]> {
  if (!supabase) return industriesData;
  const { data, error } = await supabase
    .from('industries')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return industriesData;
  }
  return data.map(mapIndustryRow);
}

export async function fetchPublishedFaqs(): Promise<FAQItem[]> {
  if (!supabase) return faqData;
  const { data, error } = await supabase
    .from('faqs')
    .select('question, answer')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return faqData;
  }
  return data.map((row) => ({
    question: String(row.question),
    answer: String(row.answer),
  }));
}

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContentData = {
  heroBadge: 'Creative Studio',
  heroHeadline: 'WE BUILD CREATIVES THAT SELL.',
  heroDescription:
    'ATTIMIC is an independent creative studio crafting high-impact advertising creatives, product visuals, and campaign direction for modern brands ready to stand out.',
  heroImageUrl: '/images/hero-campaign.jpg',
  heroVideoUrl: '',
  heroPrimaryCtaLabel: 'Explore Our Work',
  heroSecondaryCtaLabel: 'Start a Project',
  selectedWorkHeading: 'Our Recent Works',
  whatWeDoHeading: 'ATTIMIC Builds Creatives That Sell.',
  whyChooseHeading: 'Not Just Design. A Higher Creative Standard.',
  whyChooseItems: [
    {
      title: 'Concept-Driven Creativity',
      description:
        'Every campaign begins with a clear, original idea—ensuring visuals communicate a message rather than simply decorating a frame.',
    },
    {
      title: 'Attention to Detail',
      description:
        'From lighting falloff and material texture to typographic balance, we refine every pixel before a single asset is delivered.',
    },
    {
      title: 'Brand-Focused Approach',
      description:
        'We build creatives around your product positioning and audience expectations so your brand feels cohesive and unmistakable.',
    },
    {
      title: 'Consistent Creative Quality',
      description:
        'Whether producing a single hero visual or a full multi-format campaign, every deliverable meets the same studio standard.',
    },
  ],
  philosophyHeading: 'Creativity That Sets',
  philosophyAccentText: 'the Standard.',
  philosophyDescription:
    'In a market saturated with noise, intentional art direction and sharp creative execution are what separate memorable brands from everything else.',
  finalCtaHeadline: 'WANT TO SET THE STANDARD?',
  finalCtaSupporting: "Let's create something that makes your brand shine.",
  finalCtaLabel: 'Start a Project',
};

export async function fetchHomepageContent(): Promise<HomepageContentData> {
  if (!supabase) return DEFAULT_HOMEPAGE_CONTENT;
  const { data, error } = await supabase
    .from('homepage_content')
    .select('*')
    .eq('id', 'default')
    .eq('published', true)
    .maybeSingle();

  if (error || !data) return DEFAULT_HOMEPAGE_CONTENT;

  return {
    heroBadge: String(data.hero_badge),
    heroHeadline: String(data.hero_headline),
    heroDescription: String(data.hero_description),
    heroImageUrl: String(data.hero_image_url),
    heroVideoUrl: String(data.hero_video_url || ''),
    heroPrimaryCtaLabel: String(data.hero_primary_cta_label || 'Explore Our Work'),
    heroSecondaryCtaLabel: String(data.hero_secondary_cta_label || 'Start a Project'),
    selectedWorkHeading: String(data.selected_work_heading),
    whatWeDoHeading: String(data.what_we_do_heading),
    whyChooseHeading: String(data.why_choose_heading),
    whyChooseItems: Array.isArray(data.why_choose_items)
      ? (data.why_choose_items as Array<{ title: string; description: string }>)
      : DEFAULT_HOMEPAGE_CONTENT.whyChooseItems,
    philosophyHeading: String(data.philosophy_heading),
    philosophyAccentText: String(data.philosophy_accent_text),
    philosophyDescription: String(data.philosophy_description),
    finalCtaHeadline: String(data.final_cta_headline),
    finalCtaSupporting: String(data.final_cta_supporting),
    finalCtaLabel: String(data.final_cta_label || 'Start a Project'),
  };
}

export const DEFAULT_ABOUT_CONTENT: AboutContentData = {
  heroLabel: 'ABOUT ATTIMIC',
  heroHeadline: 'Behind Every Great Creative Is a Great Idea.',
  heroDescription:
    'ATTIMIC is an independent creative studio focused on distinctive advertising creatives and visual experiences for modern brands.',
  heroImageUrl: '/images/about-studio.jpg',
  whoWeAreHeading: 'Built for Modern Brands.',
  whoWeAreParagraphs: [
    'ATTIMIC Creative Studio is an independent studio specializing in advertising creatives, product visuals, video advertising, and creative direction.',
    'We work with ambitious consumer brands across e-commerce, luxury, beauty, fitness, food, fashion, and technology—helping them present their products with clarity, restraint, and unmistakable visual impact.',
    'Rather than producing generic, high-volume templates, we focus on intentional art direction and craft so every asset strengthens how your brand is perceived.',
  ],
  philosophyHeading: 'Creativity Is the Strategy. Design Is the Execution.',
  philosophyDescription:
    'Great visual communication is never accidental. It begins with a sharp idea, evolves through disciplined visual storytelling, and lands through thoughtful execution that respects both the product and the viewer.',
  beliefsHeading: 'Core Principles',
  beliefs: [
    {
      title: 'Ideas before execution',
      description:
        'Strong visuals start with a clear concept. Before lighting a product or cutting a frame, we define what the creative needs to say.',
    },
    {
      title: 'Quality over quantity',
      description: 'One memorable, well-crafted creative outperforms dozens of forgettable assets.',
    },
    {
      title: 'Purposeful visual communication',
      description:
        'Every composition, color choice, and typographic hierarchy exists to clarify value and earn attention.',
    },
    {
      title: 'Attention to detail',
      description:
        'Subtle refinements in shadow, proportion, and pacing are what elevate a campaign from good to unmistakable.',
    },
    {
      title: 'Continuous creative improvement',
      description:
        'Visual culture moves fast. We study craft, test new techniques, and sharpen our standards with every project.',
    },
  ],
  approachHeading: 'How We Work',
  approachSteps: [
    {
      number: '01',
      title: 'Understand',
      description:
        'We study your product, brand positioning, and audience so every creative decision is grounded in context.',
    },
    {
      number: '02',
      title: 'Imagine',
      description:
        'We explore visual directions, mood, lighting, and campaign concepts tailored to your brand identity.',
    },
    {
      number: '03',
      title: 'Create',
      description:
        'We bring the selected concept to life across advertising stills, video creatives, or product compositions.',
    },
    {
      number: '04',
      title: 'Refine',
      description:
        'We polish every detail and format deliverables cleanly for the platforms where your brand shows up.',
    },
  ],
  finalCtaHeadline: "Let's Build Something Worth Noticing.",
};

export async function fetchAboutContent(): Promise<AboutContentData> {
  if (!supabase) return DEFAULT_ABOUT_CONTENT;
  const { data, error } = await supabase
    .from('about_content')
    .select('*')
    .eq('id', 'default')
    .eq('published', true)
    .maybeSingle();

  if (error || !data) return DEFAULT_ABOUT_CONTENT;

  return {
    heroLabel: String(data.hero_label),
    heroHeadline: String(data.hero_headline),
    heroDescription: String(data.hero_description),
    heroImageUrl: String(data.hero_image_url),
    whoWeAreHeading: String(data.who_we_are_heading),
    whoWeAreParagraphs: Array.isArray(data.who_we_are_paragraphs)
      ? (data.who_we_are_paragraphs as string[])
      : DEFAULT_ABOUT_CONTENT.whoWeAreParagraphs,
    philosophyHeading: String(data.philosophy_heading),
    philosophyDescription: String(data.philosophy_description),
    beliefsHeading: String(data.beliefs_heading),
    beliefs: Array.isArray(data.beliefs)
      ? (data.beliefs as Array<{ title: string; description: string }>)
      : DEFAULT_ABOUT_CONTENT.beliefs,
    approachHeading: String(data.approach_heading),
    approachSteps: Array.isArray(data.approach_steps)
      ? (data.approach_steps as Array<{ number: string; title: string; description: string }>)
      : DEFAULT_ABOUT_CONTENT.approachSteps,
    finalCtaHeadline: String(data.final_cta_headline),
  };
}

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettingsData = {
  brandName: siteConfig.brandName,
  businessName: siteConfig.businessName,
  tagline: siteConfig.tagline,
  contactEmail: siteConfig.contact.email,
  isPlaceholderEmail: siteConfig.contact.isPlaceholderEmail,
  instagramUrl: siteConfig.contact.instagram,
  behanceUrl: siteConfig.contact.behance,
  linkedinUrl: siteConfig.contact.linkedin,
  copyrightYear: siteConfig.copyrightYear,
  logoUrl: '',
  faviconUrl: '',
  seoTitle: 'ATTIMIC Creative Studio',
  seoDescription:
    'ATTIMIC is an independent creative studio specializing in advertising creatives, product visuals, video advertising, and creative direction for modern brands.',
  seoOgImageUrl: '/images/hero-campaign.jpg',
};

export async function fetchWebsiteSettings(): Promise<WebsiteSettingsData> {
  if (!supabase) return DEFAULT_WEBSITE_SETTINGS;
  const { data, error } = await supabase
    .from('website_settings')
    .select('*')
    .eq('id', 'default')
    .eq('published', true)
    .maybeSingle();

  if (error || !data) return DEFAULT_WEBSITE_SETTINGS;

  return {
    brandName: String(data.brand_name),
    businessName: String(data.business_name),
    tagline: String(data.tagline),
    contactEmail: String(data.contact_email),
    isPlaceholderEmail: Boolean(data.is_placeholder_email),
    instagramUrl: String(data.instagram_url || ''),
    behanceUrl: String(data.behance_url || ''),
    linkedinUrl: String(data.linkedin_url || ''),
    copyrightYear: Number(data.copyright_year) || siteConfig.copyrightYear,
    logoUrl: String(data.logo_url || ''),
    faviconUrl: String(data.favicon_url || ''),
    seoTitle: String(data.seo_title || DEFAULT_WEBSITE_SETTINGS.seoTitle),
    seoDescription: String(data.seo_description || DEFAULT_WEBSITE_SETTINGS.seoDescription),
    seoOgImageUrl: String(data.seo_og_image_url || DEFAULT_WEBSITE_SETTINGS.seoOgImageUrl),
  };
}

export async function submitContactInquiry(input: ContactInquiryInput): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { error } = await supabase.from('contact_inquiries').insert({
    full_name: input.fullName.trim(),
    work_email: input.workEmail.trim(),
    brand_name: input.brandName.trim(),
    website_or_social: input.websiteOrSocial.trim(),
    service_required: input.serviceRequired,
    budget: input.budget,
    timeline: input.timeline,
    description: input.description.trim(),
    status: 'new',
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function testSupabaseConnection(): Promise<{
  configured: boolean;
  connected: boolean;
  error?: string;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      configured: false,
      connected: false,
      error: 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables.',
    };
  }

  const { error } = await supabase
    .from('website_settings')
    .select('id')
    .limit(1);

  if (error) {
    return {
      configured: true,
      connected: false,
      error: error.message,
    };
  }

  return { configured: true, connected: true };
}
