import React from 'react';

interface BrandMarkProps {
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const DEFAULT_OFFICIAL_LOGO = '/assets/ceerigaabo-official-logo.png';

export const BrandMark: React.FC<BrandMarkProps> = ({ logoUrl, size = 'md', className = '' }) => {
  const sizeClass =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11';

  const resolvedSrc =
    logoUrl &&
    (logoUrl.startsWith('/api/uploads/') ||
      logoUrl.startsWith('/src/') ||
      logoUrl.startsWith('/assets/') ||
      logoUrl.startsWith('http'))
      ? logoUrl
      : DEFAULT_OFFICIAL_LOGO;

  return (
    <img
      src={resolvedSrc}
      alt="Dawladda Hoose ee Degmada Ceerigaabo — Official Logo"
      referrerPolicy="no-referrer"
      className={`${sizeClass} rounded-full bg-white p-0.5 object-contain shrink-0 shadow-xs ring-1 ring-slate-200/80 ${className}`}
    />
  );
};
