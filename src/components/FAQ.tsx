import React, { useState } from 'react';
import { ChevronDown, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { faqData } from '../data/faqData';
import { openWhatsApp } from '../utils/whatsapp';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 mb-3">
            <Sparkles size={12} />
            Common Questions
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Everything you need to know about our free demo, one-time payment, website ownership, and WhatsApp integration.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-14 space-y-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-neutral-950 dark:text-white">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-500' : 'text-neutral-500'
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 border-t border-neutral-100 dark:border-neutral-800/80 animate-in fade-in duration-200">
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mt-4">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Note */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="font-bold text-neutral-950 dark:text-white text-sm block">
              Have a specific question not covered here?
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              Our lead designers reply directly on WhatsApp with zero sales pressure.
            </span>
          </div>

          <button
            type="button"
            onClick={() => openWhatsApp("Hi Attimic Web, I have a quick question about getting a website designed.")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm shrink-0"
          >
            <MessageCircle size={14} className="fill-current" />
            <span>Ask On WhatsApp</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
};
