import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ProjectCard } from '../components/ProjectCard';
import { AttimicLogo } from '../components/AttimicLogo';
import { FaqSection } from '../components/FaqSection';
import { FinalCTA } from '../components/FinalCTA';
import { useHomepageContent, useProjects, useServices } from '../hooks/useStudioData';

export function HomePage() {
  const { data: content } = useHomepageContent();
  const { data: projects } = useProjects();
  const { data: services } = useServices();
  const featuredList = projects.filter((p) => p.featured);
  const featuredProjects = (
    featuredList.length >= 4
      ? featuredList
      : [...featuredList, ...projects.filter((p) => !p.featured)]
  ).slice(0, 4);

  return (
    <>
      <PageMeta
        title="ATTIMIC Creative Studio"
        description="ATTIMIC is a premium creative studio serving brands and businesses across different industries. Creatives That Set the Standard."
        canonicalPath="/"
      />

      {/* Section 2: Hero */}
      <section className="relative w-full min-h-[60vh] sm:min-h-[68vh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6">
        {/* Full-width background product image or video */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          {content.heroVideoUrl ? (
            <video
              src={content.heroVideoUrl}
              poster={content.heroImageUrl}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover object-center scale-[1.01] blur-[0.75px]"
            />
          ) : (
            <img
              src={content.heroImageUrl}
              alt=""
              className="w-full h-full object-cover object-center scale-[1.01] blur-[0.75px]"
            />
          )}
          {/* Soft theme-aware gradient overlays for depth and text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-white/20 to-white/65 dark:from-[#111318]/65 dark:via-[#111318]/40 dark:to-[#111318]/78 transition-colors duration-300" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F3ED]/65 via-[#FFFFFF]/25 to-transparent dark:from-[#111318]/75 dark:via-[#111318]/35 dark:to-transparent transition-colors duration-300" />
          {/* Subtle glossy ambient light reflection */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.35),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(201,243,107,0.10),transparent_55%)]" />
        </div>

        {/* Foreground content layered above image with Apple-style glassmorphism */}
        <div className="relative z-10 mx-auto max-w-6xl w-full">
          <div className="relative max-w-3xl rounded-3xl p-5 sm:p-10 md:p-12 overflow-hidden bg-white/62 dark:bg-[#111318]/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/65 dark:border-white/12 shadow-[0_20px_60px_-15px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-300">
            {/* Gentle diagonal glossy reflection */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-white/[0.08] dark:via-transparent"
              aria-hidden="true"
            />

            <div className="relative space-y-4 sm:space-y-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED]">
                <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                <span>{content.heroBadge.replace(/^ATTIMIC\s+/i, '')}</span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.08] sm:leading-[1.03] text-[#111318] dark:text-[#F5F3ED]">
                {content.heroHeadline}
              </h1>

              <p className="text-[15px] sm:text-xl text-[#111318]/80 dark:text-[#F5F3ED]/85 max-w-2xl leading-relaxed">
                {content.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/work"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
                >
                  <span>{content.heroPrimaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#111318]/20 dark:border-white/20 text-[#111318] dark:text-[#F5F3ED] bg-white/65 dark:bg-white/10 backdrop-blur-md hover:bg-white/90 dark:hover:bg-white/15"
                >
                  <span>{content.heroSecondaryCtaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Selected Work */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
          <Reveal className="flex items-center justify-between gap-3 sm:gap-6">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Our Recent Works
            </h2>
            <Link
              to="/work"
              className="btn-smooth group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border border-[#C9F36B]/50 bg-[#C9F36B]/15 text-[#4E7A00] dark:text-[#C9F36B] shadow-[0_0_20px_-4px_rgba(201,243,107,0.35)] hover:bg-[#C9F36B] hover:text-[#111318] hover:border-[#C9F36B] hover:shadow-[0_0_28px_-2px_rgba(201,243,107,0.6)]"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[78vw] sm:w-[330px] lg:w-[360px] shrink-0 snap-start"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: What We Do */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
          <Reveal className="max-w-2xl space-y-3">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Creatives That Set the Standard.
            </h2>
          </Reveal>

          <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
            {services.map((service) => (
              <div
                key={service.id}
                className="w-[78vw] sm:w-[330px] lg:w-[360px] shrink-0 snap-start"
              >
                <Link
                  to={`/services#${service.id}`}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[var(--card-shadow)] transition-all duration-300"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[var(--bg-secondary)]">
                    <img
                      src={service.visual}
                      alt={service.visualAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          {service.number} / {service.mediaBadge}
                        </span>
                        <span className="w-7 h-7 rounded-full flex items-center justify-center border border-[var(--border-subtle)] group-hover:bg-[#C9F36B] group-hover:text-[#111318] group-hover:border-[#C9F36B] transition-colors shrink-0">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Brand Philosophy */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end border-l-4 border-[#C9F36B] pl-4 sm:pl-10">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <AttimicLogo size="md" />
              <h2 className="font-display text-[1.65rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] sm:leading-[1.06]">
                {content.philosophyHeading}{' '}
                <span className="text-[#7EB814] dark:text-[#C9F36B]">{content.philosophyAccentText}</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-lg font-medium text-[#111318] dark:text-[#F5F3ED] leading-relaxed">
                {content.philosophyDescription}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 6: Frequently Asked Questions */}
      <FaqSection />

      {/* Section 7: Final CTA */}
      <FinalCTA
        headline={content.finalCtaHeadline}
        supportingLine={content.finalCtaSupporting}
        ctaLabel={content.finalCtaLabel}
        ctaTo="/contact"
      />
    </>
  );
}
