import React from 'react';
import { ArrowRight, Clock, Zap, CheckCircle2 } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export const SpeedSection: React.FC = () => {
  const timelineStages = [
    { title: 'Demo', time: 'Day 01', desc: 'Personalized concept created' },
    { title: 'Approval', time: 'Day 01–02', desc: 'You review & approve concept' },
    { title: 'Build', time: 'Day 02–03', desc: 'Full development & WhatsApp hookup' },
    { title: 'Launch', time: 'Day 03', desc: 'Domain connected & live to world' },
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-950 text-white dark:bg-neutral-950 border border-neutral-800 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 border border-sky-800/80 mb-4">
              <Zap size={13} className="fill-current text-sky-400" />
              High Velocity Execution
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              From idea to live website. Fast.
            </h2>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-display font-extrabold text-sky-400">
                As little as 3 days
              </span>
              <span className="text-xs sm:text-sm text-neutral-400 font-mono">
                for standard business scopes
              </span>
            </div>

            <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-xl">
              Traditional agencies take 8 to 12 weeks of bureaucratic meetings. We cut the fluff and deliver a world-class website in days so your business can start taking enquiries immediately.
            </p>
          </div>

          {/* Timeline Process Line */}
          <div className="mt-10 pt-8 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-4 gap-4">
            {timelineStages.map((st) => (
              <div key={st.title} className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800">
                <div className="flex items-center justify-between text-xs font-mono text-sky-400 font-bold mb-1">
                  <span>{st.time}</span>
                  <CheckCircle2 size={13} className="text-emerald-400" />
                </div>
                <h4 className="text-base font-display font-bold text-white">
                  {st.title}
                </h4>
                <p className="text-xs text-neutral-400 mt-1">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Scope Clarification & CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-amber-400" />
              Delivery timeline begins once required business assets & content are provided and scope is confirmed.
            </span>

            <button
              type="button"
              onClick={() => openWhatsApp("Hi Attimic Web, I have an urgent website requirement. How fast can you deliver for my business?")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-950 font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors shrink-0"
            >
              <span>Check Timeline On WhatsApp</span>
              <ArrowRight size={13} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
