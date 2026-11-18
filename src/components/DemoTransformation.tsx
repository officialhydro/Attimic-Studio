import React, { useState } from 'react';
import { ArrowRight, Check, X, Sparkles, MessageCircle, ShieldCheck, Clock, Zap } from 'lucide-react';

interface DemoTransformationProps {
  onOpenLeadModal: (note?: string) => void;
}

export const DemoTransformation: React.FC<DemoTransformationProps> = ({ onOpenLeadModal }) => {
  const [activeIndustry, setActiveIndustry] = useState<'clinic' | 'restaurant' | 'contractor'>('clinic');

  const scenarios = {
    clinic: {
      business: 'Modern Dental Practice',
      before: {
        title: 'Old / Generic Presence',
        points: [
          'Unresponsive, unreadable on smartphones',
          'Hidden phone number, no direct WhatsApp button',
          'Clinical jargon that creates patient anxiety',
          'High visitor bounce rate with zero tracked bookings',
        ],
        badge: 'Losing 8 out of 10 visitors to competitors',
      },
      after: {
        title: 'With Attimic Web Redesign',
        points: [
          'High-trust aesthetic with doctor credentials & clinic photos',
          'One-tap WhatsApp appointment triage with pre-filled message',
          'Clear procedure breakdown & transparent consultation pricing',
          'Sub-second load speed with 100% mobile perfection',
        ],
        badge: 'Turns visitors into verified WhatsApp appointment queries',
      },
    },
    restaurant: {
      business: 'Boutique Cafe & Bistro',
      before: {
        title: 'Typical Clunky Setup',
        points: [
          'Unreadable 15MB PDF menu that visitors have to download',
          'No direct way to reserve a table without calling during busy hours',
          'Low-resolution phone photos that look unappetizing',
          'Losing 25-30% commissions on third-party aggregator apps',
        ],
        badge: 'Zero direct customer relationship',
      },
      after: {
        title: 'With Attimic Web Redesign',
        points: [
          'Interactive sensory mobile menu with dietary toggles',
          'Instant WhatsApp concierge for weekend table reservations',
          'Editorial ambiance & signature dish photography showcase',
          'Zero commissions — all customers contact your restaurant directly',
        ],
        badge: 'Full tables with direct WhatsApp reservations',
      },
    },
    contractor: {
      business: 'Custom Interiors & Stone Studio',
      before: {
        title: 'Typical Contractor Site',
        points: [
          'Generic template with stock photos from foreign countries',
          'Vague "Submit for inquiry" form that rarely gets filled',
          'No slab samples, edge profiles, or material transparency',
          'Look indistinguishable from fly-by-night operators',
        ],
        badge: 'Prospects hesitate and leave',
      },
      after: {
        title: 'With Attimic Web Redesign',
        points: [
          'High-res material catalog with marble, quartz & finishes',
          '"Send kitchen layout on WhatsApp for instant quote" workflow',
          'Showroom location with interactive map directions',
          'High-gravitas design that commands premium project pricing',
        ],
        badge: 'Steady stream of qualified, high-ticket quote inquiries',
      },
    },
  };

  const curr = scenarios[activeIndustry];

  return (
    <section className="py-20 lg:py-28 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 mb-3">
            <Sparkles size={12} />
            The Zero-Risk Transformation
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            What if this was your website?
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Tell us about your business. We'll create a <span className="font-semibold text-neutral-900 dark:text-white">personalized website concept</span> so you can see what Attimic Web could build for you before spending anything.
          </p>
        </div>

        {/* Industry Switcher Buttons */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400 font-semibold mr-1">
            Compare:
          </span>
          {(['clinic', 'restaurant', 'contractor'] as const).map((ind) => (
            <button
              key={ind}
              onClick={() => setActiveIndustry(ind)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeIndustry === ind
                  ? 'bg-neutral-900 text-white dark:bg-sky-400 dark:text-neutral-950 shadow-sm'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {ind === 'clinic' && 'Dental / Clinic'}
              {ind === 'restaurant' && 'Restaurant / Cafe'}
              {ind === 'contractor' && 'Local Business'}
            </button>
          ))}
        </div>

        {/* Visual Transformation Cards: Before vs After */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Card: The Problem (Before) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-rose-500/60" />
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20">
                  Before Attimic Web
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400 font-mono">
                  {curr.business}
                </span>
              </div>

              <h3 className="text-xl font-display font-bold text-neutral-900 dark:text-white">
                {curr.before.title}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {curr.before.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                    <div className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={12} strokeWidth={3} />
                    </div>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-200 dark:border-neutral-800/80 text-xs font-medium text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
              <span>⚠️ Result:</span>
              <span>{curr.before.badge}</span>
            </div>
          </div>

          {/* Right Card: The Transformation (With Attimic Web) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border-2 border-sky-400/80 dark:border-sky-500/80 shadow-xl shadow-sky-500/5 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-sky-400" />
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/80 px-2.5 py-1 rounded-full border border-sky-300 dark:border-sky-700">
                  With Attimic Web
                </span>
                <span className="text-xs text-sky-600 dark:text-sky-400 font-mono font-semibold flex items-center gap-1">
                  <Zap size={11} className="fill-current" />
                  High Conversion Machine
                </span>
              </div>

              <h3 className="text-xl font-display font-bold text-neutral-900 dark:text-white">
                {curr.after.title}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {curr.after.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-800 dark:text-neutral-200">
                    <div className="w-5 h-5 rounded-full bg-sky-400/20 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Result: {curr.after.badge}</span>
            </div>
          </div>

        </div>

        {/* The Reversal Guarantee Box & CTA */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-neutral-900 text-white dark:bg-neutral-950 border border-neutral-800 text-center max-w-3xl mx-auto shadow-xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-sky-400 mb-2">
            <Clock size={13} />
            Fast Delivery • As little as 3 days
          </div>

          <h3 className="text-2xl sm:text-3xl font-display font-bold">
            You don't pay for the demo.
          </h3>

          <p className="mt-2 text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
            You only pay if you approve the concept and want us to build the complete website. Starting from ₹2,000.
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenLeadModal('Transformation Section CTA')}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-neutral-950 bg-sky-400 hover:bg-sky-300 active:bg-sky-500 rounded-full shadow-lg shadow-sky-400/20 transition-all transform hover:-translate-y-0.5"
            >
              <MessageCircle size={17} className="fill-current" />
              <span>Get My Free Demo</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
