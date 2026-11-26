import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalCTAProps {
  headline: string;
  supportingLine?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function FinalCTA({
  headline,
  supportingLine,
  ctaLabel = 'Start a Project',
  ctaTo = '/contact',
}: FinalCTAProps) {
  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-[#111318] dark:bg-[#292D35] text-[#F5F3ED] px-5 sm:px-10 py-9 sm:py-12 text-center border border-white/10">
          {/* Subtle Electric Lime radial glow */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[240px] rounded-full bg-[#C9F36B]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl mx-auto space-y-4 sm:space-y-6">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3ED]">
              {headline}
            </h2>
            {supportingLine && (
              <p className="text-sm sm:text-lg text-[#F5F3ED]/75 leading-relaxed">
                {supportingLine}
              </p>
            )}
            <div className="pt-2">
              <Link
                to={ctaTo}
                className="btn-smooth group inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#C9F36B] text-[#111318] hover:bg-[#d5f788]"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
