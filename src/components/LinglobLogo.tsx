import React from 'react';

interface LinglobLogoProps {
  size?: 'sm' | 'lg';
}

export function LinglobLogo({ size = 'lg' }: LinglobLogoProps) {
  const iconSize = size === 'lg' ? 30 : 24;
  const textClass =
    size === 'lg'
      ? 'text-[26px] font-bold tracking-tight text-[#6495ED]'
      : 'text-xl font-bold tracking-tight text-[#6495ED]';

  return (
    <div className="inline-flex items-center gap-2 select-none">
      {/* Ícono geométrico azul con "LO" igual al de tus capturas */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#6495ED" />
        {/* Letra L */}
        <path
          d="M9 9V22H16"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Letra O */}
        <circle
          cx="20.5"
          cy="17.5"
          r="3.8"
          stroke="white"
          strokeWidth="2.5"
        />
      </svg>

      <span className={textClass}>LinGlob</span>
    </div>
  );
}