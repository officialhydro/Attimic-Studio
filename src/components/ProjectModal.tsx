import React, { useState } from 'react';
import { X, Smartphone, Monitor, CheckCircle, ArrowRight, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import type { PortfolioProject } from '../types';
import { openWhatsApp } from '../utils/whatsapp';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenLeadModal: (note?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenLeadModal,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  if (!project) return null;

  const handleBuildMine = () => {
    openWhatsApp(project.whatsappMessage);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col">
        
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
              {project.projectType}
            </span>
            <span className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              {project.industry}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Viewport switcher */}
            <div className="hidden sm:flex items-center bg-neutral-200 dark:bg-neutral-800 rounded-lg p-1">
              <button
                onClick={() => setViewport('desktop')}
                className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
                  viewport === 'desktop'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Monitor size={14} />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setViewport('mobile')}
                className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
                  viewport === 'mobile'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Smartphone size={14} />
                <span>Mobile</span>
              </button>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Main Title & Subtitle */}
          <div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-sky-600 dark:text-sky-400 font-medium mt-1">
              {project.subtitle}
            </p>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 mt-2 max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Interactive Mockup Simulation Preview */}
          <div className="flex justify-center bg-neutral-100 dark:bg-neutral-950/80 p-4 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
            <div
              className={`transition-all duration-300 w-full ${
                viewport === 'mobile' ? 'max-w-sm' : 'max-w-4xl'
              }`}
            >
              <div className="rounded-2xl overflow-hidden border border-neutral-300 dark:border-neutral-700 shadow-xl bg-white dark:bg-neutral-900">
                {/* Browser bar */}
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-mono text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="ml-2 truncate max-w-[200px]">
                      https://{project.id}.com
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-500 font-semibold">
                    100% Responsive
                  </span>
                </div>

                {/* Mockup Screen Content */}
                <div className="p-5 sm:p-8 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950">
                  <div className="inline-block px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 mb-3 border border-sky-300/60 dark:border-sky-800">
                    {project.mockupContent.badgeText}
                  </div>

                  <h3 className="text-xl sm:text-3xl font-display font-extrabold text-neutral-950 dark:text-white leading-tight">
                    {project.mockupContent.heroTitle}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 max-w-xl">
                    {project.mockupContent.heroSubtitle}
                  </p>

                  <div className="mt-4">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 dark:bg-sky-400 text-white dark:text-neutral-950 text-xs font-bold shadow-sm">
                      <MessageCircle size={13} className="fill-current" />
                      {project.mockupContent.ctaText}
                    </span>
                  </div>

                  {/* Sample Service / Product Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                    {project.mockupContent.previewCards.map((card, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-neutral-900 dark:text-white truncate">
                            {card.title}
                          </span>
                          {card.metric && (
                            <span className="text-[10px] font-mono font-semibold text-sky-600 dark:text-sky-400">
                              {card.metric}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-snug">
                          {card.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Case Study Grid: The Challenge, Approach, Experience, Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* The Challenge */}
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-rose-500 block mb-1.5">
                The Challenge
              </span>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white mb-2">
                What problem the business had
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* The Approach */}
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-sky-500 block mb-1.5">
                The Approach
              </span>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white mb-2">
                How the website was designed to solve it
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.approach}
              </p>
            </div>

            {/* The Experience */}
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-amber-500 block mb-1.5">
                The Experience
              </span>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white mb-2">
                What the visitor can now do
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.experience}
              </p>
            </div>

            {/* The Outcome */}
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-emerald-500 block mb-1.5">
                The Outcome
              </span>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white mb-2">
                Conversion & Design Objectives
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.outcome}
              </p>
            </div>

          </div>

          {/* Key Features Bullet List */}
          <div className="p-6 rounded-2xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/50">
            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300 mb-3 flex items-center gap-2">
              <Sparkles size={14} />
              Key Conversion Features Included
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle size={14} className="text-sky-500 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion Footer Banner inside Modal */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white dark:bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-semibold mb-1">
                <ShieldCheck size={14} />
                No payment before approving demo
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold">
                Want a website like this for your business?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                We'll prepare a free personalized concept. You decide if you want to build it.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleBuildMine}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle size={15} className="fill-current" />
                <span>Build This On WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenLeadModal(`Interested in ${project.title}`);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Get Free Demo</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
