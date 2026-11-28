import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import { MediaLightbox } from '../components/MediaLightbox';
import { useProjectById, useProjects } from '../hooks/useStudioData';
import type { GalleryAsset, PortfolioProject } from '../types';

function normalizeProjectMedia(project: PortfolioProject): GalleryAsset[] {
  const seen = new Set<string>();
  const heroUrl = project.thumbnail.trim();
  const matchingHero = project.gallery.find(
    (item) => item.type === 'image' && item.url.trim() === heroUrl
  );

  const heroItem: GalleryAsset = matchingHero
    ? { ...matchingHero, type: 'image', url: heroUrl }
    : {
        type: 'image',
        url: heroUrl,
        alt: project.thumbnailAlt || project.title,
      };

  const result: GalleryAsset[] = [];
  if (heroItem.url) {
    seen.add(heroItem.url);
    result.push(heroItem);
  }

  for (const item of project.gallery) {
    const cleanUrl = item.url.trim();
    if (!cleanUrl || seen.has(cleanUrl)) continue;
    seen.add(cleanUrl);
    result.push({ ...item, url: cleanUrl });
  }

  return result;
}

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { project, loading } = useProjectById(id);
  const { data: allProjects } = useProjects();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number>(0);

  useEffect(() => {
    setLightboxIndex(null);
    setSelectedGalleryIndex(0);
  }, [id]);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef<{ isDown: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const allMedia = useMemo(() => (project ? normalizeProjectMedia(project) : []), [project]);
  const heroMedia = allMedia[0];
  const carouselMedia = allMedia.slice(1);

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const others = allProjects.filter((p) => p.id !== project.id);

    const chosen: PortfolioProject[] = [];
    const chosenIds = new Set<string>();

    if (project.relatedProjectIds && project.relatedProjectIds.length > 0) {
      for (const relId of project.relatedProjectIds) {
        const match = others.find((p) => p.id === relId);
        if (match && !chosenIds.has(match.id)) {
          chosen.push(match);
          chosenIds.add(match.id);
        }
      }
    }

    const sameCategory = others.filter(
      (p) =>
        !chosenIds.has(p.id) &&
        (p.industry === project.industry || p.serviceType === project.serviceType)
    );
    for (const item of sameCategory) {
      if (chosen.length >= 3) break;
      chosen.push(item);
      chosenIds.add(item.id);
    }

    for (const item of others) {
      if (chosen.length >= 3) break;
      if (!chosenIds.has(item.id)) {
        chosen.push(item);
        chosenIds.add(item.id);
      }
    }

    return chosen.slice(0, 3);
  }, [allProjects, project]);

  if (loading && !project) {
    return (
      <section className="pt-32 sm:pt-40 pb-24 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8 animate-pulse">
          <div className="h-4 w-32 rounded-full bg-[var(--bg-secondary)]" />
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-24 rounded-full bg-[var(--bg-secondary)]" />
              <div className="h-6 w-28 rounded-full bg-[var(--bg-secondary)]" />
            </div>
            <div className="h-10 sm:h-14 w-3/4 rounded-2xl bg-[var(--bg-secondary)]" />
          </div>
          <div className="w-full aspect-[16/9] max-h-[560px] rounded-3xl bg-[var(--bg-secondary)]" />
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="pt-40 pb-28 px-4 sm:px-6 text-center">
        <div className="mx-auto max-w-xl space-y-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Project Not Found
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            The project you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Work</span>
          </Link>
        </div>
      </section>
    );
  }

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el || !dragState.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const openViewerAt = (index: number) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    setSelectedGalleryIndex(index);
    setLightboxIndex(index);
  };

  const hasDetailsMetadata =
    Boolean(project.industry) ||
    Boolean(project.serviceType) ||
    Boolean(project.mediaType);

  const counterActive = Math.min(selectedGalleryIndex + 1, allMedia.length);
  const counterLabel = `${String(counterActive).padStart(2, '0')} / ${String(allMedia.length).padStart(2, '0')}`;

  return (
    <>
      <PageMeta
        title={project.seoTitle || `${project.title} — ATTIMIC Creative Studio`}
        description={project.seoDescription || project.tagline || project.description}
        canonicalPath={`/work/${project.id}`}
      />

      <article className="pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-10 sm:space-y-12">
          {/* 01. Project Introduction */}
          <header className="space-y-5">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="space-y-4 max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C9F36B] text-[#111318]">
                  {project.industry}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                  {project.serviceType}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {project.mediaType}
                </span>
                {project.isDemoSample && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-strong)] text-[var(--text-secondary)]">
                    Concept Project
                  </span>
                )}
              </div>

              <h1 className="font-display text-[1.85rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] sm:leading-[1.05]">
                {project.title}
              </h1>

              {project.tagline && (
                <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {project.tagline}
                </p>
              )}
            </div>
          </header>

          {/* 02. Featured Hero Image + 03. Horizontal Media Gallery */}
          <section className="space-y-4 sm:space-y-5" aria-label="Project media showcase">
            {heroMedia && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => openViewerAt(0)}
                  aria-label={`View ${project.title} hero image fullscreen`}
                  className={`group relative block w-fit max-w-full rounded-3xl overflow-hidden border bg-[var(--bg-secondary)]/85 shadow-[var(--card-shadow)] cursor-pointer transition-all ${
                    selectedGalleryIndex === 0 && carouselMedia.length > 0
                      ? 'border-[#C9F36B]/70'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <img
                    src={heroMedia.url}
                    alt={heroMedia.alt || project.title}
                    className="block w-auto max-w-full max-h-[78vh] h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </button>
              </div>
            )}

            {/* 03. Horizontal Media Gallery (hidden when only 1 hero image exists) */}
            {carouselMedia.length > 0 && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Media Gallery
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                      {counterLabel}
                    </span>
                  </div>

                  <div className="hidden md:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollCarousel('prev')}
                      aria-label="Scroll gallery left"
                      className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[#C9F36B] hover:text-[#111318] hover:border-[#C9F36B] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCarousel('next')}
                      aria-label="Scroll gallery right"
                      className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[#C9F36B] hover:text-[#111318] hover:border-[#C9F36B] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={carouselRef}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUpOrLeave}
                  onMouseLeave={handleMouseUpOrLeave}
                  className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing"
                >
                  {carouselMedia.map((asset, idx) => {
                    const mediaIndex = idx + 1;
                    const isSelected = selectedGalleryIndex === mediaIndex;
                    return (
                      <button
                        key={`${asset.url}-${idx}`}
                        type="button"
                        onClick={() => openViewerAt(mediaIndex)}
                        aria-label={`Open gallery ${asset.type} ${mediaIndex + 1} of ${allMedia.length}`}
                        className={`group relative h-40 sm:h-48 lg:h-52 w-auto min-w-[180px] sm:min-w-[220px] max-w-[340px] shrink-0 snap-start rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border transition-all cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? 'ring-2 ring-[#C9F36B] border-[#C9F36B]'
                            : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {asset.type === 'video' ? (
                          <>
                            {asset.thumbnailUrl ? (
                              <img
                                src={asset.thumbnailUrl}
                                alt={asset.alt || `${project.title} video ${mediaIndex + 1}`}
                                loading="lazy"
                                draggable={false}
                                className="h-full w-auto max-w-full object-contain pointer-events-none"
                              />
                            ) : (
                              <video
                                src={`${asset.url}#t=0.1`}
                                preload="metadata"
                                muted
                                playsInline
                                className="h-full w-auto max-w-full object-contain pointer-events-none"
                              />
                            )}
                            <span
                              className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors"
                              aria-hidden="true"
                            >
                              <span className="w-11 h-11 rounded-full bg-[#111318]/85 border border-white/20 flex items-center justify-center text-[#C9F36B] shadow-lg group-hover:scale-105 transition-transform">
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              </span>
                            </span>
                          </>
                        ) : (
                          <img
                            src={asset.url}
                            alt={asset.alt || `${project.title} asset ${mediaIndex + 1}`}
                            loading="lazy"
                            draggable={false}
                            className="h-full w-auto max-w-full object-contain pointer-events-none transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 04. Project Overview */}
          {project.description && (
            <section className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7EB814] dark:text-[#C9F36B]">
                ABOUT THE PROJECT
              </p>
              <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed max-w-4xl">
                {project.description}
              </p>
              {project.isDemoSample && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                  Concept Project — Created as an ATTIMIC studio capability showcase.
                </p>
              )}
            </section>
          )}

          {/* 05. Project Details */}
          {(project.creativeApproach || hasDetailsMetadata) && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {project.creativeApproach && (
                <div className="lg:col-span-6">
                  <div className="h-full rounded-3xl p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      Creative Approach
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {project.creativeApproach}
                    </p>
                  </div>
                </div>
              )}

              {hasDetailsMetadata && (
                <aside className={project.creativeApproach ? 'lg:col-span-6' : 'lg:col-span-12'}>
                  <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-secondary)]/65 border border-[var(--border-subtle)] space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {project.industry && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                            Industry
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                            {project.industry}
                          </p>
                        </div>
                      )}

                      {project.serviceType && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                            Category
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                            {project.serviceType}
                          </p>
                        </div>
                      )}

                      {project.mediaType && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                            Project Type
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                            {project.mediaType}
                          </p>
                        </div>
                      )}
                    </div>

                    {project.deliverables.length > 0 && (
                      <div className="pt-2 border-t border-[var(--border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          Deliverables
                        </p>
                        <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[var(--text-primary)]">
                          {project.deliverables.map((d) => (
                            <li key={d}>• {d}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.additionalInfo && (
                      <div className="pt-2 border-t border-[var(--border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          Additional Information
                        </p>
                        <p className="mt-1.5 text-sm text-[var(--text-primary)] leading-relaxed">
                          {project.additionalInfo}
                        </p>
                      </div>
                    )}

                    {project.tags.length > 0 && (
                      <div className="pt-2 border-t border-[var(--border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          Tags
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-xs bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2">
                      <Link
                        to={`/contact?service=${encodeURIComponent(project.serviceType)}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] hover:opacity-90 transition-opacity"
                      >
                        <span>Start a Similar Project</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </aside>
              )}
            </section>
          )}

          {/* 06. Related Creative Work */}
          {relatedProjects.length > 0 && (
            <section className="pt-10 border-t border-[var(--border-subtle)] space-y-6 sm:space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Related Creative Work
              </h2>
              <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
                {relatedProjects.map((rel) => (
                  <div
                    key={rel.id}
                    className="w-[78vw] sm:w-[330px] lg:w-[360px] shrink-0 snap-start"
                  >
                    <ProjectCard project={rel} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      {/* 07. Final CTA */}
      <FinalCTA
        headline="Have a Project in Mind?"
        supportingLine="Let's bring your next creative idea to life. Tell us what you're planning and let's create something distinctive for your brand."
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />

      {/* Fullscreen Media Viewer / Lightbox */}
      <MediaLightbox
        items={allMedia}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => {
          setSelectedGalleryIndex(nextIdx);
          setLightboxIndex(nextIdx);
        }}
      />
    </>
  );
}
