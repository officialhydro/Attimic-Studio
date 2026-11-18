import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [showPill, setShowPill] = useState(true);

  const handleClick = () => {
    openWhatsApp("Hi Attimic Web, I'd like to get a free website demo for my business.");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip callout pill */}
      {showPill && (
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold shadow-xl border border-neutral-700 dark:border-neutral-200 animate-in fade-in slide-in-from-right-4 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Free Demo Ready • Chat with design lead</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowPill(false);
            }}
            className="text-neutral-400 hover:text-neutral-200 dark:hover:text-neutral-700 ml-1"
            aria-label="Dismiss message"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Primary Floating WhatsApp Button */}
      <button
        type="button"
        onClick={handleClick}
        aria-label="Chat with Attimic Web on WhatsApp"
        className="relative w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-emerald-500/25 hover:scale-108 active:scale-95 transition-all group"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 border-2 border-white dark:border-neutral-900 rounded-full" />
        <MessageCircle size={26} className="fill-current" />
      </button>
    </div>
  );
};
