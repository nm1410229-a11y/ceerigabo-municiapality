import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type { Language, SiteSettings } from '../types/municipality';

interface ContactPageProps {
  lang: Language;
  settings: SiteSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, settings }) => {
  const t = UI_STRINGS[lang];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (field: 'phone' | 'email', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSent(false);
    setSending(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send message.');
      } else {
        setSent(true);
        setName('');
        setPhone('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSending(false);
    }
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${settings.latitude},${settings.longitude}`;

  return (
    <div>
      <PageBanner
        kicker={t.locationLabel}
        title={t.contact.sectionTitle}
        subtitle={t.contact.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Official Contact Info + Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.contact.addressLabel}
                  </h2>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {pickText(settings.address, lang)}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.contact.phoneLabel}
                    </h2>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold font-mono tabular-nums text-slate-900 dark:text-white hover:text-[#0E6B3A] mt-0.5 inline-block"
                      dir="ltr"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', settings.phone)}
                  aria-label="Copy phone"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-[#0E6B3A] transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#0E6B3A]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.contact.emailLabel}
                    </h2>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#0E6B3A] mt-0.5 inline-block"
                      dir="ltr"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', settings.email)}
                  aria-label="Copy email"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-[#0E6B3A] transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#0E6B3A]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0E6B3A]/10 text-[#0E6B3A] dark:bg-emerald-950/60 dark:text-emerald-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.contact.hoursLabel}
                  </h2>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {pickText(settings.workingHours, lang)}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.contact.socialLabel}
                </h2>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={settings.facebookUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0E6B3A] hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={settings.twitterUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0E6B3A] hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    X / Twitter
                  </a>
                  <a
                    href={settings.youtubeUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0E6B3A] hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Interactive Map Card */}
            <div className="bg-gradient-to-br from-[#091A32] to-[#0F2744] text-white rounded-2xl p-6 sm:p-7 space-y-4 border border-white/10">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Navigation className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.contact.mapTitle}</span>
                </div>
                <span className="font-mono text-xs text-slate-300 tabular-nums" dir="ltr">
                  {settings.latitude.toFixed(4)}° N, {settings.longitude.toFixed(4)}° E
                </span>
              </div>

              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-slate-900">
                <iframe
                  title={t.contact.mapTitle}
                  loading="lazy"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${(
                    settings.longitude - 0.025
                  ).toFixed(4)}%2C${(settings.latitude - 0.018).toFixed(4)}%2C${(
                    settings.longitude + 0.025
                  ).toFixed(4)}%2C${(settings.latitude + 0.018).toFixed(
                    4
                  )}&layer=mapnik&marker=${settings.latitude}%2C${settings.longitude}`}
                  className="w-full h-full border-0"
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.contact.directionsNote}
              </p>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{t.contact.directionsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                  {t.brandSubtitle}
                </p>
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
                {t.contact.formTitle}
              </h2>
            </div>

            {sent && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3 text-sm text-emerald-900 dark:text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-[#0E6B3A] shrink-0 mt-0.5" />
                <span>{t.contact.sentSuccess}</span>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center gap-2.5 text-sm text-red-700 dark:text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.contact.nameLabel} *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.applications.phone}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                    {t.contact.subjectLabel} *
                  </span>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {t.contact.messageLabel} *
                </span>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]"
                />
              </label>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] disabled:opacity-60 text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.contact.sendBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
