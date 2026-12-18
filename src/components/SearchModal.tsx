import React, { useEffect, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  Department,
  DevelopmentProject,
  Language,
  MunicipalService,
  NewsItem,
} from '../types/municipality';
import type { PageRoute } from './SiteHeader';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

interface SearchResults {
  services: MunicipalService[];
  news: NewsItem[];
  projects: DevelopmentProject[];
  departments: Department[];
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, lang, onNavigate }) => {
  const t = UI_STRINGS[lang];
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = (await res.json()) as SearchResults;
          setResults(data);
        }
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const totalCount = results
    ? results.services.length + results.news.length + results.projects.length + results.departments.length
    : 0;

  const jumpTo = (page: PageRoute) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-16 px-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-sm sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Search"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {loading && (
            <p className="text-sm text-slate-500 py-4 text-center">Searching...</p>
          )}
          {!loading && results && totalCount === 0 && (
            <p className="text-sm text-slate-500 py-6 text-center">{t.search.noResults}</p>
          )}
          {!loading && results && totalCount > 0 && (
            <div className="space-y-4">
              {results.services.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {t.nav.services}
                  </h4>
                  <div className="space-y-1.5">
                    {results.services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpTo('services')}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-start transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {pickText(s.title, lang)}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {pickText(s.description, lang)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0E6B3A] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.departments.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {t.departments.sectionTitle}
                  </h4>
                  <div className="space-y-1.5">
                    {results.departments.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => jumpTo('municipality')}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-start transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {pickText(d.name, lang)}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {pickText(d.description, lang)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0E6B3A] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.projects.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {t.nav.projects}
                  </h4>
                  <div className="space-y-1.5">
                    {results.projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => jumpTo('projects')}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-start transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {pickText(p.title, lang)}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {pickText(p.location, lang)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0E6B3A] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.news.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {t.nav.news}
                  </h4>
                  <div className="space-y-1.5">
                    {results.news.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => jumpTo('news')}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-start transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {pickText(n.title, lang)}
                          </p>
                          <p className="text-xs text-slate-500">{n.publishedAt}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0E6B3A] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
