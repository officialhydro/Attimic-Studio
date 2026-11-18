import { useState } from 'react';
import { ExternalLink, Sparkles, MessageCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { portfolioProjects } from '../data/portfolioData';
import type { IndustryCategory, PortfolioProject } from '../types';
import { openWhatsApp } from '../utils/whatsapp';

interface PortfolioProps {
  onSelectProject: (id: string) => void;
  onOpenLeadModal: (note?: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<IndustryCategory>('All');

  const categories: IndustryCategory[] = [
    'All',
    'Local Business',
    'Healthcare',
    'Dental',
    'Restaurant',
    'Real Estate',
    'Beauty & Wellness',
    'Fitness',
    'Professional Services',
    'E-commerce',
    'Startup',
    'Personal Brand',
  ];

  const filteredProjects = portfolioProjects.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category.includes(selectedCategory);
  });

  const handleBuildMine = (project: PortfolioProject) => {
    openWhatsApp(project.whatsappMessage);
  };

  return (
    <section id="work" className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            The Centerpiece Portfolio
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Imagine this was your business.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Explore websites designed for different industries and see how your business could look with the right digital presence.
          </p>
        </div>

        {/* Filter Categories Bar */}
        <div className="mt-10 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-3 scrollbar-none px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-neutral-950 text-white dark:bg-sky-400 dark:text-neutral-950 shadow-md font-bold'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 hover:border-sky-500/50 dark:hover:border-sky-400/50 shadow-sm hover:shadow-xl hover:shadow-neutral-950/5 dark:hover:shadow-black/40 transition-all duration-300 overflow-hidden"
            >
              {/* Card Top: Simulated Live Browser Preview Frame */}
              <div className="relative bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 p-4 pt-3 flex flex-col justify-between min-h-[220px]">
                {/* Mini browser top bar */}
                <div className="flex items-center justify-between pb-2 border-b border-neutral-200/70 dark:border-neutral-800/70 mb-3 text-[10px] font-mono text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="ml-1 truncate max-w-[140px] text-neutral-600 dark:text-neutral-400 font-mono">
                      https://{project.id}.com
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider bg-neutral-200/90 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700">
                    {project.projectType}
                  </span>
                </div>

                {/* Simulated Webpage Content Snapshot */}
                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800/80 backdrop-blur-xs flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1">
                      {project.mockupContent.badgeText}
                    </div>
                    <h4 className="text-sm sm:text-base font-display font-extrabold text-neutral-950 dark:text-white leading-snug line-clamp-2">
                      {project.mockupContent.heroTitle}
                    </h4>
                    <p className="text-[11px] text-neutral-600 dark:text-neutral-400 line-clamp-2 mt-1">
                      {project.mockupContent.heroSubtitle}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1">
                      <Check size={11} className="text-emerald-500" />
                      {project.primaryHighlight}
                    </span>
                    <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-semibold">
                      Live Concept
                    </span>
                  </div>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px] flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="px-3.5 py-1.5 rounded-full bg-white text-neutral-950 text-xs font-bold shadow-lg flex items-center gap-1 hover:scale-105 transition-transform"
                  >
                    <span>View Project</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>

              {/* Card Bottom: Business Meta & Actions */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400 font-semibold mb-1">
                    <span>{project.industry}</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-mono text-[11px] font-bold">
                      {project.metrics[0]?.value || 'Fast Load'}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-neutral-950 dark:text-white group-hover:text-sky-500 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-sky-600 dark:text-sky-400 font-medium mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2.5 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Card CTAs */}
                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="text-xs font-bold text-neutral-700 dark:text-neutral-300 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1 py-1 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleBuildMine(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500 hover:text-neutral-950 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <MessageCircle size={12} className="fill-current" />
                    <span>Build Mine</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Free Demo Pitch Banner under portfolio */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300/80 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-sky-600 dark:text-sky-400 flex items-center justify-center md:justify-start gap-1.5 mb-1">
              <ShieldCheck size={14} />
              Zero Risk • Complete Ownership
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-neutral-950 dark:text-white">
              Don't see your exact industry here?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              We design custom websites for all business types. We'll build a personalized demo for your specific business before you pay anything.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openWhatsApp("Hi Attimic Web, I didn't see my exact industry in your portfolio. My business is [YOUR BUSINESS] and I'd like a free website demo.")}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <MessageCircle size={15} className="fill-current" />
            <span>Request Demo For My Business</span>
          </button>
        </div>

      </div>
    </section>
  );
};
