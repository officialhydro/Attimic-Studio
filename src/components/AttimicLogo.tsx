interface AttimicLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AttimicLogo({
  className = '',
  showWordmark = true,
  size = 'md',
}: AttimicLogoProps) {
  const iconSizeClass =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textClass =
    size === 'sm'
      ? 'text-sm tracking-[0.18em]'
      : size === 'lg'
        ? 'text-xl tracking-[0.22em]'
        : 'text-base tracking-[0.2em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/logo-light.png"
        alt="ATTIMIC logo"
        className={`${iconSizeClass} shrink-0 rounded-lg object-contain block dark:hidden`}
      />
      <img
        src="/images/logo-dark.png"
        alt="ATTIMIC logo"
        className={`${iconSizeClass} shrink-0 rounded-lg object-contain hidden dark:block`}
      />
      {showWordmark && (
        <span
          className={`font-display font-bold uppercase text-[var(--text-primary)] ${textClass}`}
        >
          ATTIMIC
        </span>
      )}
    </span>
  );
}
