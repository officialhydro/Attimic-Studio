import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { FinalCTA } from '../components/FinalCTA';
import { useServices, useIndustries, useFaqs } from '../hooks/useStudioData';

export function ServicesPage() {
  const { data: services } = useServices();
  const { data: industries } = useIndustries();
  const { data: faqs } = useFaqs();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <PageMeta
        title="Services — ATTIMIC Creative Studio"
        description="Explore ATTIMIC's core services: Image Advertising, Video Advertising, Product Creative, and Creative Direction for modern brands."
        canonicalPath="/services"
      />

      {/* Section 1: Hero with full-width background image & Apple-style glassmorphism */}
      <section className="relative w-full min-h-[60vh] sm:min-h-[68vh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/work-audio.jpg"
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
                <span>SERVICES</span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] sm:leading-[1.05] text-[#111318] dark:text-[#F5F3ED]">
                Creative Solutions for Brands That Want to Stand Out.
              </h1>

              <p className="text-[15px] sm:text-lg text-[#111318]/80 dark:text-[#F5F3ED]/85 max-w-2xl leading-relaxed">
                From high-impact product visuals to engaging video advertisements, we create
                strategic creatives that help brands capture attention and communicate their value.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#services-showcase"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
                >
                  <span>Explore Our Services</span>
                  <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <Link
                  to="/contact"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#111318]/20 dark:border-white/20 text-[#111318] dark:text-[#F5F3ED] bg-white/65 dark:bg-white/10 backdrop-blur-md hover:bg-white/90 dark:hover:bg-white/15"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Detailed Service Showcase */}
      <section id="services-showcase" className="py-10 sm:py-14 px-4 sm:px-6 scroll-mt-24">
        <div className="mx-auto max-w-6xl space-y-12 sm:space-y-16">
          {services.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={service.id}>
                <div
                  id={service.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
                >
                  {/* Visual */}
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--card-shadow)]">
                      <img
                        src={service.visual}
                        alt={service.visualAlt}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-6 space-y-4 sm:space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="inline-flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#C9F36B] text-[#111318]">
                        {service.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        {service.title}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                      {service.headline}
                    </h2>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {service.detailedDescription}
                    </p>

                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        Key Deliverables
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-medium text-[var(--text-primary)]">
                        {service.deliverables.map((deliv) => (
                          <li key={deliv} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn-smooth group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
                      >
                        <span>Discuss This Service</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Section 3: Industries We Create For */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl space-y-8">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Industries We Create For
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Creative for Every Industry.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, idx) => (
              <Reveal key={ind.id} delayMs={idx * 40}>
                <Link
                  to={`/work?industry=${encodeURIComponent(ind.filterCategory)}`}
                  className="group block h-full rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[var(--card-shadow)] transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)]">
                    <img
                      src={ind.visual}
                      alt={ind.visualAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {ind.name}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-7">
          <Reveal className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--text-primary)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Final CTA */}
      <FinalCTA
        headline="Ready to Create Something Different?"
        supportingLine="Have a product, campaign, or brand that deserves attention? Let's bring your next creative idea to life."
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />
    </>
  );
}
