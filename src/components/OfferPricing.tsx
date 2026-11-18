import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles, MessageCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface OfferPricingProps {
  onOpenLeadModal: (note?: string) => void;
}

export const OfferPricing: React.FC<OfferPricingProps> = ({ onOpenLeadModal }) => {
  const [selectedTier, setSelectedTier] = useState<'starter' | 'growth' | 'custom'>('starter');

  const offerBenefits = [
    'One-time website payment',
    'You own the website after delivery',
    'Free personalized demo before payment',
    'Pay only after approving the demo',
    'Delivery in as little as 3 days',
    'Free WhatsApp integration included',
    'Responsive mobile design for all screens',
    'Conversion-focused structure & typography',
    'Revisions included until you are satisfied',
  ];

  const tiers = {
    starter: {
      name: 'Essential Business Presence',
      price: 'Starting from ₹2,000',
      tagline: 'Ideal for single-location businesses, solo professionals & clinics wanting immediate credibility.',
      pages: 'High-Impact 1-to-2 Page Architecture',
      timeline: 'As little as 3 days',
      features: [
        'Complete visual identity & conversion layout',
        'Direct WhatsApp button & click-to-call integration',
        'Google Maps & business directions setup',
        'Mobile optimization & lightning-fast loading',
        'Zero monthly agency lock-in fee',
      ],
    },
    growth: {
      name: 'Multi-Page Authority Suite',
      price: 'Custom scope from ₹4,500',
      tagline: 'For established clinics, upscale restaurants, real estate, and expanding service firms.',
      pages: '3-to-6 Multi-Page Structure',
      timeline: '4–6 days',
      features: [
        'Dedicated service/treatment pages with deep SEO hierarchy',
        'Interactive menu / portfolio gallery filters',
        'Multi-channel WhatsApp routing (Sales, Support, Reception)',
        'Customer testimonials & case study showcase',
        'Speed-optimized responsive architecture',
      ],
    },
    custom: {
      name: 'Bespoke Commerce & Web App',
      price: 'Custom quotation on scope',
      tagline: 'For D2C brands, luxury catalogs, custom integrations, and high-volume operations.',
      pages: 'Full Custom Scale',
      timeline: '7–10 days',
      features: [
        'Full product catalog with high-res zoom & variant picker',
        'Direct WhatsApp order confirmation & cart integration',
        'Payment gateway & dynamic lead routing',
        'Custom interactive calculators or booking flows',
        'Complete repository & codebase handover',
      ],
    },
  };

  const currTier = tiers[selectedTier];

  return (
    <section id="pricing" className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Radical Transparency
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Premium website. One payment. Yours.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            No mandatory monthly website fee. Pay once, approve your demo first, and own your digital asset forever.
          </p>
        </div>

        {/* Main Offer Card */}
        <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden">
          
          {/* Top Headline Strip */}
          <div className="p-6 sm:p-10 bg-neutral-950 text-white dark:bg-neutral-950 border-b border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-sky-400 block mb-1">
                The Core Attimic Web Offer
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  Starting from ₹2,000
                </span>
                <span className="text-xs sm:text-sm font-mono text-neutral-400">
                  / One-time payment
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-neutral-300 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span className="font-semibold text-white">No mandatory monthly website fee.</span> You own 100% after delivery.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenLeadModal('Offer Card Main CTA')}
              className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-sky-400/20"
            >
              <MessageCircle size={16} className="fill-current" />
              <span>Get My Free Demo</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Checklist of 9 Core Benefits */}
          <div className="p-6 sm:p-10 bg-white dark:bg-neutral-900">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-6">
              Included in the Attimic Guarantee:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {offerBenefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={13} strokeWidth={3} />
                  </div>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Scope Clarification Note */}
            <div className="mt-8 p-4 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3 text-xs text-neutral-600 dark:text-neutral-400">
              <HelpCircle size={16} className="text-neutral-400 shrink-0 mt-0.5" />
              <p>
                <span className="font-bold text-neutral-900 dark:text-white">Scope Clarification:</span> Final pricing depends on the website type, number of pages, specific interactive features, and project requirements. You receive an exact, transparent quote before any work starts.
              </p>
            </div>

            {/* Interactive Scope Explorer Tabs */}
            <div className="mt-10 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Explore Project Scopes:
                </span>
                <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-semibold">
                  Transparent Estimates
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
                {(['starter', 'growth', 'custom'] as const).map((tierKey) => (
                  <button
                    key={tierKey}
                    onClick={() => setSelectedTier(tierKey)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      selectedTier === tierKey
                        ? 'bg-neutral-900 text-white dark:bg-neutral-800 border-sky-400'
                        : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                    }`}
                  >
                    <span className="text-xs font-bold block">
                      {tierKey === 'starter' && 'Starter'}
                      {tierKey === 'growth' && 'Growth Suite'}
                      {tierKey === 'custom' && 'Bespoke / D2C'}
                    </span>
                    <span className="text-[11px] font-mono opacity-80">
                      {tierKey === 'starter' && 'From ₹2,000'}
                      {tierKey === 'growth' && 'From ₹4,500'}
                      {tierKey === 'custom' && 'Custom Scope'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Tier Breakdown */}
              <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <div>
                    <h4 className="text-base font-display font-bold text-neutral-950 dark:text-white">
                      {currTier.name}
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {currTier.tagline}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-full border border-sky-200 dark:border-sky-800">
                    {currTier.timeline}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                  {currTier.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check size={13} className="text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white">
                    {currTier.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(`Hi Attimic Web, I want to discuss the "${currTier.name}" package (${currTier.price}) for my business.`)}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>Request on WhatsApp</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
