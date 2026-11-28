import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, RotateCcw, ChevronDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ProjectCard } from '../components/ProjectCard';
import { SectionDivider } from '../components/SectionDivider';
import { FinalCTA } from '../components/FinalCTA';
import { MEDIA_FILTERS } from '../data/portfolioData';
import { useProjects } from '../hooks/useStudioData';
import type { IndustryCategory, MediaType, PortfolioProject } from '../types';

const PAGE_SIZE = 6;

const MOBILE_INDUSTRY_ORDER: Exclude<IndustryCategory, 'All Projects'>[] = [
  'E-commerce',
  'Luxury',
  'Beauty & Skincare',
  'Fashion',
  'Food & Restaurant',
  'Health & Fitness',
  'Lifestyle',
  'Technology',
  'Other Industries',
];

export function WorkPage() {
  const { data: projects } = useProjects();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedIndustry = searchParams.get('industry')?.trim() || 'All Projects';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<'All Work' | MediaType>('All Work');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showAllMobileIndustries, setShowAllMobileIndustries] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const industryLower = selectedIndustry.toLowerCase();

    return projects.filter((project) => {
      const matchesMedia =
        selectedMedia === 'All Work' || project.mediaType === selectedMedia;

      const matchesIndustry =
        selectedIndustry === 'All Projects' ||
        project.industry.toLowerCase() === industryLower ||
        project.categories.some((c) => c.toLowerCase() === industryLower);

      if (!matchesMedia || !matchesIndustry) return false;
      if (!q) return true;

      const searchable = [
        project.title,
        project.brandName,
        project.industry,
        project.serviceType,
        ...project.categories,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [projects, searchQuery, selectedMedia, selectedIndustry]);

  const mobileIndustryGroups = useMemo(() => {
    const orderedIndustries: string[] = [...MOBILE_INDUSTRY_ORDER];
    for (const p of projects) {
      for (const cat of [p.industry, ...p.categories]) {
        if (cat && !orderedIndustries.includes(cat)) {
          orderedIndustries.push(cat);
        }
      }
    }

    const groups: Array<{
      industry: string;
      items: PortfolioProject[];
    }> = [];

    for (const industry of orderedIndustries) {
      const items = projects.filter(
        (p) => p.industry === industry || p.categories.includes(industry as Exclude<IndustryCategory, 'All Projects'>)
      );
      if (items.length > 0) {
        groups.push({ industry, items });
      }
    }
    return groups;
  }, [projects]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedMedia !== 'All Work' ||
    selectedIndustry !== 'All Projects';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedMedia('All Work');
    setVisibleCount(PAGE_SIZE);
    searchParams.delete('industry');
    setSearchParams(searchParams, { replace: true });
  };

  const visibleMobileGroups = showAllMobileIndustries
    ? mobileIndustryGroups
    : mobileIndustryGroups.slice(0, 4);

  return (
    <>
      <PageMeta
        title="ATTIMIC Creative Studio"
        description="A collection of advertising creatives, brand visuals, and sample campaigns across e-commerce, luxury, beauty, fitness, food, fashion, and technology."
        canonicalPath="/work"
      />

      {/* Section 1: Hero with full-width blurred background image & Apple-style glassmorphism */}
      <section className="relative w-full min-h-[54vh] sm:min-h-[62vh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 mb-8 sm:mb-10">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/work-perfume.jpg"
            alt=""
            className="w-full h-full object-cover object-center scale-[1.01] blur-[0.75px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/25 to-white/70 dark:from-[#111318]/65 dark:via-[#111318]/40 dark:to-[#111318]/80 transition-colors duration-300" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F3ED]/70 via-[#FFFFFF]/30 to-transparent dark:from-[#111318]/78 dark:via-[#111318]/40 dark:to-transparent transition-colors duration-300" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.35),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(201,243,107,0.10),transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl w-full">
          <div className="relative max-w-3xl rounded-3xl p-5 sm:p-10 overflow-hidden bg-white/62 dark:bg-[#111318]/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/65 dark:border-white/12 shadow-[0_20px_60px_-15px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-300">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-white/[0.08] dark:via-transparent"
              aria-hidden="true"
            />
            <div className="relative space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED]">
                <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                <span>OUR WORK</span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111318] dark:text-[#F5F3ED] leading-[1.08] sm:leading-[1.05]">
                A Showcase of Our Creative Work.
              </h1>

              <p className="text-[15px] sm:text-lg text-[#111318]/80 dark:text-[#F5F3ED]/85 max-w-2xl leading-relaxed">
                A collection of advertising creatives, brand visuals and campaigns we&apos;ve
                created for different industries and brands. Entries marked &ldquo;Sample Concept&rdquo;
                demonstrate studio capabilities across categories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Search, Media Filters & Industry Filters */}
      <section className="pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-5">
          {/* Search + Media Type Row */}
          <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch md:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search projects, brands, industries..."
                aria-label="Search projects, brands, or industries"
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] focus:border-[var(--text-primary)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Compact Gallery Type Filters (fits cleanly in 1 row on Android mobile) */}
            <div
              role="group"
              aria-label="Filter by media type"
              className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
            >
              {MEDIA_FILTERS.map((media) => {
                const active = selectedMedia === media;
                return (
                  <button
                    key={media}
                    type="button"
                    onClick={() => {
                      setSelectedMedia(media);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`px-2 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap text-center transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] font-semibold shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {media}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedIndustry !== 'All Projects' && (
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#C9F36B] text-[#111318]">
                <span>Industry: {selectedIndustry}</span>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  aria-label="Clear industry filter"
                  className="hover:opacity-70 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Section 4 & 6: Portfolio Gallery (Default: Industry-grouped horizontal carousels across all devices; Filtered: Grid) */}
      <section className="pb-8 sm:pb-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Default View: Grouped by Industry with horizontal right-to-left scrolling */}
          {!hasActiveFilters && (
            <div className="space-y-6 sm:space-y-8">
              {visibleMobileGroups.map((group, idx) => (
                <div key={group.industry} className="space-y-6 sm:space-y-8">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-lg sm:text-2xl font-bold text-[var(--text-primary)]">
                        {group.industry}
                      </h2>
                      <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                        {group.items.length} {group.items.length === 1 ? 'Project' : 'Projects'}
                      </span>
                    </div>
                    <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
                      {group.items.map((project) => (
                        <div key={`${group.industry}-${project.id}`} className="w-[78vw] sm:w-[330px] lg:w-[360px] shrink-0 snap-start">
                          <ProjectCard project={project} />
                        </div>
                      ))}
                    </div>
                  </div>
                  {idx < visibleMobileGroups.length - 1 && <SectionDivider />}
                </div>
              ))}

              {!showAllMobileIndustries && mobileIndustryGroups.length > 4 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllMobileIndustries(true)}
                    className="btn-smooth inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
                  >
                    <span>View All Industries</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Filtered View (when searching or selecting media/industry filter) */}
          {hasActiveFilters && (displayedProjects.length > 0 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {displayedProjects.map((project, idx) => (
                  <Reveal key={project.id} delayMs={(idx % 3) * 60}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>

              {hasMore && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="btn-smooth px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[#C9F36B] hover:text-[#111318] hover:border-[#C9F36B] cursor-pointer"
                  >
                    Load More Projects ({filteredProjects.length - displayedProjects.length} remaining)
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-12 text-center space-y-4">
              <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                No matching projects found
              </p>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                Try adjusting your search keywords or clearing your active media and industry filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Clear All Filters</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <FinalCTA
        headline="Have a Project in Mind?"
        supportingLine="Let's create something to shine your brand."
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />
    </>
  );
}
