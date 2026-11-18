import React from 'react';
import { Target, Users, Gem, Unlock, Sparkles } from 'lucide-react';

export const WhyAttimic: React.FC = () => {
  const principles = [
    {
      icon: <Target size={22} className="text-sky-500" />,
      title: 'Built around your business',
      desc: 'Not a random template with your logo inserted. Every layout decision is calibrated specifically to your business model, customer psychology, and local market.',
      tag: 'Zero Generic Templates',
    },
    {
      icon: <Users size={22} className="text-emerald-500" />,
      title: 'Designed for real people',
      desc: 'The website is structured around how customers actually discover, understand, and contact you on their phones in under 15 seconds.',
      tag: 'Frictionless Conversion',
    },
    {
      icon: <Gem size={22} className="text-amber-500" />,
      title: 'Premium by default',
      desc: 'Strong typography, visual hierarchy, responsive speed, and thoughtful interactions. We give your business the visual gravitas of an international leader.',
      tag: 'Creative Agency Quality',
    },
    {
      icon: <Unlock size={22} className="text-purple-500" />,
      title: 'No unnecessary lock-in',
      desc: 'One-time website payment starting from ₹2,000. You own your code, domain, and data after delivery. Zero recurring hostage fees.',
      tag: 'Complete Client Freedom',
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            The Attimic Standard
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Why build with Attimic?
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We are not a Fiverr freelancer, a cheap template reseller, or a bloated corporate agency. We are a high-end creative technology division with an accessible entry price.
          </p>
        </div>

        {/* 4 Core Principles Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
          {principles.map((pr) => (
            <div
              key={pr.title}
              className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-sky-500/40 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                    {pr.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-full">
                    {pr.tag}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-neutral-950 dark:text-white">
                  {pr.title}
                </h3>

                <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {pr.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-xs text-sky-600 dark:text-sky-400 font-semibold">
                Attimic Principle
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
