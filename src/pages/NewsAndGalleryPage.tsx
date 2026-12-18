import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Megaphone,
  Play,
  X,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  GalleryCategory,
  GalleryItem,
  Language,
  NewsCategory,
  NewsItem,
} from '../types/municipality';

interface NewsAndGalleryPageProps {
  lang: Language;
  news: NewsItem[];
  gallery: GalleryItem[];
}

const NEWS_CATS: NewsCategory[] = [
  'news',
  'announcement',
  'notice',
  'event',
  'community',
  'update',
];

const GALLERY_CATS: GalleryCategory[] = [
  'city',
  'leadership',
  'events',
  'markets',
  'projects',
  'community',
];

export const NewsAndGalleryPage: React.FC<NewsAndGalleryPageProps> = ({
  lang,
  news,
  gallery,
}) => {
  const t = UI_STRINGS[lang];
  const [newsFilter, setNewsFilter] = useState<'all' | NewsCategory>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const [galleryFilter, setGalleryFilter] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredNews =
    newsFilter === 'all' ? news : news.filter((n) => n.category === newsFilter);
  const pinnedAnnouncements = news.filter((n) => n.isPinnedAnnouncement);

  const leadArticle = filteredNews[0];
  const remainingArticles = filteredNews.slice(1);

  const filteredGallery =
    galleryFilter === 'all'
      ? gallery
      : gallery.filter((g) => g.category === galleryFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  if (selectedArticle) {
    return (
      <div>
        <PageBanner
          kicker={t.newsCategories[selectedArticle.category]}
          title={pickText(selectedArticle.title, lang)}
          subtitle={`${selectedArticle.publishedAt} · ${selectedArticle.author}`}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.news.backToNews}</span>
          </button>

          <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={selectedArticle.imageUrl}
                alt={pickText(selectedArticle.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                  {t.newsCategories[selectedArticle.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {t.news.publishedOn} {selectedArticle.publishedAt}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.news.byAuthor}: {selectedArticle.author}
                </span>
              </div>

              <p className="text-lg sm:text-xl font-serif text-slate-700 dark:text-slate-200 leading-relaxed border-b border-slate-200 dark:border-slate-800 pb-6">
                {pickText(selectedArticle.summary, lang)}
              </p>

              <div className="space-y-4 text-base text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {pickText(selectedArticle.content, lang)}
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        kicker={t.brandSubtitle}
        title={t.news.sectionTitle}
        subtitle={t.news.sectionSubtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
        {/* Municipal News & Official Announcements */}
        <section className="space-y-8">
          {/* Pinned Official Announcements Strip */}
          {pinnedAnnouncements.length > 0 && (
            <div className="bg-gradient-to-br from-[#091A32] to-[#0F2744] text-white rounded-2xl p-6 sm:p-7 space-y-4 border border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                <Megaphone className="w-4 h-4" />
                <span>{t.news.pinnedLabel}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pinnedAnnouncements.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedArticle(item)}
                    className="group text-start p-4 rounded-xl bg-white/8 hover:bg-white/14 border border-white/10 transition-all duration-200 hover:-translate-y-0.5 space-y-1.5 cursor-pointer"
                  >
                    <p className="text-xs font-mono tabular-nums text-slate-300">
                      {item.publishedAt}
                    </p>
                    <h2 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-[#D4AF37] transition-colors">
                      {pickText(item.title, lang)}
                    </h2>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Segmented News Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setNewsFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                newsFilter === 'all'
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
              }`}
            >
              {t.news.allNews}
            </button>
            {NEWS_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNewsFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  newsFilter === cat
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                }`}
              >
                {t.newsCategories[cat]}
              </button>
            ))}
          </div>

          {/* Featured Lead Article */}
          {leadArticle && (
            <article className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs transition-all duration-200 hover:border-[#0E6B3A]/60">
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={leadArticle.imageUrl}
                  alt={pickText(leadArticle.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400 uppercase tracking-wider">
                      {t.newsCategories[leadArticle.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadArticle.publishedAt}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#0B1F3A] dark:text-white leading-snug tracking-tight">
                    {pickText(leadArticle.title, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(leadArticle.summary, lang)}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(leadArticle)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    <span>{t.news.readMore}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Remaining News Cards Grid */}
          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingArticles.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60"
                >
                  <div>
                    <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={pickText(item.title, lang)}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                          {t.newsCategories[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.publishedAt}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0B1F3A] dark:text-white leading-snug">
                        {pickText(item.title, lang)}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {pickText(item.summary, lang)}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(item)}
                      className="text-sm font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      {t.news.readMore}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Photo & Video Gallery */}
        <section className="space-y-8 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0E6B3A] dark:text-emerald-400">
                {t.brandTitle}
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] dark:text-white tracking-tight">
              {t.gallery.sectionTitle}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {t.gallery.sectionSubtitle}
            </p>
          </div>

          {/* Segmented Gallery Category Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setGalleryFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                galleryFilter === 'all'
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
              }`}
            >
              {t.gallery.allMedia}
            </button>
            {GALLERY_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  galleryFilter === cat
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                }`}
              >
                {t.gallery.categories[cat]}
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((media, idx) => (
              <button
                key={media.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-start bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E6B3A]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B3A]"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {media.mediaType === 'video' ? (
                    <div className="w-full h-full flex items-center justify-center bg-[#0B1F3A] text-white relative">
                      {media.thumbnailUrl ? (
                        <img
                          src={media.thumbnailUrl}
                          alt={pickText(media.caption, lang)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-70"
                        />
                      ) : null}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="p-3.5 rounded-full bg-[#0E6B3A] text-white shadow-lg">
                          <Play className="w-6 h-6" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={media.url}
                      alt={pickText(media.caption, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <ImageIcon className="w-3.5 h-3.5 text-[#0E6B3A] dark:text-emerald-400" />
                    <span className="font-semibold text-[#0E6B3A] dark:text-emerald-400">
                      {t.gallery.categories[media.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{media.date}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-2">
                    {pickText(media.caption, lang)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Accessible Lightbox Modal */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Lightbox"
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {filteredGallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                  )
                }
                aria-label="Previous"
                className="absolute left-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="max-w-4xl w-full space-y-4">
              <div className="bg-black rounded-2xl overflow-hidden max-h-[75vh] flex items-center justify-center border border-white/10">
                {filteredGallery[lightboxIndex].mediaType === 'video' ? (
                  <video
                    src={filteredGallery[lightboxIndex].url}
                    controls
                    autoPlay
                    className="max-h-[75vh] w-full"
                  />
                ) : (
                  <img
                    src={filteredGallery[lightboxIndex].url}
                    alt={pickText(filteredGallery[lightboxIndex].caption, lang)}
                    referrerPolicy="no-referrer"
                    className="max-h-[75vh] w-auto object-contain"
                  />
                )}
              </div>
              <div className="text-center text-white space-y-1">
                <p className="text-sm sm:text-base font-medium">
                  {pickText(filteredGallery[lightboxIndex].caption, lang)}
                </p>
                <p className="text-xs text-slate-400">
                  {t.gallery.categories[filteredGallery[lightboxIndex].category]} ·{' '}
                  {filteredGallery[lightboxIndex].date}
                </p>
              </div>
            </div>

            {filteredGallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                }
                aria-label="Next"
                className="absolute right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
