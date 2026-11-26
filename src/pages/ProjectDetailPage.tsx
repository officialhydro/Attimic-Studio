import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Film, Image as ImageIcon, Layers } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import { useProjectById, useProjects } from '../hooks/useStudioData';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { project } = useProjectById(id);
  const { data: allProjects } = useProjects();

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

  const relatedProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const MediaIcon =
    project.mediaType === 'Videos'
      ? Film
      : project.mediaType === 'Others'
        ? Layers
        : ImageIcon;

  return (
    <>
      <PageMeta
        title={`${project.title} — ATTIMIC Creative Studio`}
        description={project.description}
        canonicalPath={`/work/${project.id}`}
      />

      <article className="pt-32 sm:pt-40 pb-16 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Back Link */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          {/* Header */}
          <header className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9F36B] text-[#111318]">
                <MediaIcon className="w-3.5 h-3.5" />
                <span>{project.mediaType}</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                {project.industry}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                {project.serviceType}
              </span>
              {project.isDemoSample && (
                <span className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-strong)] text-[var(--text-secondary)]">
                  Sample Studio Concept
                </span>
              )}
            </div>

            <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] sm:leading-[1.05]">
              {project.title}
            </h1>

            <p className="text-[15px] sm:text-xl text-[var(--text-secondary)] leading-relaxed">
              {project.description}
            </p>
          </header>

          {/* Primary Showcase Visual */}
          <div className="rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--card-shadow)]">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              className="w-full max-h-[640px] object-cover"
            />
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
            {/* Creative Objectives */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Creative Objectives
                </h2>
                <ul className="space-y-3">
                  {project.creativeObjectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)]">
                      <CheckCircle2 className="w-5 h-5 text-[#111318] dark:text-[#C9F36B] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Additional Gallery Assets */}
              {project.gallery.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Campaign Assets
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.gallery.map((asset, index) => (
                      <figure
                        key={index}
                        className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                      >
                        <img
                          src={asset.url}
                          alt={asset.alt}
                          loading="lazy"
                          className="w-full aspect-[4/3] object-cover"
                        />
                        {asset.caption && (
                          <figcaption className="px-4 py-3 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                            {asset.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Metadata Sidebar */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-secondary)]/65 border border-[var(--border-subtle)] space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Brand / Concept
                  </p>
                  <p className="mt-1 font-medium text-[var(--text-primary)]">{project.brandName}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Deliverables
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-primary)]">
                    {project.deliverables.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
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

                <div className="pt-2">
                  <Link
                    to={`/contact?service=${encodeURIComponent(project.serviceType)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] hover:opacity-90 transition-opacity"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Creative Assets */}
          <section className="pt-12 border-t border-[var(--border-subtle)] space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Related Creative Work
              </h2>
              <Link
                to="/work"
                className="text-sm font-semibold text-[var(--text-primary)] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.id} project={rel} />
              ))}
            </div>
          </section>
        </div>
      </article>

      <FinalCTA
        headline="Have a Project in Mind?"
        supportingLine="Let's create something to shine your brand."
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />
    </>
  );
}
