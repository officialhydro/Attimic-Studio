import React from 'react';
import { MessageCircle, CheckCheck, Send, Sparkles, ArrowRight } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface WhatsAppFeatureProps {
  onOpenLeadModal: (note?: string) => void;
}

export const WhatsAppFeature: React.FC<WhatsAppFeatureProps> = ({ onOpenLeadModal }) => {
  return (
    <section className="py-24 lg:py-32 bg-neutral-100/60 dark:bg-neutral-900/40 border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & Value Prop */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800">
              <Sparkles size={12} />
              Included Free With Every Website
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight leading-[1.15]">
              Let customers reach you instantly.
            </h2>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Every website we build is connected directly to your business WhatsApp. When a visitor needs a doctor appointment, table reservation, price quote, or product question, they don't have to fill out a clunky 10-field contact form and wait days for an email reply.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-sm font-semibold text-neutral-900 dark:text-white">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCheck size={14} />
                </div>
                <span>One-tap message launch on mobile & desktop</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-neutral-900 dark:text-white">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCheck size={14} />
                </div>
                <span>Contextual pre-filled message based on what page they viewed</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-neutral-900 dark:text-white">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCheck size={14} />
                </div>
                <span>Zero third-party chat software subscription costs</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLeadModal('WhatsApp Feature Section CTA')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <MessageCircle size={15} className="fill-current" />
                <span>Get My Free Demo</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => openWhatsApp("Hi Attimic Web, test message from your WhatsApp Integration feature.")}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Test Live WhatsApp Chat</span>
              </button>
            </div>
          </div>

          {/* Right Simulated WhatsApp Interface Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl overflow-hidden border border-neutral-300 dark:border-neutral-800 shadow-2xl bg-neutral-900 text-white">
              
              {/* WhatsApp App Header */}
              <div className="bg-[#075E54] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white text-neutral-950 flex items-center justify-center font-display font-bold text-xs">
                    AW
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">Attimic Web Studio</h4>
                    <span className="text-[10px] text-emerald-200">Online • Typically replies instantly</span>
                  </div>
                </div>
                <MessageCircle size={18} className="text-white/80" />
              </div>

              {/* Chat Canvas */}
              <div className="p-4 bg-[#0b141a] space-y-3 min-h-[260px] text-xs">
                {/* Outgoing prospect message */}
                <div className="flex justify-end">
                  <div className="bg-[#005c4b] text-neutral-100 p-3 rounded-2xl rounded-tr-xs max-w-[85%] shadow-xs">
                    <p>
                      Hi Attimic Web, I saw the dental clinic website concept on your site. Can you create a free personalized demo for my clinic in Indiranagar?
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-emerald-300">
                      <span>10:24 AM</span>
                      <CheckCheck size={11} className="text-sky-300" />
                    </div>
                  </div>
                </div>

                {/* Incoming agency reply */}
                <div className="flex justify-start">
                  <div className="bg-[#202c33] text-neutral-100 p-3 rounded-2xl rounded-tl-xs max-w-[85%] shadow-xs">
                    <p>
                      Hello Doctor! Absolutely. We'll build an interactive demo tailored to your treatments and WhatsApp appointment flow.
                    </p>
                    <p className="mt-2 text-sky-300 font-semibold">
                      Zero payment required for the demo.
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-neutral-400">
                      <span>10:25 AM</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="bg-[#202c33] p-2.5 flex items-center gap-2 border-t border-neutral-800">
                <div className="flex-1 bg-[#2a3942] rounded-full px-3.5 py-2 text-xs text-neutral-400">
                  Ask for your free demo...
                </div>
                <button
                  type="button"
                  onClick={() => openWhatsApp("Hi Attimic Web, I want to discuss a new website for my business.")}
                  aria-label="Send test WhatsApp message"
                  className="w-8 h-8 rounded-full bg-[#00a884] text-neutral-950 flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Send size={14} className="fill-current ml-0.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
