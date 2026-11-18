import React from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface FinalCTAProps {
  onOpenLeadModal: (note?: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenLeadModal }) => {
  return (
    <section className="py-28 lg:py-36 relative overflow-hidden bg-neutral-950 text-white dark:bg-neutral-950 border-b border-neutral-800">
      {/* Subtle futuristic background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Monogram / division badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono font-semibold text-sky-400 mb-8">
          <Sparkles size={13} />
          <span>Attimic Web • Risk-Free Entry</span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto">
          What would your business look like with the{' '}
          <span className="text-sky-400">right website?</span>
        </h2>

        {/* Supporting text */}
        <p className="mt-6 text-lg sm:text-2xl text-neutral-300 font-light max-w-2xl mx-auto">
          Give us your business. We'll show you the possibility.
        </p>

        {/* Primary CTA & Secondary Action */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => onOpenLeadModal('Final Conversion Section CTA')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-bold uppercase tracking-wider text-neutral-950 bg-sky-400 hover:bg-sky-300 active:bg-sky-500 rounded-full shadow-xl shadow-sky-400/25 transition-all transform hover:-translate-y-0.5"
          >
            <MessageCircle size={17} className="fill-current" />
            <span>Get My Free Website Demo</span>
            <ArrowUpRight size={17} />
          </button>

          <button
            type="button"
            onClick={() => openWhatsApp("Hi Attimic Web, I'd like to get a free website demo for my business.")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold tracking-wide text-neutral-300 hover:text-white bg-neutral-900 border border-neutral-800 rounded-full hover:bg-neutral-800 transition-colors"
          >
            <span>Message on WhatsApp</span>
          </button>
        </div>

        {/* Reassurance text */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-neutral-400 font-mono">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>No payment for the demo. No commitment. Pay only after approving the concept.</span>
        </div>

      </div>
    </section>
  );
};
