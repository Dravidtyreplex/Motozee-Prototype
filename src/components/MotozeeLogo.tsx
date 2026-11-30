import React from 'react';

interface MotozeeLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export const MotozeeLogo: React.FC<MotozeeLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClass = size === 'sm' ? 'h-4' : 'h-[18px]';
  const textClass =
    size === 'sm'
      ? 'text-[19px] tracking-[-0.03em]'
      : 'text-[22px] tracking-[-0.03em]';

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 26 20"
        fill="none"
        aria-hidden="true"
        className={`${heightClass} w-auto shrink-0`}
      >
        <path d="M7.5 1.5H12.5L6.5 18.5H1.5L7.5 1.5Z" fill="#F5C400" />
        <path d="M16.5 1.5H21.5L15.5 18.5H10.5L16.5 1.5Z" fill="#F5C400" />
      </svg>
      <span
        className={`font-display font-bold leading-none text-white ${textClass}`}
      >
        motozee
      </span>
    </span>
  );
};
