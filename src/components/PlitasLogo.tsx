interface PlitasLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export function PlitasLogo({ inverted = false, size = 'md' }: PlitasLogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textClass =
    size === 'sm'
      ? 'text-[17px] font-bold tracking-[-0.025em]'
      : 'text-[19px] font-bold tracking-[-0.025em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${iconSize} relative inline-flex items-center justify-center rounded-[10px] ${
          inverted
            ? 'bg-white/15 ring-1 ring-white/25'
            : 'bg-gradient-to-br from-[#1764E8] via-[#1354C9] to-[#3B82F6] shadow-[0_6px_16px_-6px_rgba(23,100,232,0.7)]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
          <path
            d="M6.5 6.5h6.2a4.3 4.3 0 0 1 0 8.6H9.8V19"
            stroke="#FFFFFF"
            strokeWidth="2.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.4h5.4"
            stroke="#BFDBFE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6.5 6.5v12.5"
            stroke="#FFFFFF"
            strokeWidth="2.35"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-display ${textClass} ${inverted ? 'text-white' : 'text-[#0A1931]'}`}>
        Plitas
      </span>
    </span>
  );
}
