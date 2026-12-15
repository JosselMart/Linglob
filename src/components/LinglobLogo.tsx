import React from 'react';

interface LinglobLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function LinglobLogo({ size = 'md' }: LinglobLogoProps) {
  const iconBoxClass =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-12 h-12'
      : 'w-10 h-10';

  const textClass =
    size === 'sm'
      ? 'text-xl'
      : size === 'lg'
      ? 'text-3xl'
      : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBoxClass} rounded-xl bg-slate-900 flex items-center justify-center shadow-xs shrink-0`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="12"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="5.5"
            ry="12"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <path
            d="M7 18H29"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`${textClass} font-bold tracking-tight text-slate-900`}
        >
          Lin<span className="text-blue-700">Glob</span>
        </span>
      </div>
    </div>
  );
}