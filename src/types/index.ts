export type MediaType = 'Images' | 'Videos' | 'Others';

export type IndustryCategory =
  | 'All Projects'
  | 'E-commerce'
  | 'Luxury'
  | 'Beauty & Skincare'
  | 'Fashion'
  | 'Food & Restaurant'
  | 'Lifestyle'
  | 'Health & Fitness'
  | 'Technology'
  | 'Other Industries';

export type ServiceType =
  | 'Image Advertising'
  | 'Video Advertising'
  | 'Product Creative'
  | 'Creative Direction';

export interface GalleryAsset {
  type: 'image' | 'video';
  url: string;
  alt: string;
  caption?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  brandName: string;
  industry: Exclude<IndustryCategory, 'All Projects'>;
  categories: Exclude<IndustryCategory, 'All Projects'>[];
  serviceType: ServiceType;
  mediaType: MediaType;
  thumbnail: string;
  thumbnailAlt: string;
  gallery: GalleryAsset[];
  description: string;
  creativeObjectives: string[];
  deliverables: string[];
  tags: string[];
  featured: boolean;
  isDemoSample: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: ServiceType;
  headline: string;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
  visual: string;
  visualAlt: string;
  mediaBadge: string;
}

export interface IndustryCardItem {
  id: string;
  name: string;
  filterCategory: IndustryCategory;
  visual: string;
  visualAlt: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
