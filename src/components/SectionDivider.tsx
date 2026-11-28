interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className = '' }: SectionDividerProps) {
  return (
    <div className={`w-full py-1 ${className}`} aria-hidden="true">
      <div className="relative w-full h-1.5 sm:h-2 rounded-full overflow-hidden backdrop-blur-xl backdrop-saturate-150 bg-[#111318]/[0.06] dark:bg-white/[0.07] border border-[#111318]/10 dark:border-white/12 shadow-[0_2px_14px_-2px_rgba(17,19,24,0.08),inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center">
        <div className="w-full h-px bg-[#111318]/12 dark:bg-white/15" />
      </div>
    </div>
  );
}
