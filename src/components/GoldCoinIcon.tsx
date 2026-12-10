import React, { useId } from 'react';

interface GoldCoinIconProps {
  className?: string;
  size?: number;
}

/**
 * Iconic sculpted 3D "A" (ALP) Emblem matching the ALP Sovereign's central arc-reactor core:
 * 24k liquid-gold beveled bezel, brushed obsidian-titanium recess, sapphire-cyan plasma ring,
 * and precision geometric "A" apex core.
 */
export const GoldCoinIcon: React.FC<GoldCoinIconProps> = ({ className = '', size = 24 }) => {
  const uid = useId().replace(/:/g, '');
  const goldRimId = `alpRim_${uid}`;
  const goldCoreId = `alpCore_${uid}`;
  const titaniumBgId = `alpTi_${uid}`;
  const cyanGlowId = `alpCyan_${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldRimId} x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF4C2" />
          <stop offset="28%" stopColor="#F5B041" />
          <stop offset="65%" stopColor="#9C711B" />
          <stop offset="100%" stopColor="#FCE38A" />
        </linearGradient>
        <linearGradient id={goldCoreId} x1="20" y1="9" x2="20" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="45%" stopColor="#F5B041" />
          <stop offset="100%" stopColor="#B88628" />
        </linearGradient>
        <radialGradient id={titaniumBgId} cx="50%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#1B2230" />
          <stop offset="65%" stopColor="#0D1017" />
          <stop offset="100%" stopColor="#05070B" />
        </radialGradient>
        <radialGradient id={cyanGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#00D2D3" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#00D2D3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer 24k liquid-gold beveled disc */}
      <circle cx="20" cy="20" r="18.5" fill={`url(#${goldRimId})`} />
      <circle cx="20" cy="20" r="16.5" fill="#171208" fillOpacity="0.55" />

      {/* Brushed black titanium inner housing */}
      <circle
        cx="20"
        cy="20"
        r="15.2"
        fill={`url(#${titaniumBgId})`}
        stroke={`url(#${goldRimId})`}
        strokeWidth="1.2"
      />

      {/* Sapphire-cyan arc-reactor plasma ring */}
      <circle cx="20" cy="20" r="13.2" fill={`url(#${cyanGlowId})`} />
      <circle
        cx="20"
        cy="20"
        r="12.6"
        stroke="#00E5FF"
        strokeWidth="1.15"
        strokeOpacity="0.88"
        strokeDasharray="14 3.2"
      />

      {/* Sculpted geometric "A" (ALP) Emblem matching the Hero Reactor Core */}
      <path
        d="M20 9.4L28.6 28.4H24.4L22.6 24.2H17.4L15.6 28.4H11.4L20 9.4ZM20 15.2L18.3 20.6H21.7L20 15.2Z"
        fill={`url(#${goldCoreId})`}
      />
      {/* Cyan reactor diamond notch at apex */}
      <polygon points="20,18.4 21.4,20.2 20,21.8 18.6,20.2" fill="#00F0FF" />
    </svg>
  );
};
