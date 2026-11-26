import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, X } from 'lucide-react';
import { AttimicLogo } from './AttimicLogo';
import { siteConfig } from '../data/siteConfig';
import { useWebsiteSettings } from '../hooks/useStudioData';

export function Footer() {
  const { data: settings } = useWebsiteSettings();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const socialItems = [
    { label: 'Instagram', href: settings.instagramUrl },
    { label: 'WhatsApp', href: siteConfig.contact.whatsappUrl },
  ];

  return (
    <>
      <footer className="bg-[#111318] dark:bg-[#0B0D11] text-[#F5F3ED] border-t border-white/10 rounded-t-[2rem] sm:rounded-t-[2.5rem] transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16">
          {/* Grid: Brand full-width on mobile; Pages (left) + Services (right) side-by-side; Get in Touch below on mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-4 space-y-4">
              <Link
                to="/"
                className="inline-block"
                aria-label="ATTIMIC Creative Studio Home"
              >
                <AttimicLogo size="md" className="[&_span]:text-[#F5F3ED]" />
              </Link>

              <p className="text-sm leading-relaxed text-[#F5F3ED]/65 max-w-xs">
                {settings.tagline}
              </p>

              <div className="pt-1">
                <Link
                  to="/contact"
                  className="btn-smooth group inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#C9F36B] text-[#111318] hover:bg-[#d5f788]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Pages Column (Left on mobile) */}
            <div className="col-span-1 lg:col-span-2 space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9F36B]">
                Pages
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Our Work', to: '/work' },
                  { label: 'Services', to: '/services' },
                  { label: 'About', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#F5F3ED]/85 hover:text-[#C9F36B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column (Right beside Pages on mobile) */}
            <div className="col-span-1 lg:col-span-3 space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9F36B]">
                Services
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Image Advertising', to: '/services#image-advertising' },
                  { label: 'Video Advertising', to: '/services#video-advertising' },
                  { label: 'Product Creative', to: '/services#product-creative' },
                  { label: 'Creative Direction', to: '/services#creative-direction' },
                ].map((service) => (
                  <li key={service.label}>
                    <Link
                      to={service.to}
                      className="text-[#F5F3ED]/85 hover:text-[#C9F36B] transition-colors"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch Column (Below Pages & Services on mobile) */}
            <div className="col-span-2 lg:col-span-3 space-y-3.5 pt-2 lg:pt-0 border-t border-white/10 lg:border-t-0">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9F36B]">
                Get in Touch
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex items-center gap-2 text-[#F5F3ED] hover:text-[#C9F36B] transition-colors break-all font-medium"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#C9F36B]" />
                    <span>{settings.contactEmail}</span>
                  </a>
                  {settings.isPlaceholderEmail && (
                    <p className="mt-1 text-xs text-[#F5F3ED]/50">
                      Placeholder email — configure before launch.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {socialItems.map((social) =>
                    social.href ? (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-[#F5F3ED] hover:bg-[#C9F36B] hover:text-[#111318] transition-colors"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span
                        key={social.label}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-white/[0.06] border border-white/10 text-[#F5F3ED]/60"
                      >
                        <span>{social.label}</span>
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F5F3ED]/55">
            <p>
              &copy; {settings.copyrightYear} {settings.businessName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#F5F3ED] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#F5F3ED] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Clean Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="legal-modal-title" className="font-display text-xl font-bold text-[var(--text-primary)]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {legalModal === 'privacy'
                ? 'ATTIMIC Creative Studio respects your privacy. Information submitted through our project inquiry form is used solely to review your creative brief and respond to your inquiry. Theme preferences are stored locally in your browser.'
                : 'All creative concepts, visual studies, and sample portfolio assets displayed on this website are the intellectual property of ATTIMIC Creative Studio. Project deliverables, timelines, and usage rights are governed by individual client agreements.'}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
