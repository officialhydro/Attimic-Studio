import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Clock, MessageCircle, Layers, Palette, ShoppingBag, Globe, RefreshCw } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { openWhatsApp } from '../utils/whatsapp';

interface ServicesProps {
  onOpenLeadModal: (note?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenLeadModal }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(servicesData[0].id);

  const selectedService = servicesData.find((s) => s.id === selectedServiceId) || servicesData[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'website-design':
        return <Globe size={18} className="text-sky-500" />;
      case 'website-redesign':
        return <RefreshCw size={18} className="text-emerald-500" />;
      case 'landing-pages':
        return <Layers size={18} className="text-amber-500" />;
      case 'ecommerce-websites':
        return <ShoppingBag size={18} className="text-indigo-500" />;
      case 'portfolio-personal-brand':
        return <Sparkles size={18} className="text-purple-500" />;
      case 'branding-digital-identity':
        return <Palette size={18} className="text-rose-500" />;
      default:
        return <Globe size={18} className="text-sky-500" />;
    }
  };

  const handleDiscussService = (title: string) => {
    openWhatsApp(`Hi Attimic Web, I'm interested in discussing the "${title}" service for my business.`);
  };

  return (
    <section id="services" className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Tailored Engineering
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Services designed to drive real revenue.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We don't sell hours or generic templates. We deliver complete, conversion-focused digital assets that you own outright.
          </p>
        </div>

        {/* Editorial Layout: Left Navigation List + Right Expanded Detail Canvas */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Service Menu */}
          <div className="lg:col-span-5 space-y-2.5">
            {servicesData.map((svc) => (
              <button
                key={svc.id}
                onClick={() => setSelectedServiceId(svc.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all flex items-center justify-between border ${
                  selectedServiceId === svc.id
                    ? 'bg-white dark:bg-neutral-900 border-sky-500 dark:border-sky-400 shadow-md scale-[1.01]'
                    : 'bg-neutral-50/70 dark:bg-neutral-950/60 border-neutral-200/80 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 shrink-0">
                    {getServiceIcon(svc.id)}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-display font-bold text-neutral-950 dark:text-white">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1 mt-0.5">
                      {svc.tagline}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 ml-2">
                  <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 font-semibold block text-right">
                    From {svc.startingPrice}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Detailed Feature Showcase */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl relative overflow-hidden">
            {/* Top decorative badge */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-neutral-200/80 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
                  {getServiceIcon(selectedService.id)}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  Service Specifications
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-neutral-600 dark:text-neutral-400">
                <span className="flex items-center gap-1">
                  <Clock size={13} className="text-amber-500" />
                  {selectedService.turnaroundTime}
                </span>
                <span>•</span>
                <span className="font-bold text-neutral-900 dark:text-white">
                  Starts at {selectedService.startingPrice}
                </span>
              </div>
            </div>

            {/* Service Title & Detailed Description */}
            <div className="mt-6">
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
                {selectedService.title}
              </h3>

              <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 mt-1">
                {selectedService.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {selectedService.description}
              </p>
            </div>

            {/* Deliverables Checklist */}
            <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-neutral-800">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-4">
                What's Included in Every Project
              </h4>

              <div className="space-y-3">
                {selectedService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal For callout */}
            <div className="mt-8 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
              <span className="font-bold text-neutral-950 dark:text-white block mb-0.5">
                Ideal For:
              </span>
              {selectedService.idealFor}
            </div>

            {/* Service CTAs */}
            <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleDiscussService(selectedService.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-emerald-500/20"
              >
                <MessageCircle size={15} className="fill-current" />
                <span>Discuss On WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenLeadModal(`Interested in ${selectedService.title}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Get Free Demo</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
