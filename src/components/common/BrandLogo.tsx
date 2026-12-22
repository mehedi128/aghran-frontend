import React from 'react';
import logoUrl from '../../assets/images/aghran_logo.svg';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  onClick?: (e?: React.MouseEvent) => void;
  href?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
  onClick,
  href = '/'
}) => {
  const heights = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16'
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
        e.preventDefault();
        onClick(e);
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`inline-flex items-center cursor-pointer select-none group ${className}`}
      id="aghran-brand-logo"
    >
      <img
        src={logoUrl}
        alt="অঘ্রাণ (Aghran)"
        width={863}
        height={404}
        className={`${heights[size]} w-auto transition-transform duration-300 group-hover:scale-105`}
      />
    </a>
  );
};
