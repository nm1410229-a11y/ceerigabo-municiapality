import React from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type { Department, Language, MayorProfile } from '../types/municipality';

interface MunicipalityPageProps {
  lang: Language;
  mayor: MayorProfile;
  departments: Department[];
}

export const MunicipalityPage: React.FC<MunicipalityPageProps> = ({
  lang,
  mayor,
  departments,
}) => {
  const t = UI_STRINGS[lang];

  return (
    <div>
      <PageBanner
        kicker={t.brandSubtitle}
        title={t.mayor.sectionTitle}
        subtitle={t.departments.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
        {/* Mayor's Office Executive Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Official Mayor Portrait */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-xs group">
            <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={mayor.portraitUrl}
                alt={mayor.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 sm:p-7 space-y-2 border-t border-slate-200 dark:border-slate-800 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  {t.mayor.sectionTitle}
                </p>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
                {mayor.fullName}
              </h2>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {pickText(mayor.title, lang)}
              </p>
            </div>
          </div>

          {/* Welcome Message, Vision, Mission, Priorities */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <p className="text-base sm:text-lg font-serif text-slate-700 dark:text-slate-200 leading-relaxed">
                {pickText(mayor.welcomeMessage, lang)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A] dark:text-white">
                    <Target className="w-4 h-4 text-[#0E6B3A] dark:text-emerald-400" />
                    <span>{t.mayor.visionLabel}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(mayor.vision, lang)}
                  </p>
                </div>
                <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A] dark:text-white">
                    <ShieldCheck className="w-4 h-4 text-[#0E6B3A] dark:text-emerald-400" />
                    <span>{t.mayor.missionLabel}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(mayor.mission, lang)}
                  </p>
                </div>
              </div>
            </div>

            {/* Leadership Priorities & Official Statements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-base text-[#0B1F3A] dark:text-white">
                  {t.mayor.prioritiesLabel}
                </h3>
                <ul className="space-y-3">
                  {mayor.priorities.map((p, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0E6B3A] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pickText(p, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-base text-[#0B1F3A] dark:text-white">
                  {t.mayor.statementsLabel}
                </h3>
                <div className="space-y-4">
                  {mayor.statements.map((stmt) => (
                    <div
                      key={stmt.id}
                      className="pb-3.5 border-b last:border-b-0 last:pb-0 border-slate-100 dark:border-slate-800 space-y-1.5"
                    >
                      <p className="text-xs font-mono tabular-nums text-[#0E6B3A] dark:text-emerald-400 font-semibold">
                        {stmt.date}
                      </p>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {pickText(stmt.title, lang)}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickText(stmt.summary, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All 8 Municipal Departments */}
        <section className="space-y-8 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
              {t.brandTitle}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
              {t.departments.sectionTitle}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {t.departments.sectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept, index) => (
              <article
                key={dept.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0B1F3A] dark:text-white leading-snug">
                      {pickText(dept.name, lang)}
                    </h3>
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#0E6B3A] dark:text-emerald-400 shrink-0 pt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(dept.description, lang)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div className="space-y-2">
                      <p className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                        {t.departments.responsibilities}
                      </p>
                      <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                        {dept.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#D4AF37] font-bold">·</span>
                            <span>{pickText(r, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <p className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                        {t.departments.servicesOffered}
                      </p>
                      <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                        {dept.services.map((s, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#0E6B3A] dark:text-emerald-400 font-bold">·</span>
                            <span>{pickText(s, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <a
                    href={`tel:${dept.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#0E6B3A] dark:hover:text-emerald-400 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                    <span dir="ltr" className="font-mono tabular-nums">{dept.phone}</span>
                  </a>
                  <a
                    href={`mailto:${dept.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#0E6B3A] dark:hover:text-emerald-400 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                    <span dir="ltr">{dept.email}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                    <span>{pickText(dept.officeHours, lang)}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
