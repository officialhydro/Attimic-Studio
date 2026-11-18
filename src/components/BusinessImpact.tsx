import React from 'react';
import { Eye, Shield, HelpCircle, PhoneCall, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

interface BusinessImpactProps {
  onOpenLeadModal: (note?: string) => void;
}

export const BusinessImpact: React.FC<BusinessImpactProps> = ({ onOpenLeadModal }) => {
  const journeySteps = [
    {
      step: '01',
      title: 'DISCOVER',
      subtitle: 'Customer finds your business',
      icon: <Eye size={20} className="text-sky-500" />,
      description: 'Whether from Google, Instagram, WhatsApp status, or word of mouth, a customer arrives at your digital doorstep seeking answers.',
      badge: 'First 3 Seconds',
    },
    {
      step: '02',
      title: 'TRUST',
      subtitle: 'Professional website communicates credibility',
      icon: <Shield size={20} className="text-emerald-500" />,
      description: 'Clean typography, crisp imagery, and fast performance immediately eliminate skepticism. The prospect feels confident you are legitimate and elite.',
      badge: 'Credibility Established',
    },
    {
      step: '03',
      title: 'UNDERSTAND',
      subtitle: 'Customer quickly understands your offer',
      icon: <HelpCircle size={20} className="text-amber-500" />,
      description: 'No rambling jargon or hidden details. Services, pricing expectations, and benefits are laid out with effortless visual hierarchy.',
      badge: 'Zero Confusion',
    },
    {
      step: '04',
      title: 'ACT',
      subtitle: 'Customer calls, messages, books or buys',
      icon: <PhoneCall size={20} className="text-rose-500" />,
      description: 'One-tap WhatsApp enquiry, phone call, or consultation booking. High-friction forms are replaced with instantaneous communication.',
      badge: 'Direct Lead',
    },
    {
      step: '05',
      title: 'GROW',
      subtitle: 'More opportunities from your online presence',
      icon: <TrendingUp size={20} className="text-purple-500" />,
      description: 'Your website works as a 24/7 sales engine, converting prospects while you sleep and compound your local market authority.',
      badge: 'Compounding Revenue',
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-neutral-50/60 dark:bg-neutral-900/30 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Conversion Architecture
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            A website should do more than look good.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Most website designers sell aesthetic decoration. At Attimic Web, we engineer digital experiences around real human psychology and business goals.
          </p>
        </div>

        {/* Customer Journey Flow: 5 Steps with connecting arrows */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {journeySteps.map((step) => (
            <div
              key={step.title}
              className="relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between hover:border-sky-500/40 transition-all shadow-sm group"
            >
              <div>
                {/* Step number & icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-extrabold text-neutral-600 dark:text-neutral-400">
                    {step.step}
                  </span>
                  <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                </div>

                <div className="text-[10px] font-mono uppercase font-bold text-sky-600 dark:text-sky-400 mb-1">
                  Stage {step.step}
                </div>

                <h3 className="text-lg font-display font-bold text-neutral-950 dark:text-white tracking-tight">
                  {step.title}
                </h3>

                <h4 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-1 mb-2">
                  {step.subtitle}
                </h4>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
                <span className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  ✓ {step.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Strategic Takeaway Strip */}
        <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 text-center sm:text-left">
            <span className="font-bold text-neutral-950 dark:text-white">The Bottom Line:</span> When your website is built around this exact psychological sequence, visitors stop leaving and start messaging your team.
          </p>

          <button
            type="button"
            onClick={() => onOpenLeadModal('Business Impact Section CTA')}
            className="shrink-0 text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-500 flex items-center gap-1.5 transition-colors"
          >
            <span>See how this applies to your business</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
};
