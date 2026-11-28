import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import {
  adminDeleteProject,
  adminDuplicateProject,
  adminFetchAllProjects,
  adminUpdateProjectFlags,
  adminUpsertProject,
  type AdminProjectRecord,
} from '../../../lib/adminService';
import { ConfirmDialog, StatusBanner } from '../../../components/admin/AdminShared';
import { ProjectGalleryManager } from '../../../components/admin/ProjectGalleryManager';
import type { GalleryAsset, IndustryCategory, MediaType, ServiceType } from '../../../types';

const SERVICE_TYPES: ServiceType[] = [
  'Image Ad Creatives',
  'Video Ad Creatives',
  'Product Creatives',
  'Social Media Creatives',
  'Customized Creatives',
  'Image Advertising',
  'Video Advertising',
  'Product Creative',
  'Creative Direction',
];

const MEDIA_TYPES: MediaType[] = ['Images', 'Videos', 'Others'];

const SUGGESTED_INDUSTRY_TAGS: string[] = [
  'E-commerce',
  'Fashion & Apparel',
  'Beauty & Skincare',
  'Food & Beverage',
  'Restaurants',
  'Real Estate',
  'Technology',
  'Health & Wellness',
  'Fitness',
  'Education',
  'Hospitality',
  'Luxury',
  'Lifestyle',
  'Other',
];

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatShortDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function createEmptyProject(sortOrder: number): AdminProjectRecord {
  return {
    id: '',
    title: '',
    tagline: '',
    brand_name: '',
    industry: 'E-commerce',
    categories: ['E-commerce'],
    service_type: 'Image Advertising',
    media_type: 'Images',
    thumbnail_url: '',
    thumbnail_alt: '',
    gallery: [],
    description: '',
    creative_approach: '',
    creative_objectives: [],
    deliverables: [],
    tags: [],
    additional_info: '',
    seo_title: '',
    seo_description: '',
    seo_image_url: '',
    previous_slugs: [],
    related_project_ids: [],
    featured: false,
    is_demo_sample: false,
    published: false,
    sort_order: sortOrder,
  };
}

interface ProjectsModuleProps {
  intent?: { mode: 'new' | 'edit'; projectId?: string } | null;
  onClearIntent?: () => void;
}

