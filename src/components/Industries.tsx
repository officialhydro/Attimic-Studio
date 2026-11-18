import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { industriesData } from '../data/industriesData';
import { openWhatsApp } from '../utils/whatsapp';

interface IndustriesProps {
  onSelectProjectByName: (name: string) => void;
  onOpenLeadModal: (note?: string) => void;
}

export const Industries: React.FC<IndustriesProps> = ({ onSelectProjectByName }) => {
  const [activeIndustryId, setActiveIndustryId] = useState<string>(industriesData[0].id);

  const activeInd = industriesData.find((i) => i.id === activeIndustryId) || industriesData[0];

  const handleConsultIndustry = (name: string) => {
    openWhatsApp(`Hi Attimic Web, my business is in the "${name}" industry. I'd like to see a free website demo tailored to my field.`);
  };

  return (
    <section id="industries" className="py-24 lg:py-32 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Industry-Specific Conversion Design
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            One design system doesn't fit every business.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Every industry has different customers, expectations and buying behavior. We design the experience around yours.
          </p>
        </div>

        {/* Industry Selector Grid */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
          {industriesData.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveIndustryId(ind.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeIndustryId === ind.id
                  ? 'bg-neutral-950 text-white dark:bg-sky-400 dark:text-neutral-950 shadow-md scale-105'
                  : 'bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        {/* Focused Industry Strategy Card */}
        <div className="mt-10 p-6 sm:p-10 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 block mb-1">
                Industry Blueprint
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-neutral-950 dark:text-white">
                {activeInd.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onSelectProjectByName(activeInd.sampleProject)}
              className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
            >
              <span>View Case Study ({activeInd.sampleProject})</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <p className="mt-6 text-base sm:text-lg font-medium text-neutral-800 dark:text-neutral-200">
            "{activeInd.headline}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
              <span className="text-[11px] font-mono font-bold uppercase text-rose-600 dark:text-rose-400 block mb-1">
                Typical Failure Point
              </span>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                {activeInd.keyChallenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/60 dark:border-sky-900/40">
              <span className="text-[11px] font-mono font-bold uppercase text-sky-700 dark:text-sky-300 block mb-1">
                Attimic Web Solution
              </span>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                {activeInd.conversionSolution}
              </p>
            </div>
          </div>

          {/* Key conversion triggers */}
          <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block mb-3">
              Essential Conversion Triggers Built In:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeInd.keyTriggers.map((trig, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                  <span>{trig}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-neutral-600 dark:text-neutral-400 text-center sm:text-left">
              Want to see how your specific business will look?
            </span>

            <button
              type="button"
              onClick={() => handleConsultIndustry(activeInd.name)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              <MessageCircle size={14} className="fill-current" />
              <span>Get Demo For {activeInd.name}</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
