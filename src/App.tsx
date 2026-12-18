import { useCallback, useEffect, useState } from 'react';
import { BrandMark } from './components/BrandMark';
import { SearchModal } from './components/SearchModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader, type PageRoute } from './components/SiteHeader';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MunicipalityPage } from './pages/MunicipalityPage';
import { NewsAndGalleryPage } from './pages/NewsAndGalleryPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import type {
  ApplicationCategory,
  Language,
  PublicPortalData,
} from './types/municipality';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ceerigaabo_lang');
      if (saved === 'so' || saved === 'en' || saved === 'ar') return saved;
    } catch {
      // ignore storage errors
    }
    return 'so';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ceerigaabo_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [portalData, setPortalData] = useState<PublicPortalData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [selectedAppCategory, setSelectedAppCategory] =
    useState<ApplicationCategory>('business_license');

  const fetchPortalData = useCallback(async () => {
    try {
      const res = await fetch('/api/portal');
      if (res.ok) {
        const data = (await res.json()) as PublicPortalData;
        setPortalData(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortalData();
  }, [fetchPortalData]);

  // Sync HTML lang & dir attributes (Somali/English LTR, Arabic RTL) and persist
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('ceerigaabo_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync Dark/Light mode on <html> and persist
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('ceerigaabo_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyService = (category: ApplicationCategory) => {
    setSelectedAppCategory(category);
    navigateTo('services');
  };

  if (loading || !portalData) {
    return (
      <div className="min-h-screen bg-[#0B1F3A] text-white flex flex-col items-center justify-center gap-4 p-6">
        <BrandMark size="lg" className="animate-pulse" />
        <div className="text-center space-y-1">
          <p className="font-bold tracking-wide text-lg">
            DAWLADDA HOOSE EE DEGMADA CEERIGAABO
          </p>
          <p className="text-xs text-[#D4AF37]">
            Ceerigaabo Municipal Government · Somaliland
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <SiteHeader
        currentPage={currentPage}
        onNavigate={navigateTo}
        lang={lang}
        onLanguageChange={setLang}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        settings={portalData.settings}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <div key={currentPage} className="animate-page-enter">
          {currentPage === 'home' && (
            <HomePage
              lang={lang}
              data={portalData}
              onNavigate={navigateTo}
              onApplyService={handleApplyService}
            />
          )}

          {currentPage === 'municipality' && (
            <MunicipalityPage
              lang={lang}
              mayor={portalData.mayor}
              departments={portalData.departments}
            />
          )}

          {currentPage === 'services' && (
            <ServicesPage
              lang={lang}
              services={portalData.services}
              initialCategory={selectedAppCategory}
            />
          )}

          {currentPage === 'projects' && (
            <ProjectsPage
              lang={lang}
              projects={portalData.projects}
              settings={portalData.settings}
              onApplyBusinessLicense={() => handleApplyService('business_license')}
            />
          )}

          {currentPage === 'news' && (
            <NewsAndGalleryPage
              lang={lang}
              news={portalData.news}
              gallery={portalData.gallery}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage lang={lang} settings={portalData.settings} />
          )}

          {currentPage === 'contact' && (
            <ContactPage lang={lang} settings={portalData.settings} />
          )}

          {currentPage === 'admin' && (
            <AdminDashboardPage
              lang={lang}
              portalData={portalData}
              onRefreshPortal={fetchPortalData}
            />
          )}
        </div>
      </main>

      <SiteFooter
        lang={lang}
        settings={portalData.settings}
        onNavigate={navigateTo}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        onNavigate={navigateTo}
      />
    </div>
  );
}
