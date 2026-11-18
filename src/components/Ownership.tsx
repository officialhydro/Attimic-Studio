import React from 'react';
import { ArrowRight, ShieldCheck, Key, Code, HardDrive, Sparkles } from 'lucide-react';

export const Ownership: React.FC = () => {
  const steps = [
    { title: 'ATTIMIC WEB', desc: 'Creative Studio' },
    { title: 'Build', desc: 'Custom Code & UX' },
    { title: 'Launch', desc: 'Speed & Mobile QA' },
    { title: 'Handover', desc: 'Domain & Asset Transfer' },
    { title: 'YOU OWN IT', desc: '100% Client Ownership' },
  ];

  const handoverPillars = [
    {
      icon: <Code size={18} className="text-sky-500" />,
      title: 'Full Source Code & Files',
      desc: 'You receive all clean, standards-compliant HTML, CSS, JavaScript, and assets. No proprietary walled gardens.',
    },
    {
      icon: <HardDrive size={18} className="text-emerald-500" />,
      title: 'Independent Hosting Freedom',
      desc: 'Host on any server or free modern CDN (Vercel, Netlify, Cloudflare, or your cPanel). You are never locked in.',
    },
    {
      icon: <Key size={18} className="text-amber-500" />,
      title: 'Zero Hostage Fees',
      desc: 'We never charge monthly "agency maintenance" ransom just to keep your site online. You have full root control.',
    },
  ];

  return (
    <section className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            True Freedom
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Your website. Your business. Your ownership.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We don't want your business trapped inside our agency. Once the website is delivered, you own your website according to the agreed project terms.
          </p>
        </div>

        {/* Visual Ownership Diagram */}
        <div className="mt-14 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-neutral-950 text-white dark:bg-neutral-950 border border-neutral-800 shadow-xl">
          <div className="text-center mb-6">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-sky-400">
              Clear Handover Sequence
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {steps.map((st, i) => (
              <React.Fragment key={st.title}>
                <div
                  className={`flex-1 w-full text-center p-3.5 rounded-2xl border transition-all ${
                    st.title === 'YOU OWN IT'
                      ? 'bg-sky-400 text-neutral-950 border-sky-300 font-extrabold shadow-lg shadow-sky-400/20'
                      : 'bg-neutral-900 border-neutral-800 text-white'
                  }`}
                >
                  <span className="text-xs font-display font-bold block">
                    {st.title}
                  </span>
                  <span
                    className={`text-[10px] font-mono block mt-0.5 ${
                      st.title === 'YOU OWN IT' ? 'text-neutral-900 font-semibold' : 'text-neutral-400'
                    }`}
                  >
                    {st.desc}
                  </span>
                </div>

                {i < steps.length - 1 && (
                  <div className="hidden sm:block text-neutral-600">
                    <ArrowRight size={16} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Ownership Guarantee Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {handoverPillars.map((p) => (
            <div
              key={p.title}
              className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between"
            >
              <div>
                <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 w-fit mb-4">
                  {p.icon}
                </div>
                <h3 className="text-base font-display font-bold text-neutral-950 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck size={13} />
                Guaranteed by contract terms
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