export function ProjectsModule({ intent, onClearIntent }: ProjectsModuleProps) {
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminProjectRecord | null>(null);
  const [originalId, setOriginalId] = useState<string>('');

  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminProjectRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  // Listing filters & sort
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'newest' | 'oldest'>('updated');

  // Editor helpers
  const [customIndustryInput, setCustomIndustryInput] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [tagsText, setTagsText] = useState('');

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await adminFetchAllProjects();
      setProjects(data);
      return data;
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load projects.',
      });
      return [];
    } finally {
      setLoading(false);
    }
  };

  const openEditor = (proj: AdminProjectRecord, isNew = false) => {
    const initialGallery: GalleryAsset[] = [...(proj.gallery ?? [])];
    if (proj.thumbnail_url && !initialGallery.some((g) => g.url === proj.thumbnail_url)) {
      initialGallery.unshift({
        type: 'image',
        url: proj.thumbnail_url,
        alt: proj.thumbnail_alt || proj.title,
      });
    }
    const normalizedCategories =
      proj.categories && proj.categories.length > 0
        ? proj.categories
        : proj.industry
          ? [proj.industry]
          : ['E-commerce' as Exclude<IndustryCategory, 'All Projects'>];

    setEditing({
      ...proj,
      tagline: proj.tagline ?? '',
      creative_approach: proj.creative_approach ?? '',
      additional_info: proj.additional_info ?? '',
      seo_title: proj.seo_title ?? '',
      seo_description: proj.seo_description ?? '',
      seo_image_url: proj.seo_image_url ?? '',
      previous_slugs: proj.previous_slugs ?? [],
      related_project_ids: proj.related_project_ids ?? [],
      categories: normalizedCategories,
      gallery: initialGallery,
    });
    setOriginalId(isNew ? '' : proj.id);
    setObjectivesText(proj.creative_objectives.join('\n'));
    setDeliverablesText(proj.deliverables.join('\n'));
    setTagsText(proj.tags.join(', '));
  };

  useEffect(() => {
    let active = true;
    void loadProjects().then((loaded) => {
      if (!active || !intent) return;
      if (intent.mode === 'new') {
        openEditor(createEmptyProject(loaded.length + 1), true);
        onClearIntent?.();
      } else if (intent.mode === 'edit' && intent.projectId) {
        const target = loaded.find((p) => p.id === intent.projectId);
        if (target) openEditor(target, false);
        onClearIntent?.();
      }
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allKnownIndustryTags = useMemo(() => {
    const map = new Map<string, string>();
    for (const tag of SUGGESTED_INDUSTRY_TAGS) {
      map.set(tag.toLowerCase(), tag);
    }
    for (const proj of projects) {
      for (const cat of [proj.industry, ...(proj.categories ?? [])]) {
        const clean = cat?.trim();
        if (clean && !map.has(clean.toLowerCase())) {
          map.set(clean.toLowerCase(), clean);
        }
      }
    }
    if (editing) {
      for (const cat of editing.categories ?? []) {
        const clean = cat?.trim();
        if (clean && !map.has(clean.toLowerCase())) {
          map.set(clean.toLowerCase(), clean);
        }
      }
    }
    return Array.from(map.values());
  }, [projects, editing]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (statusFilter === 'published' && !p.published) return false;
      if (statusFilter === 'draft' && p.published) return false;
      if (industryFilter !== 'all') {
        const cats = [p.industry, ...(p.categories ?? [])].map((c) => c.toLowerCase());
        if (!cats.includes(industryFilter.toLowerCase())) return false;
      }
      if (q) {
        const matches =
          p.title.toLowerCase().includes(q) ||
          p.brand_name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'updated') {
        return (
          new Date(b.updated_at || b.created_at || 0).getTime() -
          new Date(a.updated_at || a.created_at || 0).getTime()
        );
      }
      if (sortBy === 'newest') {
        return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
      }
      return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime();
    });
  }, [projects, searchQuery, statusFilter, industryFilter, sortBy]);

  const handleTitleChange = (title: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      title,
      id: slugifyTitle(title) || editing.id,
    });
  };

  const toggleIndustryTag = (tag: string) => {
    if (!editing) return;
    const current = editing.categories ?? [];
    const exists = current.some((c) => c.toLowerCase() === tag.toLowerCase());
    const next = exists
      ? current.filter((c) => c.toLowerCase() !== tag.toLowerCase())
      : [...current, tag as Exclude<IndustryCategory, 'All Projects'>];
    setEditing({
      ...editing,
      categories: next,
      industry: (next[0] || editing.industry || 'Other') as Exclude<IndustryCategory, 'All Projects'>,
    });
  };

  const handleAddCustomIndustry = () => {
    if (!editing) return;
    const clean = customIndustryInput.trim().replace(/\s+/g, ' ');
    if (!clean) return;
    const existingCanonical = allKnownIndustryTags.find(
      (t) => t.toLowerCase() === clean.toLowerCase()
    );
    const tagToAdd = existingCanonical || clean;
    const alreadySelected = editing.categories.some(
      (c) => c.toLowerCase() === tagToAdd.toLowerCase()
    );
    if (!alreadySelected) {
      const next = [...editing.categories, tagToAdd as Exclude<IndustryCategory, 'All Projects'>];
      setEditing({
        ...editing,
        categories: next,
        industry: (next[0] || tagToAdd) as Exclude<IndustryCategory, 'All Projects'>,
      });
    }
    setCustomIndustryInput('');
  };

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    if (!editing) return;

    const cleanSlug = slugifyTitle(editing.id || editing.title);
    if (!editing.title.trim()) {
      setBanner({ type: 'error', message: 'Project Title is required.' });
      return;
    }
    if (!cleanSlug) {
      setBanner({ type: 'error', message: 'A valid Project Slug is required.' });
      return;
    }
    if (editing.categories.length === 0) {
      setBanner({ type: 'error', message: 'Select at least one Industry Tag.' });
      return;
    }

    const firstAsset = editing.gallery[0];
    const resolvedHeroUrl =
      firstAsset?.type === 'image' ? firstAsset.url.trim() : editing.thumbnail_url.trim();

    if (publishState && !resolvedHeroUrl) {
      setBanner({
        type: 'error',
        message: 'A valid Hero Image is required before publishing. Select or upload an image in Project Media Gallery.',
      });
      return;
    }
    if (firstAsset && firstAsset.type !== 'image') {
      setBanner({
        type: 'error',
        message: 'The Hero Image (first item in the gallery) must be an image, not a video.',
      });
      return;
    }

    setSaving(true);
    try {
      const nextGallery =
        editing.gallery.length > 0
          ? editing.gallery
          : resolvedHeroUrl
            ? [
                {
                  type: 'image' as const,
                  url: resolvedHeroUrl,
                  alt: editing.thumbnail_alt.trim() || editing.title.trim(),
                },
              ]
            : [];

      const slugChanged = Boolean(originalId && cleanSlug !== originalId);
      const nextPreviousSlugs = Array.from(
        new Set([
          ...(editing.previous_slugs ?? []),
          ...(slugChanged ? [originalId] : []),
        ])
      ).filter((s) => s !== cleanSlug);

      const payload: AdminProjectRecord = {
        ...editing,
        id: cleanSlug,
        title: editing.title.trim(),
        tagline: (editing.tagline || '').trim(),
        brand_name: editing.brand_name.trim(),
        industry: editing.categories[0] as Exclude<IndustryCategory, 'All Projects'>,
        categories: editing.categories,
        thumbnail_url: resolvedHeroUrl,
        thumbnail_alt: (firstAsset?.alt || editing.thumbnail_alt || editing.title).trim(),
        description: editing.description.trim(),
        creative_approach: (editing.creative_approach || '').trim(),
        additional_info: (editing.additional_info || '').trim(),
        seo_title: (editing.seo_title || '').trim(),
        seo_description: (editing.seo_description || '').trim(),
        seo_image_url: (editing.seo_image_url || '').trim(),
        previous_slugs: nextPreviousSlugs,
        creative_objectives: objectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        deliverables: deliverablesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        tags: tagsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        related_project_ids: editing.related_project_ids ?? [],
        gallery: nextGallery,
        published: publishState,
      };

      await adminUpsertProject(payload);
      if (slugChanged && originalId) {
        await adminDeleteProject(originalId);
      }

      setBanner({
        type: 'success',
        message: publishState
          ? originalId
            ? 'Published project updated.'
            : 'Project published to live website.'
          : 'Project saved as draft.',
      });
      setEditing(null);
      await loadProjects();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save project.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicate = async (proj: AdminProjectRecord) => {
    try {
      await adminDuplicateProject(proj, projects.length + 1);
      setBanner({ type: 'success', message: `Duplicated "${proj.title}" as a draft.` });
      await loadProjects();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to duplicate project.',
      });
    }
  };

  const handleTogglePublish = async (proj: AdminProjectRecord) => {
    if (!proj.published && !proj.thumbnail_url.trim()) {
      setBanner({
        type: 'error',
        message: 'Cannot publish a project without a Hero Image. Open Edit to add one first.',
      });
      return;
    }
    try {
      await adminUpdateProjectFlags(proj.id, { published: !proj.published });
      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, published: !p.published } : p))
      );
      setBanner({
        type: 'success',
        message: !proj.published ? 'Project published.' : 'Project unpublished (moved to Drafts).',
      });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Update failed.',
      });
    }
  };

  const handleToggleFeatured = async (proj: AdminProjectRecord) => {
    try {
      await adminUpdateProjectFlags(proj.id, { featured: !proj.featured });
      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, featured: !p.featured } : p))
      );
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Update failed.',
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteProject(deleteTarget.id);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setBanner({ type: 'success', message: 'Project deleted.' });
      setDeleteTarget(null);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]';

  if (editing) {
    const otherProjects = projects.filter((p) => p.id !== editing.id);

    const toggleRelated = (relId: string) => {
      const current = editing.related_project_ids ?? [];
      const exists = current.includes(relId);
      const next = exists
        ? current.filter((id) => id !== relId)
        : current.length < 3
          ? [...current, relId]
          : current;
      setEditing({ ...editing, related_project_ids: next });
    };

    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>

          {originalId && (
            <a
              href={`/work/${originalId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[#C9F36B]"
            >
              <span>Preview Public Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <h1 className="font-display text-2xl font-bold">
          {originalId ? 'Edit Project' : 'Create New Project'}
        </h1>

        <StatusBanner
          type={banner.type}
          message={banner.message}
          onDismiss={() => setBanner({ ...banner, message: '' })}
        />

        <form onSubmit={(e) => void handleSave(e, true)} className="space-y-6">
          {/* A. Basic Information */}
          <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Project Title *</label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Short Tagline</label>
                <input
                  type="text"
                  value={editing.tagline || ''}
                  onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  placeholder="Pure Performance. Powerful Visuals."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Client / Brand Name (optional)</label>
              <input
                type="text"
                value={editing.brand_name}
                onChange={(e) => setEditing({ ...editing, brand_name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Project Category / Service</label>
                <select
                  value={editing.service_type}
                  onChange={(e) =>
                    setEditing({ ...editing, service_type: e.target.value as ServiceType })
                  }
                  className={inputClass}
                >
                  {SERVICE_TYPES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Media Type</label>
                <select
                  value={editing.media_type}
                  onChange={(e) =>
                    setEditing({ ...editing, media_type: e.target.value as MediaType })
                  }
                  className={inputClass}
                >
                  {MEDIA_TYPES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* B. Industry Tagging */}
          <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Industry Tags *
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Select one or more industries. Published projects automatically appear under every selected industry on the public website.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {allKnownIndustryTags.map((tag) => {
                const selected = editing.categories.some(
                  (c) => c.toLowerCase() === tag.toLowerCase()
                );
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleIndustryTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#C9F36B] text-[#111318] border-[#C9F36B] font-semibold'
                        : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={customIndustryInput}
                onChange={(e) => setCustomIndustryInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomIndustry();
                  }
                }}
                placeholder="Add a custom industry tag..."
                className="flex-1 min-h-[40px] px-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
              />
              <button
                type="button"
                onClick={handleAddCustomIndustry}
                className="min-h-[40px] px-3.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-semibold border border-[var(--border-strong)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Tag</span>
              </button>
            </div>
          </div>

          {/* C. Project Media Gallery */}
          <ProjectGalleryManager
            projectId={slugifyTitle(editing.id || editing.title) || 'general'}
            projectTitle={editing.title}
            gallery={editing.gallery}
            heroUrl={editing.thumbnail_url}
            onChange={(nextGallery, nextHeroUrl, nextHeroAlt) =>
              setEditing({
                ...editing,
                gallery: nextGallery,
                thumbnail_url: nextHeroUrl,
                thumbnail_alt: nextHeroAlt,
              })
            }
          />

          {/* D. Project Overview & Details */}
          <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Project Overview & Details (Optional)
            </h2>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium">About the Project</label>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Project Objectives (one per line)</label>
                <textarea
                  rows={3}
                  value={objectivesText}
                  onChange={(e) => setObjectivesText(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Deliverables (one per line)</label>
                <textarea
                  rows={3}
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Creative Approach</label>
              <textarea
                rows={2}
                value={editing.creative_approach || ''}
                onChange={(e) => setEditing({ ...editing, creative_approach: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Additional Project Information</label>
                <input
                  type="text"
                  value={editing.additional_info || ''}
                  onChange={(e) => setEditing({ ...editing, additional_info: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Tags (comma separated)</label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* E. Related Projects */}
          {otherProjects.length > 0 && (
            <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Related Projects (Optional, up to 3)
              </h2>
              <div className="flex flex-wrap gap-2">
                {otherProjects.map((rel) => {
                  const selected = (editing.related_project_ids ?? []).includes(rel.id);
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => toggleRelated(rel.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#C9F36B] text-[#111318] border-[#C9F36B] font-semibold'
                          : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {rel.title} {!rel.published && '(Draft)'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* F. SEO Fields */}
          <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              SEO & Social Sharing (Optional)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">SEO Title</label>
                <input
                  type="text"
                  value={editing.seo_title || ''}
                  onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                  placeholder={editing.title ? `${editing.title} — ATTIMIC Creative Studio` : 'Auto-generated from title'}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">Social Sharing Image URL</label>
                <input
                  type="text"
                  value={editing.seo_image_url || ''}
                  onChange={(e) => setEditing({ ...editing, seo_image_url: e.target.value })}
                  placeholder="Defaults to Hero Image"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">SEO Description</label>
              <textarea
                rows={2}
                value={editing.seo_description || ''}
                onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })}
                placeholder="Defaults to tagline or project overview"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Feature on Homepage</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_demo_sample}
                onChange={(e) => setEditing({ ...editing, is_demo_sample: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Mark as Sample Concept</span>
            </label>
          </div>

          {/* G. Preview & Publishing */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={(e) => void handleSave(e, false)}
              className="min-h-[44px] px-5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] cursor-pointer"
            >
              {editing.published ? 'Unpublish (Save as Draft)' : 'Save as Draft'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] px-6 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
            >
              {saving
                ? 'Saving...'
                : editing.published
                  ? 'Update Published Project'
                  : 'Publish Project'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Projects</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Manage ATTIMIC&apos;s portfolio, industry tags, media galleries, and publication status.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(createEmptyProject(projects.length + 1), true)}
          className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Project</span>
        </button>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {/* Search, Filter & Sort Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title or client..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
          className="min-h-[42px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>

        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="min-h-[42px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        >
          <option value="all">All Industries</option>
          {allKnownIndustryTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'updated' | 'newest' | 'oldest')}
          className="min-h-[42px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
        >
          <option value="updated">Recently Updated</option>
          <option value="newest">Newest Created</option>
          <option value="oldest">Oldest Created</option>
        </select>
      </div>

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading projects...</p>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-2xl p-8 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 text-center text-sm text-[var(--text-secondary)]">
          No projects match your current filters.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={proj.thumbnail_url}
                  alt={proj.title}
                  className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[var(--bg-secondary)]"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-base truncate">{proj.title}</h3>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                        proj.published
                          ? 'bg-[#C9F36B] text-[#111318]'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {proj.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {proj.brand_name ? `${proj.brand_name} · ` : ''}
                    {(proj.categories.length > 0 ? proj.categories : [proj.industry]).join(', ')} ·{' '}
                    {proj.service_type}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Updated {formatShortDate(proj.updated_at || proj.created_at)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => void handleToggleFeatured(proj)}
                  title={proj.featured ? 'Remove from Homepage Featured' : 'Feature on Homepage'}
                  className={`min-h-[38px] px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-medium border cursor-pointer ${
                    proj.featured
                      ? 'bg-[#C9F36B]/25 border-[#C9F36B] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>{proj.featured ? 'Featured' : 'Feature'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleTogglePublish(proj)}
                  className="min-h-[38px] px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  {proj.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{proj.published ? 'Unpublish' : 'Publish'}</span>
                </button>

                <a
                  href={`/work/${proj.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </a>

                <button
                  type="button"
                  onClick={() => void handleDuplicate(proj)}
                  title="Duplicate project"
                  className="min-h-[38px] px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Duplicate</span>
                </button>

                <button
                  type="button"
                  onClick={() => openEditor(proj, false)}
                  className="min-h-[38px] px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-medium border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(proj)}
                  aria-label={`Delete ${proj.title}`}
                  className="min-h-[38px] px-2.5 rounded-xl inline-flex items-center justify-center text-red-500 border border-[var(--border-subtle)] hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project?"
        message={`This will permanently delete "${deleteTarget?.title}" from the database. Media files in your Media Library will remain untouched.`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
