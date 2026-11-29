import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionDivider } from '../components/SectionDivider';
import { FaqSection } from '../components/FaqSection';
import { FinalCTA } from '../components/FinalCTA';
import { useServices, useIndustries, useProjects } from '../hooks/useStudioData';
import { servicesData as fallbackServices } from '../data/servicesData';

export function ServicesPage() {
  const { data: services } = useServices();
  const { data: industries } = useIndustries();
  const { data: projects } = useProjects();

  const [whatWeCanCreateOpen, setWhatWeCanCreateOpen] = useState(false);

  // Interactive auto-scrolling + mouse-draggable Industries track
  const trackRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const step = () => {
      if (!isInteractingRef.current && !isDraggingRef.current && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += 0.55;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [industries.length]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - startXRef.current;
    if (Math.abs(delta) > 5) {
      dragMovedRef.current = true;
    }
    el.scrollLeft = scrollLeftRef.current - delta;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
  };

  const usedIndustryImages = new Set<string>();
  const resolvedIndustries = industries.map((ind) => {
    const catLower = ind.filterCategory.toLowerCase();
    const nameLower = ind.name.toLowerCase();
    const candidates = projects.filter(
      (p) =>
        p.thumbnail &&
        (p.industry.toLowerCase() === catLower ||
          p.categories.some((c) => c.toLowerCase() === catLower) ||
          p.industry.toLowerCase() === nameLower)
    );
    const preferred =
      candidates.find((p) => !usedIndustryImages.has(p.thumbnail)) ?? candidates[0];
    if (preferred?.thumbnail) {
      usedIndustryImages.add(preferred.thumbnail);
    }
    return {
      ...ind,
      visual: preferred?.thumbnail || ind.visual,
      visualAlt: preferred?.thumbnailAlt || ind.visualAlt,
    };
  });

  const standardServices = services.filter((s) => s.id !== 'customized-creatives').slice(0, 4);
  const flagshipService =
    services.find((s) => s.id === 'customized-creatives') ?? fallbackServices[4];

  return (
    <>
      <PageMeta
        title="ATTIMIC Creative Studio"
        description="Distinctive creative work for brands that want to be recognized, remembered and taken seriously. Image Ad Creatives, Video Ad Creatives, Product Creatives, Social Media Creatives, and Customized Creatives."
        canonicalPath="/services"
      />

      {/* Section 1: Hero with full-width background image & Apple-style glassmorphism */}
      <section className="relative w-full min-h-[62vh] sm:min-h-[70vh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6">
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
            <div className="relative space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED]">
                <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                <span>SERVICES</span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] sm:leading-[1.05] text-[#111318] dark:text-[#F5F3ED]">
                Your Brand Deserves a Higher Standard of Creative.
              </h1>

              <p className="text-sm sm:text-base text-[#111318]/80 dark:text-[#F5F3ED]/80 max-w-2xl leading-relaxed">
                From advertising campaigns to product visuals and social media content, we bring
                ideas to life through thoughtful direction, striking visuals and attention to every
                detail. Every creative has a purpose. Every brand deserves a standard worth noticing.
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

      {/* Section 2: Services 01 - 04 (Mobile: Badge -> Image -> Title, Deliverables & CTA; Desktop: Alternating 2-col) */}
      <section id="services-showcase" className="py-10 sm:py-14 px-4 sm:px-6 scroll-mt-24">
        <div className="mx-auto max-w-6xl space-y-10 sm:space-y-14">
          {standardServices.map((service, idx) => {
            const reverse = idx % 2 === 1;

            return (
              <div key={service.id} className="space-y-10 sm:space-y-14">
                <Reveal>
                  <div
                    id={service.id}
                    className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center"
                  >
                    {/* Mobile-first Badge (shown above image on mobile, hidden on lg) */}
                    <div className="lg:hidden">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md backdrop-saturate-150 border border-[#111318]/10 dark:border-white/15 text-xs font-bold uppercase tracking-[0.12em] text-[#111318] dark:text-[#F5F3ED] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.25)]">
                        <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                        <span>{service.number} / {service.title.toUpperCase()}</span>
                      </span>
                    </div>

                    {/* Visual */}
                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                      <div className="rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--card-shadow)]">
                        <img
                          src={service.visual}
                          alt={service.visualAlt}
                          loading="lazy"
                          className="w-full aspect-[16/9] object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`lg:col-span-6 space-y-4 sm:space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                      {/* Desktop Badge */}
                      <div className="hidden lg:block">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md backdrop-saturate-150 border border-[#111318]/10 dark:border-white/15 text-xs font-bold uppercase tracking-[0.12em] text-[#111318] dark:text-[#F5F3ED] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.25)]">
                          <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
                          <span>{service.number} / {service.title.toUpperCase()}</span>
                        </span>
                      </div>

                      {/* Title (below image on mobile, below badge on desktop) */}
                      <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                        {service.headline}
                      </h2>

                      {/* Key Deliverables (always visible) */}
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          KEY DELIVERABLES
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-medium text-[var(--text-primary)]">
                          {service.deliverables.map((deliv) => (
                            <li key={deliv} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C9F36B] shrink-0" aria-hidden="true" />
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
                {idx < standardServices.length - 1 && <SectionDivider />}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Flagship Service 05 — CUSTOMIZED CREATIVES */}
      <section
        id={flagshipService.id}
        className="relative w-full overflow-hidden py-12 sm:py-16 px-4 sm:px-6 scroll-mt-24"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={flagshipService.visual}
            alt=""
            className="w-full h-full object-cover object-center scale-[1.01] blur-[0.75px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111318]/80 via-[#111318]/58 to-[#111318]/88" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111318]/82 via-[#111318]/45 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,243,107,0.14),transparent_55%)]" />
        </div>

        <Reveal className="relative z-10 mx-auto max-w-6xl">
          <div className="relative max-w-4xl rounded-3xl p-5 sm:p-10 lg:p-12 overflow-hidden bg-[#111318]/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] text-[#F5F3ED]">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="relative space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#C9F36B] text-[#111318]">
                  05 / CUSTOMIZED CREATIVES
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] bg-white/10 border border-white/15 text-[#C9F36B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OUR SIGNATURE SERVICE</span>
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#F5F3ED]">
                {flagshipService.headline}
              </h2>

              {/* Interactive WHAT WE CAN CREATE Toggle with Underline + Glow */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => setWhatWeCanCreateOpen((prev) => !prev)}
                  aria-expanded={whatWeCanCreateOpen}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9F36B] underline decoration-[#C9F36B] decoration-2 underline-offset-4 drop-shadow-[0_0_10px_rgba(201,243,107,0.55)] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>WHAT WE CAN CREATE</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      whatWeCanCreateOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {whatWeCanCreateOpen && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F5F3ED]/90 pt-1">
                    {flagshipService.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C9F36B] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <p className="text-sm sm:text-base font-semibold text-[#F5F3ED] pt-1 border-l-2 border-[#C9F36B] pl-3.5">
                Your vision sets the direction. Our creativity brings it to life.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact?service=Customized%20Creatives"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#C9F36B] text-[#111318] hover:bg-[#d5f788]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/contact?service=Customized%20Creatives"
                  className="btn-smooth group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold border border-white/25 bg-white/10 backdrop-blur-md text-[#F5F3ED] hover:bg-white/15"
                >
                  <span>Share Your Idea</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Industries We Create For (Auto-scrolling + Mouse-draggable + Lime accent) */}
      <section className="py-10 sm:py-14 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)] overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-8">
          <Reveal className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
              <span>INDUSTRIES WE CREATE FOR</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Different Industries. One Standard of Creative.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Every industry has its own visual language. We adapt our creative direction to the
              product, audience and identity of the brand we&apos;re working with.
            </p>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => {
            isInteractingRef.current = true;
          }}
          onMouseLeave={() => {
            isInteractingRef.current = false;
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onTouchStart={() => {
            isInteractingRef.current = true;
          }}
          onTouchEnd={() => {
            isInteractingRef.current = false;
          }}
          className="flex gap-4 sm:gap-5 px-4 sm:px-6 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none"
        >
          {[...resolvedIndustries, ...resolvedIndustries].map((ind, idx) => (
            <Link
              key={`${ind.id}-${idx}`}
              to={`/work?industry=${encodeURIComponent(ind.filterCategory)}`}
              draggable={false}
              onClick={(e) => {
                if (dragMovedRef.current) e.preventDefault();
              }}
              className="group w-[260px] sm:w-[320px] shrink-0 rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[#C9F36B]/35 hover:border-[#C9F36B] shadow-[0_0_24px_-10px_rgba(201,243,107,0.3)] transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src={ind.visual}
                  alt={ind.visualAlt}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 space-y-1.5 border-t border-[#C9F36B]/20">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {ind.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#7EB814] dark:text-[#C9F36B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {ind.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions (All closed by default + Lime Green accent) */}
      <FaqSection />

      {/* Section 6: Final CTA */}
      <FinalCTA
        headline="Let's Create Something Your Brand Can Be Proud Of."
        supportingLine="Have a campaign in mind, a product to showcase or an idea you've been waiting to bring to life? Tell us what you're planning. Let's create something distinctive together."
        ctaLabel="Start a Project"
        ctaTo="/contact"
      />
    </>
  );
}
