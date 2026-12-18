import React from 'react';
import { Handshake, Landmark, TrendingUp, Users } from 'lucide-react';
import { UI_STRINGS } from '../i18n/translations';
import type { Language, SiteSettings } from '../types/municipality';
import type { PageRoute } from './SiteHeader';
import { SomalilandFlag } from './SomalilandFlag';

interface HeroSectionProps {
  lang: Language;
  settings: SiteSettings;
  onNavigate: (page: PageRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, settings, onNavigate }) => {
  const t = UI_STRINGS[lang];
  const pillarTargets: PageRoute[] = ['municipality', 'about', 'services', 'projects'];
  const pillarIcons = [
    <Landmark key="p1" className="w-6 h-6 text-[#D4AF37] shrink-0" />,
    <Users key="p2" className="w-6 h-6 text-[#D4AF37] shrink-0" />,
    <Handshake key="p3" className="w-6 h-6 text-[#D4AF37] shrink-0" />,
    <TrendingUp key="p4" className="w-6 h-6 text-[#D4AF37] shrink-0" />,
  ];

  return (
    <section className="relative overflow-hidden bg-sky-100 dark:bg-slate-900">
      <div className="relative min-h-[590px] lg:min-h-[670px] flex flex-col justify-between">
        {/* Full-Width Aerial Photograph of Ceerigaabo */}
        <img
          src={settings.heroBackgroundUrl}
          alt="Aerial panoramic view of Ceerigaabo, Somaliland"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Balanced Sky Readability Gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-sky-100/88 via-sky-50/60 to-[#091A32]/40 dark:from-slate-950/85 dark:via-slate-900/65 dark:to-slate-950/70"
          aria-hidden="true"
        />

        {/* Main Hero Content Grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            {/* Left Side: Somaliland Flag on Flagpole */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="relative flex items-start">
                <div className="flex flex-col items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-200 to-slate-500 border border-slate-600 shadow-sm" />
                  <div className="w-1.5 h-44 sm:h-56 bg-gradient-to-r from-slate-300 via-white to-slate-400 rounded-full shadow-md" />
                </div>
                <div className="-ms-0.5 mt-3 shadow-xl">
                  <SomalilandFlag className="w-36 sm:w-44 h-22 sm:h-28 rounded-e-sm" />
                </div>
              </div>
            </div>

            {/* Center: Reference Hero Typography & Action Buttons */}
            <div className="lg:col-span-6 text-center space-y-4">
              <div className="flex items-center justify-center gap-4">
                <span className="h-[2px] w-12 sm:w-20 bg-[#D4AF37]" aria-hidden="true" />
                <p className="font-serif italic font-semibold text-xl sm:text-2xl lg:text-3xl text-[#0B1F3A] dark:text-[#D4AF37]">
                  {t.hero.welcomeSmall}
                </p>
                <span className="h-[2px] w-12 sm:w-20 bg-[#D4AF37]" aria-hidden="true" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-[#0B1F3A] dark:text-white leading-[1.06]">
                {t.hero.mainHeading}
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#0B1F3A]/90 dark:text-slate-200 leading-relaxed max-w-xl mx-auto">
                {t.hero.subtitle}
              </p>

              <p className="text-xs sm:text-sm font-semibold text-[#0E6B3A] dark:text-emerald-300">
                {t.hero.somaliLine}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="px-7 py-3 rounded-full bg-[#0B1F3A] hover:bg-[#132F54] text-white border-2 border-[#D4AF37] font-semibold text-sm sm:text-base shadow-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {t.hero.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 rounded-full bg-white/90 hover:bg-white dark:bg-slate-900/85 dark:hover:bg-slate-900 text-[#0B1F3A] dark:text-white border border-[#0B1F3A]/20 dark:border-white/25 font-semibold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                >
                  {t.hero.secondaryCta}
                </button>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />
          </div>
        </div>

        {/* Floating Dark Navy Rounded 4-Pillar Feature Bar */}
        <div className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
          <div className="bg-[#091A32]/90 backdrop-blur-xl rounded-2xl ring-1 ring-white/15 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
              {t.hero.pillars.map((pillar, idx) => (
                <button
                  key={pillar}
                  type="button"
                  onClick={() => onNavigate(pillarTargets[idx])}
                  className="flex items-center gap-3.5 py-4 px-5 text-start hover:bg-white/8 transition-colors cursor-pointer group"
                >
                  <div className="p-2 rounded-lg bg-white/8 group-hover:bg-[#0E6B3A] transition-colors shrink-0">
                    {pillarIcons[idx]}
                  </div>
                  <span className="text-sm font-semibold text-white leading-snug">
                    {pillar}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sweeping Bottom Gold & Deep Navy Curve */}
        <div className="relative z-10 w-full leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-14 block"
            aria-hidden="true"
          >
            <path
              d="M0,48 C360,0 1080,82 1440,18 L1440,72 L0,72 Z"
              fill="#D4AF37"
            />
            <path
              d="M0,56 C380,10 1080,88 1440,28 L1440,72 L0,72 Z"
              fill="#0B1F3A"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};
