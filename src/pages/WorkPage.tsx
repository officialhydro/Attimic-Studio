import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, RotateCcw } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import {
  INDUSTRY_FILTERS,
  MEDIA_FILTERS,
} from '../data/portfolioData';
import { useProjects } from '../hooks/useStudioData';
import type { IndustryCategory, MediaType } from '../types';

const PAGE_SIZE = 6;

export function WorkPage() {
  const { data: projects } = useProjects();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialIndustry = (searchParams.get('industry') as IndustryCategory) || 'All Projects';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<'All Work' | MediaType>('All Work');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryCategory>(
    INDUSTRY_FILTERS.includes(initialIndustry) ? initialIndustry : 'All Projects'
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Compute real counts from projects
  const industryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Projects': projects.length,
    };
    for (const cat of INDUSTRY_FILTERS) {
      if (cat === 'All Projects') continue;
      counts[cat] = projects.filter(
        (p) => p.industry === cat || p.categories.includes(cat)
      ).length;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesMedia =
        selectedMedia === 'All Work' || project.mediaType === selectedMedia;

      const matchesIndustry =
        selectedIndustry === 'All Projects' ||
        project.industry === selectedIndustry ||
        project.categories.includes(selectedIndustry);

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

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedMedia !== 'All Work' ||
    selectedIndustry !== 'All Projects';

  const handleIndustrySelect = (category: IndustryCategory) => {
    setSelectedIndustry(category);
    setVisibleCount(PAGE_SIZE);
    if (category === 'All Projects') {
      searchParams.delete('industry');
    } else {
      searchParams.set('industry', category);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedMedia('All Work');
    setSelectedIndustry('All Projects');
    setVisibleCount(PAGE_SIZE);
    searchParams.delete('industry');
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <>
      <PageMeta
        title="Our Work — ATTIMIC Creative Studio"
        description="A collection of advertising creatives, brand visuals, and sample campaigns across e-commerce, luxury, beauty, fitness, food, fashion, and technology."
        canonicalPath="/work"
      />

      {/* Section 1: Hero */}
      <section className="pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            OUR WORK
          </p>
          <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] max-w-3xl leading-[1.08] sm:leading-[1.05]">
            A Showcase of Our Creative Work.
          </h1>
          <p className="text-[15px] sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            A collection of advertising creatives, brand visuals and campaigns we&apos;ve
            created for different industries and brands. Entries marked &ldquo;Sample Concept&rdquo;
            demonstrate studio capabilities across categories.
          </p>
        </div>
      </section>

      {/* Section 2 & 3: Search, Media Filters & Industry Filters */}
      <section className="pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Search + Media Type Row */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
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

            {/* Gallery Type Filters */}
            <div
              role="group"
              aria-label="Filter by media type"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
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
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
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

          {/* Industry Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {INDUSTRY_FILTERS.map((category) => {
              const active = selectedIndustry === category;
              const count = industryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleIndustrySelect(category)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#C9F36B] text-[#111318] border-[#C9F36B] font-semibold'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#111318]/10 text-[#111318]'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Section 4 & 6: Portfolio Gallery + Load More */}
      <section className="pb-8 sm:pb-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          {displayedProjects.length > 0 ? (
            <>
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
                    className="px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[#C9F36B] hover:text-[#111318] hover:border-[#C9F36B] transition-all duration-200 cursor-pointer"
                  >
                    Load More Projects ({filteredProjects.length - displayedProjects.length} remaining)
                  </button>
                </div>
              )}
            </>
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
          )}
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
