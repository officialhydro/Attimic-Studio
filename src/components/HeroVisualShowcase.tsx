import React, { useState } from 'react';
import { ExternalLink, CheckCircle2, Star, Zap, Shield, Sparkles } from 'lucide-react';

interface HeroVisualShowcaseProps {
  onSelectProject: (id: string) => void;
}

export const HeroVisualShowcase: React.FC<HeroVisualShowcaseProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState<'dental' | 'bistro' | 'estate' | 'retail'>('dental');

  const previews = {
    dental: {
      id: 'lumina-dental',
      badge: 'Healthcare & Dental',
      name: 'LUMINA DENTAL CLINIC',
      tagline: 'Gentle aesthetic dentistry with 3D smile design',
      accent: 'from-sky-500/20 to-cyan-500/10',
      borderColor: 'border-sky-500/40',
      pill: 'WhatsApp Consultation Live',
      cta: 'Book 15-Min Triage',
      metric: '3s Mobile Booking',
      items: [
        { label: 'Invisalign Alignment', val: 'Digital 3D scan' },
        { label: 'Microscope Root Canal', val: 'Pain-free single visit' },
        { label: 'Patient Hygiene Protocol', val: 'ISO 9001 certified' },
      ],
    },
    bistro: {
      id: 'kuro-dining',
      badge: 'Fine Dining & Lounge',
      name: 'KURO MODERN BISTRO',
      tagline: 'Progressive woodfire robata & Tokyo cocktail lounge',
      accent: 'from-amber-500/20 to-orange-500/10',
      borderColor: 'border-amber-500/40',
      pill: 'Evening Reservations Open',
      cta: 'Reserve via WhatsApp',
      metric: '0% Third-party Fees',
      items: [
        { label: 'Miyazaki A5 Wagyu', val: 'Charcoal robata' },
        { label: 'Hokkaido Scallop Crudo', val: 'Brown butter dashi' },
        { label: 'Private Tasting Room', val: 'Up to 14 guests' },
      ],
    },
    estate: {
      id: 'aura-estates',
      badge: 'Luxury Real Estate',
      name: 'AURA PRIME ESTATES',
      tagline: 'Ultra-prime duplex penthouses overlooking golf greens',
      accent: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/40',
      pill: 'Private Viewings Only',
      cta: 'Request Private Tour',
      metric: 'Direct Buyer Leads',
      items: [
        { label: 'The Sky Penthouse', val: '7,400 sq.ft • Pool' },
        { label: 'Garden Duplex', val: '5,200 sq.ft • Terrace' },
        { label: 'Direct Broker Access', val: 'Instant WhatsApp' },
      ],
    },
    retail: {
      id: 'nox-timepieces',
      badge: 'E-commerce & Luxury',
      name: 'NOX TIMEPIECES',
      tagline: 'Minimalist mechanical titanium horology studio',
      accent: 'from-indigo-500/20 to-purple-500/10',
      borderColor: 'border-indigo-500/40',
      pill: 'Direct Checkout Ready',
      cta: 'Order via WhatsApp',
      metric: 'Sub-second Load',
      items: [
        { label: 'Automatic Caliber 80', val: '48hr reserve' },
        { label: 'Surgical Titanium', val: 'Sapphire crystal' },
        { label: 'Zero Friction Cart', val: 'Instant WhatsApp chat' },
      ],
    },
  };

  const current = previews[activeTab];

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-8 lg:mt-12">
      {/* Decorative ambient glow */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-sky-500/10 dark:bg-sky-500/15 blur-3xl pointer-events-none rounded-full" />

      {/* Industry Tabs */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none px-2">
        <span className="text-[11px] font-mono uppercase text-neutral-600 dark:text-neutral-400 font-semibold mr-1 hidden sm:inline-block">
          Live Demos:
        </span>
        {(['dental', 'bistro', 'estate', 'retail'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
              activeTab === tab
                ? 'bg-neutral-900 text-white dark:bg-sky-400 dark:text-neutral-950 shadow-md scale-105'
                : 'bg-neutral-200/70 text-neutral-600 dark:bg-neutral-900/80 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-800'
            }`}
          >
            {tab === 'dental' && 'Dental Clinic'}
            {tab === 'bistro' && 'Bistro & Lounge'}
            {tab === 'estate' && 'Real Estate'}
            {tab === 'retail' && 'D2C Brand'}
          </button>
        ))}
      </div>

      {/* Main Browser Mockup Window */}
      <div className="relative rounded-2xl border border-neutral-300/80 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/90 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300">
        {/* Browser Top Chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-950/70">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-[10px] font-mono text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
              <Shield size={10} className="text-emerald-500" />
              https://demo.{activeTab}.attimic.com
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-semibold border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {current.metric}
            </span>
            <button
              onClick={() => onSelectProject(current.id)}
              className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 hover:text-sky-500 flex items-center gap-1 transition-colors"
            >
              Inspect
              <ExternalLink size={11} />
            </button>
          </div>
        </div>

        {/* Browser Content Area */}
        <div className={`p-5 sm:p-7 bg-gradient-to-br ${current.accent} transition-all duration-500`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200/80 dark:border-neutral-800">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold tracking-widest text-sky-600 dark:text-sky-400 mb-1">
                <Sparkles size={11} />
                {current.badge}
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-neutral-900 dark:text-white tracking-tight">
                {current.name}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 max-w-lg">
                {current.tagline}
              </p>
            </div>

            <button
              onClick={() => onSelectProject(current.id)}
              className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold tracking-wide hover:opacity-90 transition-opacity shadow-sm flex items-center gap-1.5"
            >
              <span>{current.cta}</span>
              <Zap size={13} className="text-amber-400 fill-current" />
            </button>
          </div>

          {/* Interactive Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-5">
            {current.items.map((item, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-white/80 dark:bg-neutral-950/60 border border-neutral-200/90 dark:border-neutral-800/90 backdrop-blur-sm hover:border-sky-500/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400 font-semibold">
                    0{i + 1}
                  </span>
                  <CheckCircle2 size={13} className="text-sky-500" />
                </div>
                <h4 className="text-xs font-bold text-neutral-900 dark:text-white group-hover:text-sky-500 transition-colors">
                  {item.label}
                </h4>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5 font-medium">
                  {item.val}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Trust Strip */}
          <div className="mt-5 pt-4 flex flex-wrap items-center justify-between text-[11px] text-neutral-600 dark:text-neutral-400 border-t border-neutral-200/60 dark:border-neutral-800/60 gap-2">
            <span className="flex items-center gap-1">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              Engineered for credibility, speed, and real revenue
            </span>
            <span className="font-mono text-[10px] text-sky-600 dark:text-sky-400">
              Free Personalized Demo Available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
