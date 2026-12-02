import React from 'react';

interface MotozeeLogoProps {
  className?: string;
  size?: 'sm' | 'md';
  variant?: 'dark' | 'light';
}

export const MotozeeLogo: React.FC<MotozeeLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClass = size === 'sm' ? 'h-8' : 'h-10 sm:h-11';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/motozee-logo.png"
        alt="Motozee"
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
};
