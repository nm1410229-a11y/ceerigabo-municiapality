import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  FolderKanban,
  Home,
  Info,
  Languages,
  Lock,
  Mail,
  MapPin,
  Menu,
  Moon,
  Navigation,
  Newspaper,
  Phone,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type { Language, SiteSettings } from '../types/municipality';
import { BrandMark } from './BrandMark';

export type PageRoute =
  | 'home'
  | 'municipality'
  | 'services'
  | 'projects'
  | 'news'
  | 'about'
  | 'contact'
  | 'admin';

interface SiteHeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  settings: SiteSettings;
  onOpenSearch: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; nativeName: string; short: string }[] = [
  { code: 'so', nativeName: 'Soomaali', short: 'SO' },
  { code: 'en', nativeName: 'English', short: 'EN' },
  { code: 'ar', nativeName: 'العربية', short: 'AR' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  currentPage,
  onNavigate,
  lang,
  onLanguageChange,
  darkMode,
  onToggleDarkMode,
  settings,
  onOpenSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [translateOpen, setTranslateOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const locationRef = useRef<HTMLDivElement | null>(null);
  const translateRef = useRef<HTMLDivElement | null>(null);

  const t = UI_STRINGS[lang];
  const currentLangObj =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0];

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${settings.latitude},${settings.longitude}`;

  const darkModeLabel =
    lang === 'so'
      ? darkMode
        ? 'Maalin'
        : 'Habeen'
      : lang === 'ar'
      ? darkMode
        ? 'نهاري'
        : 'ليلي'
      : darkMode
      ? 'Light'
      : 'Dark';

  const menuLabel = lang === 'ar' ? 'القائمة' : 'Menu';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setLocationOpen(false);
      }
      if (translateRef.current && !translateRef.current.contains(e.target as Node)) {
        setTranslateOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocationOpen(false);
        setTranslateOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-4 h-4" /> },
    { id: 'municipality', label: t.nav.municipality, icon: <Building2 className="w-4 h-4" /> },
    { id: 'services', label: t.nav.services, icon: <Briefcase className="w-4 h-4" /> },
    { id: 'projects', label: t.nav.projects, icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'news', label: t.nav.news, icon: <Newspaper className="w-4 h-4" /> },
    { id: 'about', label: t.nav.about, icon: <Info className="w-4 h-4" /> },
    { id: 'contact', label: t.nav.contact, icon: <Mail className="w-4 h-4" /> },
  ];

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMenuOpen(false);
    setLocationOpen(false);
    setTranslateOpen(false);
  };

  return (
    <>
      {/* Top Navy Information Bar */}
      <div className="relative z-50 bg-[#0B1F3A] text-slate-100 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {/* Interactive Location Trigger & Popover */}
            <div ref={locationRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setLocationOpen((v) => !v);
                  setTranslateOpen(false);
                }}
                aria-expanded={locationOpen}
                className="inline-flex items-center gap-1.5 px-2 py-1 -ms-2 rounded-md text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="font-medium">{t.locationLabel}</span>
                <ChevronDown
                  className={`w-3 h-3 text-slate-300 transition-transform ${
                    locationOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {locationOpen && (
                <div className="absolute start-0 top-full mt-2 w-72 sm:w-80 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-3 z-50">
                  <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A] dark:text-white">
                      <Navigation className="w-4 h-4 text-[#0E6B3A] dark:text-emerald-400 shrink-0" />
                      <span>{t.contact.mapTitle}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0" dir="ltr">
                      {settings.latitude.toFixed(4)}°, {settings.longitude.toFixed(4)}°
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <p className="text-slate-700 dark:text-slate-200 font-medium leading-snug">
                      {pickText(settings.address, lang)}
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400 shrink-0" />
                      <span>{pickText(settings.workingHours, lang)}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setLocationOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0E6B3A] hover:bg-[#0A532D] text-white font-semibold text-[11px] transition-colors"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleNav('contact')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#0B1F3A] dark:text-white font-semibold text-[11px] transition-colors cursor-pointer"
                    >
                      <span>{t.nav.contact}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span dir="ltr">{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span dir="ltr">{settings.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Social Media Icons */}
            <div className="hidden md:flex items-center gap-2 border-e border-white/15 pe-2.5">
              <a
                href={settings.facebookUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-1 text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={settings.twitterUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="p-1 text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={settings.youtubeUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-1 text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>

            {/* Interactive Translate Menu Dropdown */}
            <div ref={translateRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setTranslateOpen((v) => !v);
                  setLocationOpen(false);
                }}
                aria-expanded={translateOpen}
                aria-label="Translate Menu"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{currentLangObj.nativeName}</span>
                <ChevronDown
                  className={`w-3 h-3 text-slate-300 transition-transform ${
                    translateOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {translateOpen && (
                <div
                  role="menu"
                  aria-label="Select Language"
                  className="absolute end-0 top-full mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = lang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          onLanguageChange(opt.code);
                          setTranslateOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#0E6B3A] text-white'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] opacity-80">{opt.short}</span>
                          <span>{opt.nativeName}</span>
                        </span>
                        {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Dark/Light Mode Toggle with Readable Label */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-slate-100 font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              )}
              <span className="hidden sm:inline">{darkModeLabel}</span>
            </button>

            {/* Admin Portal Button */}
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-[#0E6B3A] text-slate-100 font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3 h-3 text-[#D4AF37]" />
              <span>{t.nav.admin}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Official Municipal Logo & Name */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-start shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B3A] rounded-md transition-opacity hover:opacity-90"
          >
            <BrandMark logoUrl={settings.logoUrl} size="md" />
            <div className="leading-none">
              <span className="block font-extrabold tracking-tight text-sm sm:text-base text-[#0B1F3A] dark:text-white whitespace-nowrap">
                {lang === 'ar' ? 'بلدية' : 'CEERIGAABO'}
              </span>
              <span className="block font-semibold tracking-widest text-[10px] sm:text-[11px] text-[#0E6B3A] dark:text-emerald-400 whitespace-nowrap mt-0.5">
                {lang === 'ar' ? 'عيرجابو' : lang === 'so' ? 'DAWLADDA HOOSE' : 'MUNICIPALITY'}
              </span>
            </div>
          </button>

          {/* Right: Search + Single Unified Menu Dropdown */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.search.button}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setLocationOpen(false);
                  setTranslateOpen(false);
                }}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132F54] dark:bg-[#0E6B3A] dark:hover:bg-[#0A532D] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer shadow-xs"
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span>{menuLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-200 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu Panel */}
              <div
                role="menu"
                aria-label="Website Navigation Menu"
                aria-hidden={!menuOpen}
                className={`absolute end-0 top-full mt-2.5 w-[calc(100vw-2rem)] sm:w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden origin-top transition-all duration-200 ease-out z-50 ${
                  menuOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="h-[3px] w-full bg-gradient-to-r from-[#0E6B3A] via-[#D4AF37] to-[#0E6B3A]" />

                <nav className="p-2 space-y-1" aria-label="Main Menu">
                  {navItems.map((item) => {
                    const active = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        tabIndex={menuOpen ? 0 : -1}
                        onClick={() => handleNav(item.id)}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#0E6B3A] text-white shadow-xs'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#0B1F3A] dark:hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={active ? 'text-[#D4AF37]' : 'text-[#0E6B3A] dark:text-emerald-400'}>
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {active && <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />}
                      </button>
                    );
                  })}
                </nav>

                {/* Mobile & Quick Utilities inside Menu */}
                <div className="px-3 py-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      {LANGUAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          tabIndex={menuOpen ? 0 : -1}
                          onClick={() => onLanguageChange(opt.code)}
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                            lang === opt.code
                              ? 'bg-[#0E6B3A] text-white'
                              : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                          }`}
                        >
                          {opt.short}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={onToggleDarkMode}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-white cursor-pointer"
                    >
                      {darkMode ? (
                        <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-[#0E6B3A]" />
                      )}
                      <span>{darkModeLabel}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/80 dark:border-slate-700/60">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={menuOpen ? 0 : -1}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0E6B3A]"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                      <span>{t.locationLabel}</span>
                    </a>

                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => handleNav('admin')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] dark:text-[#D4AF37] hover:underline cursor-pointer"
                    >
                      <Lock className="w-3 h-3" />
                      <span>{t.nav.admin}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
