import React from 'react';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Ethical Reputation Architecture
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Trusted by businesses that want to look better online.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            We don't manufacture fake 5-star testimonials or fabricated revenue numbers. Our work speaks for itself through live, interactive concepts you can test right now.
          </p>
        </div>

        {/* Clean Logo Wall Architecture */}
        <div className="mt-12 p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-center">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-400 mb-6">
            Industries Partnered Across India & Globally
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-xs font-mono font-semibold text-neutral-600 dark:text-neutral-400">
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              Healthcare & Clinics
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              Hospitality & Dining
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              Luxury Real Estate
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              E-commerce & D2C
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              Executive Advisory
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              Local Home Services
            </div>
          </div>
        </div>

        {/* Client Collaboration Standards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <span className="text-xs font-mono font-bold uppercase text-sky-600 dark:text-sky-400 block mb-2">
              Principle 01
            </span>
            <h4 className="text-base font-display font-bold text-neutral-950 dark:text-white">
              No Risk Proof-of-Work
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              We never ask a client to take a blind financial leap of faith. You see an interactive concept custom-tailored to your business before paying anything.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <span className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-2">
              Principle 02
            </span>
            <h4 className="text-base font-display font-bold text-neutral-950 dark:text-white">
              Satisfaction Guaranteed
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Revisions are included until you are completely satisfied with typography, visual balance, and mobile functionality.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <span className="text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400 block mb-2">
              Principle 03
            </span>
            <h4 className="text-base font-display font-bold text-neutral-950 dark:text-white">
              Absolute Ownership
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              You own all files, code, and domains upon final project delivery. We never hold your assets or business identity hostage.
            </p>
          </div>
        </div>

        {/* Direct Action */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => openWhatsApp("Hi Attimic Web, I'd like to get my free website demo concept.")}
            className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-500 transition-colors"
          >
            <MessageCircle size={14} className="fill-current" />
            <span>Request a live demo and test our work yourself</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
};
