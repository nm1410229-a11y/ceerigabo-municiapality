import React from 'react';

export const SomalilandFlag: React.FC<{ className?: string }> = ({ className = 'w-14 h-9' }) => {
  return (
    <svg
      viewBox="0 0 90 54"
      className={`rounded-sm shadow-md ring-1 ring-white/25 shrink-0 ${className}`}
      role="img"
      aria-label="Flag of the Republic of Somaliland"
    >
      {/* Green Top Band */}
      <rect x="0" y="0" width="90" height="18" fill="#006D2C" />
      {/* White Middle Band */}
      <rect x="0" y="18" width="90" height="18" fill="#FFFFFF" />
      {/* Red Bottom Band */}
      <rect x="0" y="36" width="90" height="18" fill="#C8102E" />
      {/* Subtle gold/white geometric emblem bar on green */}
      <path d="M24 9 H66" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.85" />
      {/* Black Five-Pointed Star */}
      <polygon
        points="45,20.5 46.8,25.8 52.3,25.8 47.9,29 49.5,34.2 45,31 40.5,34.2 42.1,29 37.7,25.8 43.2,25.8"
        fill="#111827"
      />
    </svg>
  );
};
