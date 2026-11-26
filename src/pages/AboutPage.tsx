import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { FinalCTA } from '../components/FinalCTA';
import { useAboutContent } from '../hooks/useStudioData';

export function AboutPage() {
  const { data: content } = useAboutContent();

  return (
    <>
      <PageMeta
        title="About — ATTIMIC Creative Studio"
        description="Learn about ATTIMIC Creative Studio—an independent creative studio focused on distinctive advertising creatives and visual experiences for modern brands."
        canonicalPath="/about"
      />

      {/* Section 1: Hero with full-width background image & Apple-style glassmorphism (no CTA) */}
      <section className="relative w-full min-h-[56vh] sm:min-h-[64vh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={content.heroImageUrl}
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
            <div className="relative space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED]">
                <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                <span>{content.heroLabel}</span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111318] dark:text-[#F5F3ED] leading-[1.08] sm:leading-[1.05]">
                {content.heroHeadline}
              </h1>

              <p className="text-[15px] sm:text-xl text-[#111318]/80 dark:text-[#F5F3ED]/85 max-w-2xl leading-relaxed">
                {content.heroDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Who We Are */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Who We Are
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              {content.whoWeAreHeading}
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-8 space-y-6 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {content.whoWeAreParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Section 3: Our Philosophy */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <Reveal className="mx-auto max-w-4xl text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            Our Philosophy
          </p>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] sm:leading-[1.08]">
            {content.philosophyHeading}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            {content.philosophyDescription}
          </p>
        </Reveal>
      </section>

      {/* Section 4: What We Believe */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl space-y-8">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              What We Believe
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              {content.beliefsHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.beliefs.map((belief, idx) => (
              <Reveal key={belief.title} delayMs={idx * 50}>
                <div className="h-full rounded-2xl p-6 sm:p-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {belief.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {belief.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Approach */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Our Approach
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              {content.approachHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.approachSteps.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 60}>
                <div className="h-full rounded-2xl p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
                  <span className="inline-block font-display text-sm font-bold px-3 py-1 rounded-full bg-[#C9F36B] text-[#111318]">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <FinalCTA
        headline={content.finalCtaHeadline}
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />
    </>
  );
}
