export type ProjectType = 'Attimic Concept' | 'Real Project';

export type IndustryCategory =
  | 'All'
  | 'Local Business'
  | 'Healthcare'
  | 'Dental'
  | 'Restaurant'
  | 'Real Estate'
  | 'Beauty & Wellness'
  | 'Fitness'
  | 'Professional Services'
  | 'E-commerce'
  | 'Startup'
  | 'Corporate'
  | 'Personal Brand';

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  industry: string;
  category: IndustryCategory[];
  projectType: ProjectType;
  description: string;
  primaryHighlight: string;
  accentColor: string;
  themeStyle: 'dark' | 'light' | 'editorial';
  challenge: string;
  approach: string;
  experience: string;
  outcome: string;
  features: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  mockupContent: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    badgeText: string;
    previewCards: {
      title: string;
      subtitle: string;
      metric?: string;
    }[];
  };
  whatsappMessage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  turnaroundTime: string;
  startingPrice: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  keyChallenge: string;
  conversionSolution: string;
  keyTriggers: string[];
  sampleProject: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}
