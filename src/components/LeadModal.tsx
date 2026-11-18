import React, { useState } from 'react';
import { X, MessageCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultNote?: string;
}

export const LeadModal: React.FC<LeadModalProps> = ({
  isOpen,
  onClose,
  defaultNote,
}) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [socialOrWebsite, setSocialOrWebsite] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [category, setCategory] = useState('Local Business');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Attimic Web, I would like to request my Free Website Demo!
• Name: ${name || 'Prospective Client'}
• Business Name: ${businessName || 'My Business'}
• Industry: ${category}
${socialOrWebsite ? `• Current Website/Instagram: ${socialOrWebsite}\n` : ''}${whatsappNumber ? `• Phone/WhatsApp: ${whatsappNumber}\n` : ''}${defaultNote ? `• Note: ${defaultNote}\n` : ''}
Please let me know the next steps for my free personalized demo concept.`;

    setSubmitted(true);
    setTimeout(() => {
      openWhatsApp(message);
    }, 400);
  };

  const handleDirectWhatsApp = () => {
    openWhatsApp("Hi Attimic Web, I'd like to get a free website demo for my business.");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
              Free Website Demo Request
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                <Check size={28} strokeWidth={3} />
              </div>

              <h3 className="text-2xl font-display font-extrabold text-neutral-950 dark:text-white">
                Opening WhatsApp...
              </h3>

              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xs mx-auto">
                Your details are pre-formatted. Simply hit "Send" in WhatsApp to start your free demo.
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-neutral-800 text-xs font-bold uppercase tracking-wider"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-display font-extrabold text-neutral-950 dark:text-white tracking-tight">
                  Get your free website concept.
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Zero payment. We create a personalized demo first. You pay only if you approve and decide to build.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="lead-business" className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                    Business Name *
                  </label>
                  <input
                    id="lead-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Sharma Dental Clinic"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lead-category" className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                      Business Type
                    </label>
                    <select
                      id="lead-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      <option value="Dental Clinic">Dental Clinic</option>
                      <option value="Healthcare / Clinic">Healthcare / Clinic</option>
                      <option value="Restaurant / Cafe">Restaurant / Cafe</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Salon / Wellness">Salon / Wellness</option>
                      <option value="Fitness / Gym">Fitness / Gym</option>
                      <option value="Local Contractor">Local Contractor / Showroom</option>
                      <option value="E-commerce / Retail">E-commerce / Retail</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Startup / Tech">Startup / Tech</option>
                      <option value="Personal Brand">Personal Brand</option>
                      <option value="Other Business">Other Business</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-social" className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                    Existing Website or Instagram <span className="font-normal text-neutral-400">(optional)</span>
                  </label>
                  <input
                    id="lead-social"
                    type="text"
                    value={socialOrWebsite}
                    onChange={(e) => setSocialOrWebsite(e.target.value)}
                    placeholder="e.g. instagram.com/mybusiness"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                {defaultNote && (
                  <div className="p-2.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-[11px] text-sky-800 dark:text-sky-300">
                    <span className="font-bold">Context:</span> {defaultNote}
                  </div>
                )}

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-sky-400 hover:bg-sky-300 text-neutral-950 font-bold uppercase tracking-wider text-xs shadow-lg shadow-sky-400/20 active:scale-98 transition-all"
                  >
                    <MessageCircle size={16} className="fill-current" />
                    <span>Request My Free Demo</span>
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-emerald-500 font-medium transition-colors"
                  >
                    Or skip form and chat directly on WhatsApp →
                  </button>
                </div>
              </form>

              <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                <ShieldCheck size={13} className="text-emerald-500" />
                <span>Zero spam. No upfront payment. 100% website ownership.</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
