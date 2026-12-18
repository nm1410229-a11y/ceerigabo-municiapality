import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck,
  Search,
  Upload,
  XCircle,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { ServiceIcon } from '../components/ServiceIcon';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  ApplicationCategory,
  ApplicationStatus,
  Language,
  MunicipalService,
} from '../types/municipality';

interface ServicesPageProps {
  lang: Language;
  services: MunicipalService[];
  initialCategory?: ApplicationCategory;
}

interface TrackedApplication {
  referenceNumber: string;
  applicantMasked: string;
  category: ApplicationCategory;
  status: ApplicationStatus;
  adminNotes: string;
  submittedAt: string;
  updatedAt: string;
}

const APPLICATION_CATEGORIES: ApplicationCategory[] = [
  'business_license',
  'business_registration',
  'building_permit',
  'land_property',
  'waste_collection',
  'public_complaint',
  'general_inquiry',
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  lang,
  services,
  initialCategory = 'business_license',
}) => {
  const t = UI_STRINGS[lang];
  const formSectionRef = useRef<HTMLDivElement | null>(null);

  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<ApplicationCategory>(initialCategory);
  const [description, setDescription] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);

  // Tracking state
  const [trackRefInput, setTrackRefInput] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackedResult, setTrackedResult] = useState<TrackedApplication | null>(null);
  const [trackError, setTrackError] = useState('');

  const filteredServices =
    serviceFilter === 'all' ? services : services.filter((s) => s.category === serviceFilter);

  const handleApplyForService = (cat: ApplicationCategory) => {
    setCategory(cat);
    setSubmittedRef('');
    setFormError('');
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError('');
    setUploadingDoc(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload/document', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Document upload failed.');
      } else {
        setAttachmentUrl(data.url);
        setAttachmentName(data.originalName);
      }
    } catch {
      setFormError('Network error while uploading supporting document.');
    } finally {
      setUploadingDoc(false);
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName,
          phone,
          email,
          category,
          description,
          attachmentUrl: attachmentUrl || undefined,
          attachmentName: attachmentName || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not submit application.');
      } else {
        setSubmittedRef(data.referenceNumber);
        setTrackRefInput(data.referenceNumber);
        setApplicantName('');
        setPhone('');
        setEmail('');
        setDescription('');
        setAttachmentUrl('');
        setAttachmentName('');
      }
    } catch {
      setFormError('Unable to reach municipal server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTrackedResult(null);
    const trimmed = trackRefInput.trim();
    if (!trimmed) return;
    setTrackingLoading(true);
    try {
      const res = await fetch(`/api/applications/track?ref=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok) {
        setTrackError(t.applications.notFound);
      } else {
        setTrackedResult(data as TrackedApplication);
      }
    } catch {
      setTrackError('Connection error while checking application status.');
    } finally {
      setTrackingLoading(false);
    }
  };

  const copyReference = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // ignore clipboard permissions error
    }
  };

  const renderStatusIndicator = (status: ApplicationStatus) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {t.appStatuses.approved}
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 dark:text-red-400">
            <XCircle className="w-4 h-4 shrink-0" />
            {t.appStatuses.rejected}
          </span>
        );
      case 'under_review':
        return (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400">
            <Clock className="w-4 h-4 shrink-0" />
            {t.appStatuses.under_review}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-400">
            <Clock className="w-4 h-4 shrink-0" />
            {t.appStatuses.pending}
          </span>
        );
    }
  };

  const renderProgressTracker = (status: ApplicationStatus) => {
    const step1Done = true;
    const step2Done = status === 'under_review' || status === 'approved' || status === 'rejected';
    const step3Done = status === 'approved' || status === 'rejected';
    const step3Label =
      status === 'rejected' ? t.appStatuses.rejected : t.appStatuses.approved;

    return (
      <div className="pt-2 pb-1">
        <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
          <div className="space-y-1.5">
            <div className={`h-1.5 rounded-full ${step1Done ? 'bg-[#0E6B3A]' : 'bg-slate-200 dark:bg-slate-700'}`} />
            <p className="text-slate-700 dark:text-slate-300 truncate">{t.appStatuses.pending}</p>
          </div>
          <div className="space-y-1.5">
            <div className={`h-1.5 rounded-full ${step2Done ? 'bg-[#0E6B3A]' : 'bg-slate-200 dark:bg-slate-700'}`} />
            <p className={`${step2Done ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'} truncate`}>
              {t.appStatuses.under_review}
            </p>
          </div>
          <div className="space-y-1.5">
            <div
              className={`h-1.5 rounded-full ${
                status === 'rejected'
                  ? 'bg-red-600'
                  : step3Done
                  ? 'bg-[#0E6B3A]'
                  : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
            <p className={`${step3Done ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'} truncate`}>
              {step3Label}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <PageBanner
        kicker={t.brandSubtitle}
        title={t.services.sectionTitle}
        subtitle={t.services.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* Filter Bar & 10 Services */}
        <div className="space-y-8">
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {[
              { id: 'all', label: t.services.allCategories },
              { id: 'commerce', label: lang === 'so' ? 'Ganacsiga' : lang === 'ar' ? 'التجارة' : 'Commerce' },
              { id: 'land', label: lang === 'so' ? 'Dhulka' : lang === 'ar' ? 'الأراضي' : 'Land & Property' },
              { id: 'planning', label: lang === 'so' ? 'Dhismaha' : lang === 'ar' ? 'البناء' : 'Planning' },
              { id: 'sanitation', label: lang === 'so' ? 'Nadaafadda' : lang === 'ar' ? 'النظافة' : 'Sanitation' },
              { id: 'infrastructure', label: lang === 'so' ? 'Kaabayaasha' : lang === 'ar' ? 'البنية التحتية' : 'Infrastructure' },
              { id: 'civic', label: lang === 'so' ? 'Bulshada' : lang === 'ar' ? 'المجتمع' : 'Civic Desk' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setServiceFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  serviceFilter === tab.id
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv, idx) => (
              <article
                key={srv.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="p-3 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 group-hover:bg-[#0E6B3A] group-hover:text-white transition-colors shrink-0">
                      <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#0B1F3A] dark:text-white leading-snug">
                    {pickText(srv.title, lang)}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(srv.description, lang)}
                  </p>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.services.requirements}
                    </p>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {srv.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#D4AF37] font-bold">·</span>
                          <span>{pickText(req, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyForService(srv.applicationCategory)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t.services.applyBtn}</span>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Online Application Form & Application Status Tracking */}
        <div
          ref={formSectionRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-slate-200 dark:border-slate-800"
        >
          {/* Application Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  {t.nav.services}
                </p>
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
                {t.applications.formTitle}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.applications.formSubtitle}
              </p>
            </div>

            {submittedRef && (
              <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0E6B3A] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-emerald-950 dark:text-emerald-200">
                      {t.applications.successTitle}
                    </h3>
                    <p className="text-sm text-emerald-800 dark:text-emerald-300">
                      {t.applications.successSubtitle}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-200 dark:border-emerald-800/60">
                  <div>
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 block">
                      {t.applications.referenceLabel}
                    </span>
                    <span className="font-mono tabular-nums text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {submittedRef}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyReference}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E6B3A] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedRef ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            )}

            {formError && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center gap-2.5 text-sm text-red-700 dark:text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.applications.applicantName} *
                  </span>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.applications.phone} *
                  </span>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+252 63 ..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.applications.email} *
                  </span>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.applications.category} *
                  </span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ApplicationCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  >
                    {APPLICATION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {t.categories[cat]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {t.applications.description} *
                </span>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                />
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  {t.applications.document}
                </span>
                <label className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer hover:border-[#0E6B3A] transition-colors">
                  <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate">
                    {attachmentName ? (
                      <>
                        <FileCheck className="w-4 h-4 text-[#0E6B3A] shrink-0" />
                        <span className="truncate font-medium text-slate-800 dark:text-white">{attachmentName}</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{uploadingDoc ? 'Uploading...' : t.applications.uploadHint}</span>
                      </>
                    )}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting || uploadingDoc}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] disabled:opacity-60 text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{submitting ? t.applications.submitting : t.applications.submitBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Status Tracking Panel (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#091A32] to-[#0F2744] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 border border-white/10">
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="h-[2px] w-8 bg-[#D4AF37] block" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-white">{t.applications.trackTitle}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {t.applications.trackSubtitle}
                </p>
              </div>

              <form onSubmit={handleTrackStatus} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  dir="ltr"
                  value={trackRefInput}
                  onChange={(e) => setTrackRefInput(e.target.value)}
                  placeholder={t.applications.trackPlaceholder}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <button
                  type="submit"
                  disabled={trackingLoading}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.applications.trackBtn}</span>
                </button>
              </form>

              {trackError && (
                <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-sm text-red-200">
                  {trackError}
                </div>
              )}

              {trackedResult && (
                <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-xl p-5 space-y-4 shadow-md">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-mono tabular-nums font-bold text-sm text-[#0B1F3A] dark:text-white">
                      {trackedResult.referenceNumber}
                    </span>
                    {renderStatusIndicator(trackedResult.status)}
                  </div>

                  {renderProgressTracker(trackedResult.status)}

                  <dl className="space-y-2.5 text-sm pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">{t.applications.category}</dt>
                      <dd className="font-semibold text-end">{t.categories[trackedResult.category]}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">{t.applications.submittedAt}</dt>
                      <dd className="font-mono tabular-nums text-xs">
                        {new Date(trackedResult.submittedAt).toLocaleDateString()}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">{t.applications.updatedAt}</dt>
                      <dd className="font-mono tabular-nums text-xs">
                        {new Date(trackedResult.updatedAt).toLocaleDateString()}
                      </dd>
                    </div>
                  </dl>

                  {trackedResult.adminNotes && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        {t.applications.officialNotes}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {trackedResult.adminNotes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <p className="text-xs text-slate-400 border-t border-white/10 pt-4 leading-relaxed">
              {t.brandSubtitle} · Citizen Service Desk
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
