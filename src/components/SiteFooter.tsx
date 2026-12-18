import React, { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type { Language, SiteSettings } from '../types/municipality';
import { BrandMark } from './BrandMark';
import type { PageRoute } from './SiteHeader';

interface SiteFooterProps {
  lang: Language;
  settings: SiteSettings;
  onNavigate: (page: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ lang, settings, onNavigate }) => {
  const t = UI_STRINGS[lang];
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="bg-[#091A32] text-slate-200 relative">
        <div
          className="h-[3px] w-full bg-gradient-to-r from-[#0E6B3A] via-[#D4AF37] to-[#0E6B3A]"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <BrandMark logoUrl={settings.logoUrl} size="lg" />
                <div>
                  <h3 className="font-extrabold text-white text-base leading-tight tracking-tight">
                    {t.brandTitle}
                  </h3>
                  <p className="text-xs font-medium text-[#D4AF37] mt-0.5">{t.brandSubtitle}</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.footer.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={settings.facebookUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#0E6B3A] border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={settings.twitterUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#0E6B3A] border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  X / Twitter
                </a>
                <a
                  href={settings.youtubeUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#0E6B3A] border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4 text-[#D4AF37]">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {(
                  [
                    ['home', t.nav.home],
                    ['municipality', t.nav.municipality],
                    ['projects', t.nav.projects],
                    ['news', t.nav.news],
                    ['about', t.nav.about],
                    ['contact', t.nav.contact],
                  ] as [PageRoute, string][]
                ).map(([route, label]) => (
                  <li key={route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(route)}
                      className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3 h-3 text-[#D4AF37] opacity-0 -ms-4 group-hover:opacity-100 group-hover:ms-0 transition-all" />
                      <span>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Municipal Services */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-[#D4AF37]">
                {t.footer.municipalServices}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {(
                  [
                    t.categories.business_license,
                    t.categories.business_registration,
                    t.categories.building_permit,
                    t.categories.land_property,
                    t.categories.waste_collection,
                    t.categories.public_complaint,
                  ] as string[]
                ).map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-slate-300 hover:text-white transition-colors text-start cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-[#D4AF37]">
                {t.footer.contactInfo}
              </h4>
              <div className="space-y-3.5 text-sm text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{pickText(settings.address, lang)}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="font-mono tabular-nums hover:text-white transition-colors"
                  >
                    {settings.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <a
                    href={`mailto:${settings.email}`}
                    dir="ltr"
                    className="hover:text-white transition-colors"
                  >
                    {settings.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.footer.privacyPolicy}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.footer.terms}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {legalModal === 'privacy' ? t.footer.privacyPolicy : t.footer.terms}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Ceerigaabo Municipal Government collects applicant names, phone numbers, email addresses, and supporting documents solely for processing municipal permits, licenses, land inquiries, and citizen feedback.
                  </p>
                  <p>
                    Application records are stored securely and only authorized municipal staff assigned to review or administration roles can access submitted attachments.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    By using the official portal of Dawladda Hoose ee Degmada Ceerigaabo, applicants certify that all submitted business, property, and personal records are truthful and accurate under Somaliland municipal bylaws.
                  </p>
                  <p>
                    Reference numbers issued by the portal serve as official tracking receipts and do not constitute final license approval until reviewed by the relevant department.
                  </p>
                </>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
