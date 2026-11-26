import { supabase } from './supabase';
import type { StudioBucket } from './storage';
import type { AboutContentData, HomepageContentData, WebsiteSettingsData } from './contentService';
import type { GalleryAsset, IndustryCategory, MediaType, ServiceType } from '../types';

function requireSupabase() {
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

// ============================================================================
// 1. Projects
// ============================================================================
export interface AdminProjectRecord {
  id: string;
  title: string;
  brand_name: string;
  industry: Exclude<IndustryCategory, 'All Projects'>;
  categories: Exclude<IndustryCategory, 'All Projects'>[];
  service_type: ServiceType;
  media_type: MediaType;
  thumbnail_url: string;
  thumbnail_alt: string;
  gallery: GalleryAsset[];
  description: string;
  creative_objectives: string[];
  deliverables: string[];
  tags: string[];
  featured: boolean;
  is_demo_sample: boolean;
  published: boolean;
  sort_order: number;
}

export async function adminFetchAllProjects(): Promise<AdminProjectRecord[]> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminProjectRecord[];
}

export async function adminUpsertProject(project: AdminProjectRecord): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('projects').upsert(project, { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function adminUpdateProjectFlags(
  id: string,
  patch: Partial<Pick<AdminProjectRecord, 'published' | 'featured'>>
): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('projects').update(patch).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminDeleteProject(id: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// 2. Services
// ============================================================================
export interface AdminServiceRecord {
  id: string;
  number: string;
  title: string;
  headline: string;
  short_description: string;
  detailed_description: string;
  deliverables: string[];
  visual_url: string;
  visual_alt: string;
  media_badge: string;
  published: boolean;
  sort_order: number;
}

export async function adminFetchAllServices(): Promise<AdminServiceRecord[]> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminServiceRecord[];
}

export async function adminUpsertService(service: AdminServiceRecord): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('services').upsert(service, { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function adminUpdateServiceOrder(id: string, sort_order: number): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('services').update({ sort_order }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminToggleServicePublish(id: string, published: boolean): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('services').update({ published }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminDeleteService(id: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('services').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// 3. Industries
// ============================================================================
export interface AdminIndustryRecord {
  id: string;
  name: string;
  filter_category: string;
  visual_url: string;
  visual_alt: string;
  description: string;
  published: boolean;
  sort_order: number;
}

export async function adminFetchAllIndustries(): Promise<AdminIndustryRecord[]> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('industries')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminIndustryRecord[];
}

export async function adminUpsertIndustry(industry: AdminIndustryRecord): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('industries').upsert(industry, { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function adminDeleteIndustry(id: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('industries').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// 4. Homepage Content
// ============================================================================
export async function adminFetchHomepage(): Promise<{ data: HomepageContentData; published: boolean }> {
  const sb = requireSupabase();
  const { data, error } = await sb.from('homepage_content').select('*').eq('id', 'default').single();
  if (error) throw new Error(error.message);
  return {
    published: Boolean(data.published),
    data: {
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
      whyChooseItems: Array.isArray(data.why_choose_items) ? data.why_choose_items : [],
      philosophyHeading: String(data.philosophy_heading),
      philosophyAccentText: String(data.philosophy_accent_text),
      philosophyDescription: String(data.philosophy_description),
      finalCtaHeadline: String(data.final_cta_headline),
      finalCtaSupporting: String(data.final_cta_supporting),
      finalCtaLabel: String(data.final_cta_label || 'Start a Project'),
    },
  };
}

export async function adminSaveHomepage(
  payload: HomepageContentData,
  published: boolean
): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('homepage_content').upsert(
    {
      id: 'default',
      hero_badge: payload.heroBadge,
      hero_headline: payload.heroHeadline,
      hero_description: payload.heroDescription,
      hero_image_url: payload.heroImageUrl,
      hero_video_url: payload.heroVideoUrl,
      hero_primary_cta_label: payload.heroPrimaryCtaLabel,
      hero_secondary_cta_label: payload.heroSecondaryCtaLabel,
      selected_work_heading: payload.selectedWorkHeading,
      what_we_do_heading: payload.whatWeDoHeading,
      why_choose_heading: payload.whyChooseHeading,
      why_choose_items: payload.whyChooseItems,
      philosophy_heading: payload.philosophyHeading,
      philosophy_accent_text: payload.philosophyAccentText,
      philosophy_description: payload.philosophyDescription,
      final_cta_headline: payload.finalCtaHeadline,
      final_cta_supporting: payload.finalCtaSupporting,
      final_cta_label: payload.finalCtaLabel,
      published,
    },
    { onConflict: 'id' }
  );
  if (error) throw new Error(error.message);
}

// ============================================================================
// 5. About Content
// ============================================================================
export async function adminFetchAbout(): Promise<{ data: AboutContentData; published: boolean }> {
  const sb = requireSupabase();
  const { data, error } = await sb.from('about_content').select('*').eq('id', 'default').single();
  if (error) throw new Error(error.message);
  return {
    published: Boolean(data.published),
    data: {
      heroLabel: String(data.hero_label),
      heroHeadline: String(data.hero_headline),
      heroDescription: String(data.hero_description),
      heroImageUrl: String(data.hero_image_url),
      whoWeAreHeading: String(data.who_we_are_heading),
      whoWeAreParagraphs: Array.isArray(data.who_we_are_paragraphs) ? data.who_we_are_paragraphs : [],
      philosophyHeading: String(data.philosophy_heading),
      philosophyDescription: String(data.philosophy_description),
      beliefsHeading: String(data.beliefs_heading),
      beliefs: Array.isArray(data.beliefs) ? data.beliefs : [],
      approachHeading: String(data.approach_heading),
      approachSteps: Array.isArray(data.approach_steps) ? data.approach_steps : [],
      finalCtaHeadline: String(data.final_cta_headline),
    },
  };
}

export async function adminSaveAbout(payload: AboutContentData, published: boolean): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('about_content').upsert(
    {
      id: 'default',
      hero_label: payload.heroLabel,
      hero_headline: payload.heroHeadline,
      hero_description: payload.heroDescription,
      hero_image_url: payload.heroImageUrl,
      who_we_are_heading: payload.whoWeAreHeading,
      who_we_are_paragraphs: payload.whoWeAreParagraphs,
      philosophy_heading: payload.philosophyHeading,
      philosophy_description: payload.philosophyDescription,
      beliefs_heading: payload.beliefsHeading,
      beliefs: payload.beliefs,
      approach_heading: payload.approachHeading,
      approach_steps: payload.approachSteps,
      final_cta_headline: payload.finalCtaHeadline,
      published,
    },
    { onConflict: 'id' }
  );
  if (error) throw new Error(error.message);
}

// ============================================================================
// 6. FAQs
// ============================================================================
export interface AdminFaqRecord {
  id?: string;
  question: string;
  answer: string;
  published: boolean;
  sort_order: number;
}

export async function adminFetchAllFaqs(): Promise<AdminFaqRecord[]> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminFaqRecord[];
}

export async function adminUpsertFaq(faq: AdminFaqRecord): Promise<void> {
  const sb = requireSupabase();
  if (faq.id) {
    const { error } = await sb
      .from('faqs')
      .update({
        question: faq.question,
        answer: faq.answer,
        published: faq.published,
        sort_order: faq.sort_order,
      })
      .eq('id', faq.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await sb.from('faqs').insert({
      question: faq.question,
      answer: faq.answer,
      published: faq.published,
      sort_order: faq.sort_order,
    });
    if (error) throw new Error(error.message);
  }
}

export async function adminUpdateFaqOrder(id: string, sort_order: number): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('faqs').update({ sort_order }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminDeleteFaq(id: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('faqs').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// 7. Website Settings
// ============================================================================
export async function adminFetchSettings(): Promise<{ data: WebsiteSettingsData; published: boolean }> {
  const sb = requireSupabase();
  const { data, error } = await sb.from('website_settings').select('*').eq('id', 'default').single();
  if (error) throw new Error(error.message);
  return {
    published: Boolean(data.published),
    data: {
      brandName: String(data.brand_name),
      businessName: String(data.business_name),
      tagline: String(data.tagline),
      contactEmail: String(data.contact_email),
      isPlaceholderEmail: Boolean(data.is_placeholder_email),
      instagramUrl: String(data.instagram_url || ''),
      behanceUrl: String(data.behance_url || ''),
      linkedinUrl: String(data.linkedin_url || ''),
      copyrightYear: Number(data.copyright_year) || 2026,
      logoUrl: String(data.logo_url || ''),
      faviconUrl: String(data.favicon_url || ''),
      seoTitle: String(data.seo_title || ''),
      seoDescription: String(data.seo_description || ''),
      seoOgImageUrl: String(data.seo_og_image_url || ''),
    },
  };
}

export async function adminSaveSettings(
  payload: WebsiteSettingsData,
  published = true
): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.from('website_settings').upsert(
    {
      id: 'default',
      brand_name: payload.brandName,
      business_name: payload.businessName,
      tagline: payload.tagline,
      contact_email: payload.contactEmail,
      is_placeholder_email: payload.isPlaceholderEmail,
      instagram_url: payload.instagramUrl,
      behance_url: payload.behanceUrl,
      linkedin_url: payload.linkedinUrl,
      copyright_year: payload.copyrightYear,
      logo_url: payload.logoUrl,
      favicon_url: payload.faviconUrl,
      seo_title: payload.seoTitle,
      seo_description: payload.seoDescription,
      seo_og_image_url: payload.seoOgImageUrl,
      published,
    },
    { onConflict: 'id' }
  );
  if (error) throw new Error(error.message);
}

// ============================================================================
// 8. Media Library (Supabase Storage)
// ============================================================================
export interface MediaLibraryItem {
  bucket: StudioBucket;
  name: string;
  path: string;
  publicUrl: string;
  size: number;
  mimeType: string;
  createdAt: string;
}

export async function adminListBucketMedia(bucket: StudioBucket): Promise<MediaLibraryItem[]> {
  const sb = requireSupabase();
  const { data: folders, error } = await sb.storage.from(bucket).list('', {
    limit: 100,
    sortBy: { column: 'created_at', order: 'desc' },
  });
  if (error) throw new Error(error.message);

  const items: MediaLibraryItem[] = [];
  for (const entry of folders ?? []) {
    if (entry.id) {
      const { data: urlData } = sb.storage.from(bucket).getPublicUrl(entry.name);
      items.push({
        bucket,
        name: entry.name,
        path: entry.name,
        publicUrl: urlData.publicUrl,
        size: Number((entry.metadata as Record<string, unknown> | null)?.size ?? 0),
        mimeType: String((entry.metadata as Record<string, unknown> | null)?.mimetype ?? ''),
        createdAt: String(entry.created_at || ''),
      });
    } else {
      // Folder (e.g. 'uploads')
      const { data: nested } = await sb.storage.from(bucket).list(entry.name, {
        limit: 100,
        sortBy: { column: 'created_at', order: 'desc' },
      });
      for (const file of nested ?? []) {
        if (!file.id) continue;
        const fullPath = `${entry.name}/${file.name}`;
        const { data: urlData } = sb.storage.from(bucket).getPublicUrl(fullPath);
        items.push({
          bucket,
          name: file.name,
          path: fullPath,
          publicUrl: urlData.publicUrl,
          size: Number((file.metadata as Record<string, unknown> | null)?.size ?? 0),
          mimeType: String((file.metadata as Record<string, unknown> | null)?.mimetype ?? ''),
          createdAt: String(file.created_at || ''),
        });
      }
    }
  }
  return items;
}

export async function adminDeleteMedia(bucket: StudioBucket, path: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.storage.from(bucket).remove([path]);
  if (error) throw new Error(error.message);
}

// ============================================================================
// 9. Admin Password Change
// ============================================================================
export async function adminUpdatePassword(newPassword: string): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.auth.updateUser({ password: newPassword });
  if (error) throw new Error(error.message);
}
