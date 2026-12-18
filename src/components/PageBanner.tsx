import React from 'react';

interface PageBannerProps {
  kicker?: string;
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ kicker, title, subtitle }) => {
  return (
    <div className="relative bg-gradient-to-br from-[#091A32] via-[#0F2744] to-[#0E6B3A]/85 text-white border-b border-white/10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-3">
        {kicker && (
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
            {kicker}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-tight max-w-3xl">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </div>
  );
};
