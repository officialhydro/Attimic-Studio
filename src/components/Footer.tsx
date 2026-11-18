import React from 'react';
import { ArrowUpRight, MessageCircle, Mail, MapPin, Globe } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface FooterProps {
  onOpenLeadModal: (note?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLeadModal }) => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center font-display font-bold text-sky-400">
                <span>AW</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg text-white tracking-tight leading-none">
                  ATTIMIC <span className="font-medium text-neutral-400">WEB</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase text-neutral-400 font-semibold mt-0.5">
                  BY ATTIMIC STUDIO
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-300 max-w-sm leading-relaxed">
              Premium websites for businesses that want to be taken seriously. One-time payment starting from ₹2,000. Free demo before payment.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs text-neutral-300 font-mono">
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-sky-400" />
                Designing for clients across India & Worldwide
              </span>
              <span className="flex items-center gap-2">
                <Mail size={13} className="text-sky-400" />
                hello@attimic.com
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#work')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Work & Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#services')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#industries')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Industries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#process')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Our Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#pricing')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Pricing & Guarantee
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#faq')}
                  className="hover:text-sky-400 transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & WhatsApp CTA */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Skip traditional agency sales cycles. Connect with a design lead directly on WhatsApp and receive your custom concept in days.
            </p>

            <div className="pt-1 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenLeadModal('Footer CTA')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <MessageCircle size={15} className="fill-current" />
                <span>Get Free Demo</span>
                <ArrowUpRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => openWhatsApp("Hi Attimic Web, I'd like to ask a question regarding your web design services.")}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 text-xs font-semibold transition-colors"
              >
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-300">
          <p>© 2026 Attimic Web. All rights reserved. A division of Attimic.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>One-Time Website Payment</span>
            <span>•</span>
            <span>100% Client Ownership</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe size={11} className="text-sky-400" />
              attimic.com
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
