import React from 'react';
import { ArrowUpRight, ArrowDown, ShieldCheck, Zap, Layers, Sparkles, MessageCircle } from 'lucide-react';
import { HeroVisualShowcase } from './HeroVisualShowcase';

interface HeroProps {
  onOpenLeadModal: (note?: string) => void;
  onSelectProject: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLeadModal, onSelectProject }) => {
  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const workElem = document.getElementById('work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-neutral-200/70 dark:border-neutral-900 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Division Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-300 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md mb-6 shadow-xs animate-in fade-in slide-in-from-bottom-2 duration-500">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-neutral-800 dark:text-neutral-200">
            Attimic Web — Creative Technology Division
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">|</span>
          <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold">
            Starts ₹2,000
          </span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-neutral-950 dark:text-white max-w-5xl mx-auto leading-[1.08]">
          Websites that make your business{' '}
          <span className="relative inline-block text-sky-600 dark:text-sky-400">
            impossible to ignore.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Premium, conversion-focused websites designed around your business, your customers and your goals.
        </p>

        {/* The Offer Callout */}
        <div className="mt-4 inline-block bg-sky-50 dark:bg-sky-950/40 border border-sky-200/70 dark:border-sky-800/60 rounded-xl px-4 py-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
          <span className="text-sky-700 dark:text-sky-300 font-bold">One-time payment.</span> You own the website. <span className="font-mono text-neutral-950 dark:text-white font-bold">Starting from ₹2,000.</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => onOpenLeadModal('Hero Primary CTA')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold uppercase tracking-wider text-neutral-950 bg-sky-400 hover:bg-sky-300 active:bg-sky-500 rounded-full shadow-lg shadow-sky-400/25 transition-all transform hover:-translate-y-0.5"
          >
            <MessageCircle size={17} className="fill-current" />
            <span>Get My Free Website Demo</span>
            <ArrowUpRight size={17} />
          </button>

          <a
            href="#work"
            onClick={scrollToWork}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold tracking-wide text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white bg-neutral-100 dark:bg-neutral-900 border border-neutral-300/80 dark:border-neutral-800 rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors"
          >
            <span>Explore Our Work</span>
            <ArrowDown size={15} />
          </a>
        </div>

        {/* Compact Trust/Offer Indicators */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 max-w-3xl mx-auto">
          <div className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-sky-400" />
            <span>Free personalized demo</span>
          </div>
          <span className="hidden sm:inline text-neutral-400 dark:text-neutral-700">•</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-emerald-400" />
            <span>Pay after approval</span>
          </div>
          <span className="hidden sm:inline text-neutral-400 dark:text-neutral-700">•</span>
          <div className="flex items-center gap-1.5">
            <Zap size={13} className="text-amber-400" />
            <span>One-time payment</span>
          </div>
          <span className="hidden sm:inline text-neutral-400 dark:text-neutral-700">•</span>
          <div className="flex items-center gap-1.5">
            <Layers size={13} className="text-sky-400" />
            <span>100% Website ownership</span>
          </div>
        </div>

        {/* Visual Hero Composition: Realistic Multi-Industry Interfaces */}
        <HeroVisualShowcase onSelectProject={onSelectProject} />
      </div>
    </section>
  );
};
