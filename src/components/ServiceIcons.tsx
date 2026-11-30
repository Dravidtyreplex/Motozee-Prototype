import React from 'react';

interface IconProps {
  className?: string;
}

export const SaferDrivesIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14 3.5L5.5 7v6.2c0 5.4 3.6 9.8 8.5 11.3 4.9-1.5 8.5-5.9 8.5-11.3V7L14 3.5Z" />
    <path d="M10.5 14.2l2.3 2.3 4.8-5" />
  </svg>
);

export const SmootherRidesIcon: React.FC<IconProps> = ({ className = 'w-8 h-7' }) => (
  <svg viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 16c3.5-5.5 7.5-5.5 11 0s7.5 5.5 11 0c2.2-3.5 4.8-4.5 8-3.5" />
    <path d="M3 12c3.5 5.5 7.5 5.5 11 0s7.5-5.5 11 0c2.2 3.5 4.8 4.5 8 3.5" opacity="0.7" />
  </svg>
);

export const LongerLifeIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5.5 19.5A9.5 9.5 0 1 1 22.5 19.5" />
    <path d="M14 17l4.2-5.2" />
    <circle cx="14" cy="17.5" r="1.5" />
    <path d="M9.5 11l1.2 1.2M14 8.5v1.5M18.5 11l-1.2 1.2" opacity="0.6" />
  </svg>
);

export const WheelAlignmentIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="4" y="8" width="4" height="12" rx="1.5" />
    <rect x="20" y="8" width="4" height="12" rx="1.5" />
    <path d="M8 14h12" />
    <path d="M14 8.5v11" />
    <circle cx="14" cy="14" r="2" />
  </svg>
);

export const WheelBalancingIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="9.5" />
    <circle cx="14" cy="14" r="5.5" />
    <circle cx="14" cy="14" r="1.5" />
  </svg>
);

export const TyreFittingIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="8.5" y="4" width="11" height="20" rx="3.5" />
    <path d="M14 4v20" opacity="0.65" />
    <path d="M8.8 8.5l2.6 1.5M8.8 12.5l2.6 1.5M8.8 16.5l2.6 1.5M8.8 20.5l2.6 1" />
    <path d="M19.2 8.5l-2.6 1.5M19.2 12.5l-2.6 1.5M19.2 16.5l-2.6 1.5M19.2 20.5l-2.6 1" />
  </svg>
);

export const AutoCareIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 16.5l1.6-4.8A2.5 2.5 0 0 1 9 10h10a2.5 2.5 0 0 1 2.4 1.7L23 16.5" />
    <rect x="4" y="16" width="20" height="5" rx="1.8" />
    <path d="M6.5 21v1.8M21.5 21v1.8" />
    <circle cx="8" cy="18.5" r="0.9" fill="currentColor" />
    <circle cx="20" cy="18.5" r="0.9" fill="currentColor" />
    <path d="M11.5 18.5h5" opacity="0.7" />
  </svg>
);

export const YouTubeBadge: React.FC<{ className?: string }> = ({ className = 'w-6 h-4' }) => (
  <svg viewBox="0 0 28 20" fill="none" className={className} aria-hidden="true">
    <rect width="28" height="20" rx="5" fill="#FF0000" />
    <path d="M11.5 6.3L18.2 10L11.5 13.7V6.3Z" fill="#FFFFFF" />
  </svg>
);

export const InstagramBadge: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ig-motozee" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F58529" />
        <stop offset="0.45" stopColor="#DD2A7B" />
        <stop offset="1" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-motozee)" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" stroke="#FFFFFF" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.6" />
    <circle cx="15.8" cy="8.2" r="0.9" fill="#FFFFFF" />
  </svg>
);
