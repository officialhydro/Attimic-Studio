import { useEffect, useState } from 'react';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_HOMEPAGE_CONTENT,
  DEFAULT_WEBSITE_SETTINGS,
  fetchAboutContent,
  fetchHomepageContent,
  fetchPublishedFaqs,
  fetchPublishedIndustries,
  fetchPublishedProjectById,
  fetchPublishedProjects,
  fetchPublishedServices,
  fetchWebsiteSettings,
  type AboutContentData,
  type HomepageContentData,
  type WebsiteSettingsData,
} from '../lib/contentService';
import { portfolioProjects } from '../data/portfolioData';
import { servicesData } from '../data/servicesData';
import { industriesData } from '../data/industriesData';
import { faqData } from '../data/faqData';
import type { FAQItem, IndustryCardItem, PortfolioProject, ServiceItem } from '../types';

function useAsyncData<T>(fetcher: () => Promise<T>, initialValue: T) {
  const [data, setData] = useState<T>(initialValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetcher()
      .then((result) => {
        if (active) setData(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetcher]);

  return { data, loading };
}

export function useProjects() {
  return useAsyncData<PortfolioProject[]>(
    fetchPublishedProjects,
    isSupabaseConfigured ? [] : portfolioProjects
  );
}

export function useProjectById(id: string | undefined) {
  const [project, setProject] = useState<PortfolioProject | null>(() =>
    !isSupabaseConfigured && id ? portfolioProjects.find((p) => p.id === id) ?? null : null
  );
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) {
      setProject(null);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    if (isSupabaseConfigured) {
      setProject(null);
    }
    fetchPublishedProjectById(id)
      .then((result) => {
        if (active) setProject(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { project, loading };
}

export function useServices() {
  return useAsyncData<ServiceItem[]>(fetchPublishedServices, servicesData);
}

export function useIndustries() {
  return useAsyncData<IndustryCardItem[]>(fetchPublishedIndustries, industriesData);
}

export function useFaqs() {
  return useAsyncData<FAQItem[]>(fetchPublishedFaqs, faqData);
}

export function useHomepageContent() {
  return useAsyncData<HomepageContentData>(fetchHomepageContent, DEFAULT_HOMEPAGE_CONTENT);
}

export function useAboutContent() {
  return useAsyncData<AboutContentData>(fetchAboutContent, DEFAULT_ABOUT_CONTENT);
}

export function useWebsiteSettings() {
  return useAsyncData<WebsiteSettingsData>(fetchWebsiteSettings, DEFAULT_WEBSITE_SETTINGS);
}
