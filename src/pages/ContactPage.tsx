import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';
import { isSupabaseConfigured } from '../lib/supabase';
import { submitContactInquiry } from '../lib/contentService';
import { useWebsiteSettings } from '../hooks/useStudioData';

const SERVICE_OPTIONS = [
  'Image Advertising',
  'Video Advertising',
  'Product Creative',
  'Creative Direction',
  'Multiple Services',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500+',
  'Custom',
];

const TIMELINE_OPTIONS = [
  'Urgent (1–2 weeks)',
  'Standard (2–4 weeks)',
  'Flexible (1–2 months)',
  'Custom',
];

interface FormValues {
  fullName: string;
  workEmail: string;
  brandName: string;
  websiteOrSocial: string;
  serviceRequired: string;
  budget: string;
  customBudget: string;
  timeline: string;
  customTimeline: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactPage() {
  const { data: settings } = useWebsiteSettings();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    workEmail: '',
    brandName: '',
    websiteOrSocial: '',
    serviceRequired: SERVICE_OPTIONS.includes(preselectedService)
      ? preselectedService
      : 'Image Advertising',
    budget: '$1,000 – $3,000',
    customBudget: '',
    timeline: 'Standard (2–4 weeks)',
    customTimeline: '',
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.workEmail.trim()) {
      next.workEmail = 'Please enter your work email.';
    } else if (!emailRegex.test(values.workEmail.trim())) {
      next.workEmail = 'Please enter a valid email address.';
    }

    if (!values.brandName.trim()) {
      next.brandName = 'Please enter your brand or company name.';
    }

    if (values.websiteOrSocial.trim()) {
      const urlCandidate = values.websiteOrSocial.trim();
      if (!/^https?:\/\/.+\..+/i.test(urlCandidate) && !/^[a-z0-9.-]+\.[a-z]{2,}/i.test(urlCandidate)) {
        next.websiteOrSocial = 'Please enter a valid URL (e.g. https://yourbrand.com).';
      }
    }

    if (values.budget === 'Custom' && !values.customBudget.trim()) {
      next.customBudget = 'Please specify your estimated budget.';
    }

    if (values.timeline === 'Custom' && !values.customTimeline.trim()) {
      next.customTimeline = 'Please specify your target timeline.';
    }

