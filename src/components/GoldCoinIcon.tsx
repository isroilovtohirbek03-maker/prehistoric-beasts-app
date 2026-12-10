import React from 'react';

interface GoldCoinIconProps {
  className?: string;
  size?: number;
}

export const GoldCoinIcon: React.FC<GoldCoinIconProps> = ({ className = '', size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="alpGoldOuter" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1B8" />
          <stop offset="35%" stopColor="#E4BA47" />
          <stop offset="75%" stopColor="#A67C1E" />
          <stop offset="100%" stopColor="#F8D878" />
        </linearGradient>
        <radialGradient id="alpGoldInner" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#3B2E12" />
          <stop offset="70%" stopColor="#1B150A" />
          <stop offset="100%" stopColor="#0E0B06" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16.5" fill="url(#alpGoldOuter)" />
      <circle cx="18" cy="18" r="13.2" fill="url(#alpGoldInner)" stroke="#FCE38A" strokeWidth="0.9" strokeOpacity="0.65" />
      <path
        d="M18 8.5L24.5 23.5H21.4L19.9 19.8H16.1L14.6 23.5H11.5L18 8.5ZM18 13.3L16.8 17.3H19.2L18 13.3Z"
        fill="url(#alpGoldOuter)"
      />
      <circle cx="18" cy="18" r="10.8" stroke="#D4AF37" strokeWidth="0.6" strokeDasharray="2 2.5" strokeOpacity="0.55" />
    </svg>
  );
};
