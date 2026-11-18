import React from 'react';
import { MessageSquare, LayoutTemplate, ThumbsUp, Rocket, Sparkles, Clock } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Tell us about your business',
      description: 'Send a few basic details through WhatsApp about what you do, who your ideal customers are, and your main goal.',
      icon: <MessageSquare size={22} className="text-sky-500" />,
      tag: '60 Seconds on WhatsApp',
    },
    {
      step: '02',
      title: 'We create your demo',
      description: 'Our creative team designs a personalized, interactive website concept specifically for your business so you can see it live.',
      icon: <LayoutTemplate size={22} className="text-emerald-500" />,
      tag: 'Zero Cost • Zero Obligation',
    },
    {
      step: '03',
      title: 'You approve the concept',
      description: 'You review the demo on your phone or computer. There is zero payment required for the demo. You pay only if you love it and decide to proceed.',
      icon: <ThumbsUp size={22} className="text-amber-500" />,
      tag: 'Pay Only After Approval',
    },
    {
      step: '04',
      title: 'We build & launch',
      description: 'Once approved, we build out the full website, integrate WhatsApp, configure everything, and hand over complete ownership to you.',
      icon: <Rocket size={22} className="text-purple-500" />,
      tag: 'As Little As 3 Days',
    },
  ];

  return (
    <section id="process" className="py-24 lg:py-32 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Simple 4-Step Process
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            How it works.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            From initial WhatsApp message to a live, high-converting website in as little as 3 days.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((st) => (
            <div
              key={st.step}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between hover:border-sky-500/40 transition-all shadow-sm group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-extrabold text-neutral-400 dark:text-neutral-500">
                    STEP {st.step}
                  </span>
                  <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 group-hover:scale-110 transition-transform">
                    {st.icon}
                  </div>
                </div>

                <h3 className="text-lg font-display font-bold text-neutral-950 dark:text-white">
                  {st.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {st.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {st.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Realistic Delivery Notice */}
        <div className="mt-10 text-center max-w-2xl mx-auto flex items-center justify-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <Clock size={14} className="text-amber-500 shrink-0" />
          <span>
            Fast delivery: as little as 3 days after required content/assets are received and project scope is confirmed.
          </span>
        </div>

      </div>
    </section>
  );
};
