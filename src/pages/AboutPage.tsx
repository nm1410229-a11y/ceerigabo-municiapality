import React from 'react';
import { PageBanner } from '../components/PageBanner';
import { UI_STRINGS } from '../i18n/translations';
import type { Language, SiteSettings } from '../types/municipality';

interface AboutPageProps {
  lang: Language;
  settings: SiteSettings;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, settings }) => {
  const t = UI_STRINGS[lang];

  const chapters = [
    { num: '01', title: t.about.historyTitle, body: t.about.historyBody },
    { num: '02', title: t.about.geographyTitle, body: t.about.geographyBody },
    { num: '03', title: t.about.developmentTitle, body: t.about.developmentBody },
    { num: '04', title: t.about.adminTitle, body: t.about.adminBody },
    { num: '05', title: t.about.communitiesTitle, body: t.about.communitiesBody },
    { num: '06', title: t.about.economyTitle, body: t.about.economyBody },
  ];

  return (
    <div>
      <PageBanner
        kicker={t.locationLabel}
        title={t.about.sectionTitle}
        subtitle={t.about.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Aerial Feature Banner */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs group">
          <div className="aspect-[16/7] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <img
              src={settings.heroBackgroundUrl}
              alt="Aerial view of Ceerigaabo, Somaliland"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-serif italic text-slate-700 dark:text-slate-300">
              Ceerigaabo — Sanaag Regional Capital, Republic of Somaliland
            </span>
            <span className="font-mono tabular-nums">10.6162° N · 47.3679° E</span>
          </div>
        </div>

        {/* Editorial Chapters Grid (01–06) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chapters.map((ch) => (
            <article
              key={ch.num}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono tabular-nums text-xs font-bold text-[#0E6B3A] dark:text-emerald-400">
                  {ch.num}
                </span>
                <span className="h-[1px] flex-1 bg-slate-100 dark:bg-slate-800" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
                {ch.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {ch.body}
              </p>
            </article>
          ))}
        </div>

        {/* 07. Development Vision + Local Market Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="group lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch shadow-xs">
            <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src="/assets/ceerigaabo-daallo-vision.jpg"
                alt="Daallo Escarpment — Ceerigaabo Development Vision"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  {t.locationLabel}
                </p>
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
                <span className="font-mono text-[#0E6B3A] dark:text-emerald-400 me-2">
                  07.
                </span>
                {t.about.visionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.about.visionBody}
              </p>
            </div>
          </article>

          {/* Local Markets Card */}
          <article className="group lg:col-span-5 bg-gradient-to-br from-[#091A32] to-[#0F2744] text-white rounded-2xl overflow-hidden flex flex-col justify-between border border-white/10">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={settings.marketPhotoUrl}
                alt="Ceerigaabo Local Market"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7 space-y-2">
              <span className="h-[2px] w-6 bg-[#D4AF37] block" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-white pt-1">{t.projects.marketTitle}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.projects.marketSubtitle}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
