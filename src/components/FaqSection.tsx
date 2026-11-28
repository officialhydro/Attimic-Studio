import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';
import { useFaqs } from '../hooks/useStudioData';

export function FaqSection() {
  const { data: faqs } = useFaqs();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  if (faqs.length === 0) return null;

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-3xl space-y-7">
        <Reveal className="text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            FAQ
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'bg-[var(--bg-surface)] border-[#C9F36B] shadow-[0_0_28px_-8px_rgba(201,243,107,0.35)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[#C9F36B]/60 hover:shadow-[0_0_20px_-8px_rgba(201,243,107,0.22)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-3 font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        isOpen ? 'bg-[#C9F36B]' : 'bg-[#C9F36B]/50'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#C9F36B] text-[#111318]'
                        : 'bg-[#C9F36B]/15 text-[var(--text-primary)]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[#C9F36B]/30 pt-3">
                    <p className="border-l-2 border-[#C9F36B] pl-3.5">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