    if (!values.description.trim() || values.description.trim().length < 15) {
      next.description = 'Please share a brief overview of your project (at least 15 characters).';
    }

    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isSupabaseConfigured && !siteConfig.form.endpoint) {
      setStatus('unconfigured');
      setStatusMessage(
        'Backend is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local (or set VITE_CONTACT_ENDPOINT), or use the direct email option below.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const payload = {
        fullName: values.fullName.trim(),
        workEmail: values.workEmail.trim(),
        brandName: values.brandName.trim(),
        websiteOrSocial: values.websiteOrSocial.trim(),
        serviceRequired: values.serviceRequired,
        budget: values.budget === 'Custom' ? values.customBudget.trim() : values.budget,
        timeline: values.timeline === 'Custom' ? values.customTimeline.trim() : values.timeline,
        description: values.description.trim(),
      };

      if (isSupabaseConfigured) {
        await submitContactInquiry(payload);
      } else {
        const res = await fetch(siteConfig.form.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
      }

      setStatus('success');
      setStatusMessage(
        'Your project inquiry has been saved. Redirecting you to WhatsApp...'
      );

      const waText = encodeURIComponent(
        [
          'Hi ATTIMIC Creative Studio, I would like to discuss a project:',
          `Name: ${payload.fullName}`,
          `Email: ${payload.workEmail}`,
          `Brand: ${payload.brandName}`,
          payload.websiteOrSocial ? `Website/Social: ${payload.websiteOrSocial}` : '',
          `Service: ${payload.serviceRequired}`,
          `Budget: ${payload.budget}`,
          `Timeline: ${payload.timeline}`,
          `Details: ${payload.description}`,
        ]
          .filter(Boolean)
          .join('\n')
      );
      window.location.href = `${siteConfig.contact.whatsappUrl}?text=${waText}`;
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not submit your inquiry right now. Please try again or reach out directly by email.'
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${values.brandName || 'New Brand'} — ${values.serviceRequired}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${values.fullName}`,
        `Work Email: ${values.workEmail}`,
        `Brand / Company: ${values.brandName}`,
        `Website / Social: ${values.websiteOrSocial || 'N/A'}`,
        `Service Required: ${values.serviceRequired}`,
        `Budget: ${values.budget === 'Custom' ? values.customBudget : values.budget}`,
        `Timeline: ${values.timeline === 'Custom' ? values.customTimeline : values.timeline}`,
        '',
        'Project Description:',
        values.description,
      ].join('\n')
    );
    return `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--text-primary)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors';

  const socialLinks = [
    { label: 'Instagram', href: settings.instagramUrl },
    { label: 'WhatsApp', href: siteConfig.contact.whatsappUrl },
  ];

  return (
    <>
      <PageMeta
        title="Contact — ATTIMIC Creative Studio"
        description="Start a project with ATTIMIC Creative Studio. Share your brand, goals, and timeline for advertising creatives, product visuals, or creative direction."
        canonicalPath="/contact"
      />

      {/* Section 1: Hero */}
      <section className="pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#111318]/10 dark:border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#F5F3ED] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
            <span>CONTACT</span>
          </div>
          <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] max-w-3xl leading-[1.08] sm:leading-[1.05]">
            Have a Project in Mind?
          </h1>
          <p className="text-[15px] sm:text-xl text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Tell us about your brand, your ideas, and what you want to create. Let&apos;s explore
            how ATTIMIC can bring your vision to life.
          </p>
        </div>
      </section>

      {/* Section 2 & 3: Project Inquiry Form & Direct Contact */}
      <section className="pb-10 sm:pb-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Inquiry Form */}
          <Reveal className="lg:col-span-8">
            <div className="rounded-3xl p-6 sm:p-10 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--card-shadow)]">
              {status === 'success' ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-[#C9F36B] text-[#111318] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    Inquiry Received
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto">
                    {statusMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setStatusMessage('');
                    }}
                    className="px-6 py-3 rounded-full text-sm font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="block text-sm font-medium text-[var(--text-primary)]">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={values.fullName}
                        onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                        placeholder="Your full name"
                        className={inputClass}
                        required
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-500">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Work Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="workEmail" className="block text-sm font-medium text-[var(--text-primary)]">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="workEmail"
                        type="email"
                        value={values.workEmail}
                        onChange={(e) => setValues({ ...values, workEmail: e.target.value })}
                        placeholder="you@company.com"
                        className={inputClass}
                        required
                      />
                      {errors.workEmail && (
                        <p className="text-xs text-red-500">{errors.workEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Brand / Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="brandName" className="block text-sm font-medium text-[var(--text-primary)]">
                        Brand / Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="brandName"
                        type="text"
                        value={values.brandName}
                        onChange={(e) => setValues({ ...values, brandName: e.target.value })}
                        placeholder="Your brand name"
                        className={inputClass}
                        required
                      />
                      {errors.brandName && (
                        <p className="text-xs text-red-500">{errors.brandName}</p>
                      )}
                    </div>

                    {/* Website or Social Media Link */}
                    <div className="space-y-1.5">
                      <label htmlFor="websiteOrSocial" className="block text-sm font-medium text-[var(--text-primary)]">
                        Website or Social Media Link
                      </label>
                      <input
                        id="websiteOrSocial"
                        type="url"
                        value={values.websiteOrSocial}
                        onChange={(e) => setValues({ ...values, websiteOrSocial: e.target.value })}
                        placeholder="https://yourbrand.com"
                        className={inputClass}
                      />
                      {errors.websiteOrSocial && (
                        <p className="text-xs text-red-500">{errors.websiteOrSocial}</p>
                      )}
                    </div>
                  </div>

                  {/* Service Required */}
                  <div className="space-y-1.5">
                    <label htmlFor="serviceRequired" className="block text-sm font-medium text-[var(--text-primary)]">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      value={values.serviceRequired}
                      onChange={(e) => setValues({ ...values, serviceRequired: e.target.value })}
                      className={inputClass}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="budget" className="block text-sm font-medium text-[var(--text-primary)]">
                        Project Budget
                      </label>
                      <select
                        id="budget"
                        value={values.budget}
                        onChange={(e) => setValues({ ...values, budget: e.target.value })}
                        className={inputClass}
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {values.budget === 'Custom' && (
                        <div>
                          <input
                            type="text"
                            value={values.customBudget}
                            onChange={(e) => setValues({ ...values, customBudget: e.target.value })}
                            placeholder="Enter custom budget range"
                            aria-label="Custom project budget"
                            className={inputClass}
                          />
                          {errors.customBudget && (
                            <p className="mt-1 text-xs text-red-500">{errors.customBudget}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="timeline" className="block text-sm font-medium text-[var(--text-primary)]">
                        Project Timeline
                      </label>
                      <select
                        id="timeline"
                        value={values.timeline}
                        onChange={(e) => setValues({ ...values, timeline: e.target.value })}
                        className={inputClass}
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {values.timeline === 'Custom' && (
                        <div>
                          <input
                            type="text"
                            value={values.customTimeline}
                            onChange={(e) => setValues({ ...values, customTimeline: e.target.value })}
                            placeholder="Enter target launch date or timeline"
                            aria-label="Custom project timeline"
                            className={inputClass}
                          />
                          {errors.customTimeline && (
                            <p className="mt-1 text-xs text-red-500">{errors.customTimeline}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="description" className="block text-sm font-medium text-[var(--text-primary)]">
                      Project Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      rows={5}
                      value={values.description}
                      onChange={(e) => setValues({ ...values, description: e.target.value })}
                      placeholder="Tell us about your product, campaign goals, target platforms, and what you'd like to create..."
                      className={inputClass}
                      required
                    />
                    {errors.description && (
                      <p className="text-xs text-red-500">{errors.description}</p>
                    )}
                  </div>

                  {/* Feedback Banners */}
                  {(status === 'error' || status === 'unconfigured') && (
                    <div
                      role="alert"
                      className="rounded-2xl p-4 bg-[var(--bg-secondary)] border border-[var(--border-strong)] flex items-start gap-3 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-[var(--text-primary)] shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <p className="text-[var(--text-primary)] leading-relaxed">{statusMessage}</p>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] underline underline-offset-4"
                        >
                          <span>Open pre-filled brief in email client</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-smooth group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>
                        {status === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct Contact Sidebar */}
          <Reveal delayMs={100} className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-secondary)]/65 border border-[var(--border-subtle)] space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Direct Contact
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Reach the Studio
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Official Email
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-[var(--text-primary)] hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" />
                  <span>{settings.contactEmail}</span>
                </a>
                {settings.isPlaceholderEmail && (
                  <p className="text-xs text-[var(--text-secondary)]">
                    Placeholder email — update in Website Settings before production.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Social Channels
                </p>
                <ul className="space-y-2.5 text-sm">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      {social.href ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-smooth inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318]"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <div className="flex items-center justify-between text-[var(--text-secondary)]">
                          <span>{social.label}</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            Link pending
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
