import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Hammer,
  MapPin,
  Store,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  DevelopmentProject,
  Language,
  ProjectCategory,
  ProjectStatus,
  SiteSettings,
} from '../types/municipality';

interface ProjectsPageProps {
  lang: Language;
  projects: DevelopmentProject[];
  settings: SiteSettings;
  onApplyBusinessLicense: () => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'road_construction',
  'road_maintenance',
  'public_infrastructure',
  'urban_development',
  'market_improvements',
  'sanitation_projects',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  lang,
  projects,
  settings,
  onApplyBusinessLicense,
}) => {
  const t = UI_STRINGS[lang];
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const renderProjectStatus = (status: ProjectStatus) => {
    const label = t.projectStatuses[status];
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {label}
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <Hammer className="w-3.5 h-3.5" />
            {label}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <Clock className="w-3.5 h-3.5" />
            {label}
          </span>
        );
    }
  };

  return (
    <div>
      <PageBanner
        kicker={t.brandSubtitle}
        title={t.projects.sectionTitle}
        subtitle={t.projects.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
        {/* Development Projects Section */}
        <section className="space-y-8">
          {/* Segmented Filter Control */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
              }`}
            >
              {t.projects.allProjects}
            </button>
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                }`}
              >
                {t.projectCategories[cat]}
              </button>
            ))}
          </div>

          {visibleProjects.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-sm text-slate-500">
              No projects listed in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={proj.photos[0] || settings.roadConstructionPhotoUrl}
                        alt={pickText(proj.title, lang)}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                          {t.projectCategories[proj.category]}
                        </span>
                        {renderProjectStatus(proj.status)}
                      </div>

                      <h2 className="text-lg font-bold text-[#0B1F3A] dark:text-white leading-snug">
                        {pickText(proj.title, lang)}
                      </h2>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickText(proj.description, lang)}
                      </p>
                    </div>
                  </div>

                  <dl className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-slate-500 inline-flex items-center gap-1.5 shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                        <span>{t.projects.location}</span>
                      </dt>
                      <dd className="text-slate-800 dark:text-slate-200 font-medium text-end">
                        {pickText(proj.location, lang)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-slate-500 inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                        <span>{t.projects.startDate}</span>
                      </dt>
                      <dd className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                        {proj.startDate}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-slate-500">{t.projects.completionDate}</dt>
                      <dd className="text-slate-700 dark:text-slate-300 text-end">
                        {proj.completionDate}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Municipal Market & Local Economy Section */}
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch group">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={settings.marketPhotoUrl}
                alt="Ceerigaabo Central Market and local commerce"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  <Store className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.projects.marketSubtitle}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] dark:text-white leading-tight tracking-tight">
                  {t.projects.marketTitle}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.projects.marketBody}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {t.projects.marketPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0E6B3A] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onApplyBusinessLicense}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.projects.marketCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
