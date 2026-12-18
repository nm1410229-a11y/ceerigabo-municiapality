import React from 'react';
import {
  ArrowRight,
  Calendar,
  ClipboardCheck,
  FilePlus2,
  MapPin,
  MessageSquareWarning,
  PhoneCall,
  Store,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServiceIcon } from '../components/ServiceIcon';
import type { PageRoute } from '../components/SiteHeader';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  ApplicationCategory,
  Language,
  PublicPortalData,
} from '../types/municipality';

interface HomePageProps {
  lang: Language;
  data: PublicPortalData;
  onNavigate: (page: PageRoute) => void;
  onApplyService: (category: ApplicationCategory) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  data,
  onNavigate,
  onApplyService,
}) => {
  const t = UI_STRINGS[lang];
  const { settings, mayor, services, news, projects } = data;

  const quickActions = [
    {
      title:
        lang === 'so'
          ? 'Codso Shatiga Ganacsiga'
          : lang === 'ar'
          ? 'طلب رخصة تجارية'
          : 'Apply for Business License',
      sub: t.categories.business_license,
      icon: <FilePlus2 className="w-5 h-5 text-[#0E6B3A] dark:text-emerald-400" />,
      action: () => onApplyService('business_license'),
    },
    {
      title: t.applications.trackTitle,
      sub: 'CRG-2026-XXXX',
      icon: <ClipboardCheck className="w-5 h-5 text-[#0E6B3A] dark:text-emerald-400" />,
      action: () => onNavigate('services'),
    },
    {
      title: t.categories.public_complaint,
      sub:
        lang === 'so'
          ? 'Gudbi cabasho ama talo'
          : lang === 'ar'
          ? 'تقديم شكوى أو اقتراح'
          : 'Submit report or feedback',
      icon: <MessageSquareWarning className="w-5 h-5 text-[#0E6B3A] dark:text-emerald-400" />,
      action: () => onApplyService('public_complaint'),
    },
    {
      title: t.nav.contact,
      sub: settings.phone,
      icon: <PhoneCall className="w-5 h-5 text-[#0E6B3A] dark:text-emerald-400" />,
      action: () => onNavigate('contact'),
    },
  ];

  return (
    <div className="animate-page-enter">
      {/* 1. Reference Hero Section */}
      <HeroSection lang={lang} settings={settings} onNavigate={onNavigate} />

      {/* 2. Modern Quick Civic Actions Strip */}
      <section className="bg-[#0B1F3A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((qa) => (
              <button
                key={qa.title}
                type="button"
                onClick={qa.action}
                className="group flex items-center justify-between gap-3 p-4 rounded-xl bg-white/8 hover:bg-white/14 ring-1 ring-white/12 transition-all duration-200 hover:-translate-y-0.5 text-start cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-white text-[#0B1F3A] shrink-0">
                    {qa.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      {qa.title}
                    </p>
                    <p className="text-xs text-slate-300 truncate mt-0.5" dir="ltr">
                      {qa.sub}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mayor's Office Executive Welcome */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100 dark:bg-slate-800 overflow-hidden group">
            <img
              src={mayor.portraitUrl}
              alt={mayor.fullName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#D4AF37]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  {t.mayor.sectionTitle}
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A] dark:text-white">
                {mayor.fullName}
              </h2>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {pickText(mayor.title, lang)}
              </p>
              <p className="text-base sm:text-lg font-serif text-slate-700 dark:text-slate-200 leading-relaxed pt-2">
                {pickText(mayor.welcomeMessage, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-5 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onNavigate('municipality')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#132F54] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{t.mayor.viewAllDepartments}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t.applications.trackTitle}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Municipal Services */}
      <section className="bg-slate-100/80 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                01 · {t.nav.services}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A] dark:text-white">
                {t.services.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {t.services.sectionSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#0B1F3A] dark:text-white hover:border-[#0E6B3A] transition-colors shrink-0 cursor-pointer"
            >
              <span>{t.services.allCategories}</span>
              <ArrowRight className="w-4 h-4 text-[#0E6B3A]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((srv, idx) => (
              <article
                key={srv.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="p-2.5 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 group-hover:bg-[#0E6B3A] group-hover:text-white transition-colors shrink-0">
                      <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-[#0B1F3A] dark:text-white">
                    {pickText(srv.title, lang)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(srv.description, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyService(srv.applicationCategory)}
                  className="inline-flex items-center gap-1.5 text-start text-sm font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <span>{t.services.applyBtn}</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Development Projects & Local Economy Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
              02 · {t.nav.projects}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A] dark:text-white">
              {t.projects.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.projects.sectionSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#0B1F3A] dark:text-white hover:border-[#0E6B3A] transition-colors shrink-0 cursor-pointer"
          >
            <span>{t.projects.allProjects}</span>
            <ArrowRight className="w-4 h-4 text-[#0E6B3A]" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects[0] && (
            <article className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={projects[0].photos[0] || settings.roadConstructionPhotoUrl}
                    alt={pickText(projects[0].title, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                      {t.projectCategories[projects[0].category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.projectStatuses[projects[0].status]}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F3A] dark:text-white">
                    {pickText(projects[0].title, lang)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(projects[0].description, lang)}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 py-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0E6B3A]" />
                  {pickText(projects[0].location, lang)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#0E6B3A]" />
                  {projects[0].startDate}
                </span>
              </div>
            </article>
          )}

          {/* Municipal Market & Local Economy Spotlight */}
          <article className="group bg-[#0B1F3A] text-white rounded-2xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={settings.marketPhotoUrl}
                  alt="Ceerigaabo Municipal Market"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
                  <Store className="w-4 h-4" />
                  <span>{t.projects.marketSubtitle}</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {t.projects.marketTitle}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {t.projects.marketBody}
                </p>
              </div>
            </div>
            <div className="px-6 sm:px-7 pb-7 pt-2">
              <button
                type="button"
                onClick={() => onApplyService('business_license')}
                className="px-5 py-2.5 rounded-lg bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.projects.marketCta}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Latest News & Official Announcements */}
      <section className="bg-slate-100/80 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                03 · {t.nav.news}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A] dark:text-white">
                {t.news.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {t.news.sectionSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#0B1F3A] dark:text-white hover:border-[#0E6B3A] transition-colors shrink-0 cursor-pointer"
            >
              <span>{t.news.allNews}</span>
              <ArrowRight className="w-4 h-4 text-[#0E6B3A]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={item.imageUrl}
                      alt={pickText(item.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                        {t.newsCategories[item.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.publishedAt}</span>
                    </div>
                    <h3 className="font-bold text-base text-[#0B1F3A] dark:text-white leading-snug">
                      {pickText(item.title, lang)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {pickText(item.summary, lang)}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('news')}
                    className="text-xs sm:text-sm font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {t.news.readMore}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
