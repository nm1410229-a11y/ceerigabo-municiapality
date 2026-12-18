import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Newspaper,
  Plus,
  Settings,
  Shield,
  Trash2,
  Upload,
  Users,
  XCircle,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { UI_STRINGS, pickText } from '../i18n/translations';
import type {
  AdminRole,
  AdminUserPublic,
  ApplicationStatus,
  ContactSubmission,
  GalleryCategory,
  Language,
  MunicipalApplication,
  NewsCategory,
  ProjectCategory,
  ProjectStatus,
  PublicPortalData,
} from '../types/municipality';

interface AdminDashboardPageProps {
  lang: Language;
  portalData: PublicPortalData;
  onRefreshPortal: () => Promise<void>;
}

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
}

interface OverviewStats {
  totalApplications: number;
  pendingApplications: number;
  approvedApplications: number;
  rejectedApplications: number;
  publishedNews: number;
  activeProjects: number;
  unreadMessages: number;
}

type AdminTab =
  | 'overview'
  | 'applications'
  | 'news'
  | 'projects'
  | 'gallery'
  | 'settings'
  | 'messages'
  | 'users';

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  lang,
  portalData,
  onRefreshPortal,
}) => {
  const t = UI_STRINGS[lang];
  const [token, setToken] = useState<string>('');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authStatus, setAuthStatus] = useState<{
    hasAdminUsers: boolean;
    envPasscodeConfigured: boolean;
  } | null>(null);

  // Login / Bootstrap state
  const [authMode, setAuthMode] = useState<'password' | 'passcode'>('password');
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginPasscode, setLoginPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Admin workspace state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [applications, setApplications] = useState<MunicipalApplication[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [staffUsers, setStaffUsers] = useState<AdminUserPublic[]>([]);
  const [statusMessage, setStatusMessage] = useState('');

  // News composer state
  const [newsTitleSo, setNewsTitleSo] = useState('');
  const [newsTitleEn, setNewsTitleEn] = useState('');
  const [newsTitleAr, setNewsTitleAr] = useState('');
  const [newsSummaryEn, setNewsSummaryEn] = useState('');
  const [newsContentEn, setNewsContentEn] = useState('');
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('news');
  const [newsImageUrl, setNewsImageUrl] = useState(portalData.settings.officialsEventPhotoUrl);
  const [newsPinned, setNewsPinned] = useState(false);

  // Project composer state
  const [projTitleSo, setProjTitleSo] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projDescEn, setProjDescEn] = useState('');
  const [projLocationEn, setProjLocationEn] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('road_construction');
  const [projStatus, setProjStatus] = useState<ProjectStatus>('in_progress');
  const [projStartDate, setProjStartDate] = useState('2026-12-01');
  const [projEndDate, setProjEndDate] = useState('Editable in Admin Dashboard');
  const [projPhotoUrl, setProjPhotoUrl] = useState(portalData.settings.roadConstructionPhotoUrl);

  // Gallery composer state
  const [galMediaType, setGalMediaType] = useState<'photo' | 'video'>('photo');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('city');
  const [galUrl, setGalUrl] = useState('');
  const [galCaptionEn, setGalCaptionEn] = useState('');

  // Settings & Mayor form state
  const [mayorName, setMayorName] = useState(portalData.mayor.fullName);
  const [mayorPortrait, setMayorPortrait] = useState(portalData.mayor.portraitUrl);
  const [mayorWelcomeSo, setMayorWelcomeSo] = useState(portalData.mayor.welcomeMessage.so);
  const [mayorWelcomeEn, setMayorWelcomeEn] = useState(portalData.mayor.welcomeMessage.en);
  const [siteLogoUrl, setSiteLogoUrl] = useState(portalData.settings.logoUrl);
  const [siteHeroUrl, setSiteHeroUrl] = useState(portalData.settings.heroBackgroundUrl);
  const [sitePhone, setSitePhone] = useState(portalData.settings.phone);
  const [siteEmail, setSiteEmail] = useState(portalData.settings.email);
  const [siteAddressEn, setSiteAddressEn] = useState(portalData.settings.address.en);
  const [siteHoursEn, setSiteHoursEn] = useState(portalData.settings.workingHours.en);

  // Staff user creation
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffPassword, setNewStaffPassword] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<AdminRole>('reviewer');

  useEffect(() => {
    fetch('/api/auth/status')
      .then((r) => r.json())
      .then((data) => {
        setAuthStatus(data);
        if (data.envPasscodeConfigured && !data.hasAdminUsers) {
          setAuthMode('passcode');
        }
      })
      .catch(() => {});
  }, []);

  const authHeaders = useCallback(
    () => ({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    }),
    [token]
  );

  const loadAdminData = useCallback(
    async (sessionToken: string, role: AdminRole) => {
      const hdrs = { Authorization: `Bearer ${sessionToken}` };
      const [ovRes, appRes, msgRes] = await Promise.all([
        fetch('/api/admin/overview', { headers: hdrs }),
        fetch('/api/admin/applications', { headers: hdrs }),
        fetch('/api/admin/contacts', { headers: hdrs }),
      ]);
      if (ovRes.ok) setOverview(await ovRes.json());
      if (appRes.ok) {
        const d = await appRes.json();
        setApplications(d.applications || []);
      }
      if (msgRes.ok) {
        const d = await msgRes.json();
        setContacts(d.contacts || []);
      }
      if (role === 'super_admin') {
        const uRes = await fetch('/api/admin/users', { headers: hdrs });
        if (uRes.ok) {
          const d = await uRes.json();
          setStaffUsers(d.users || []);
        }
      }
    },
    []
  );

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: loginName,
          email: loginEmail,
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Could not claim admin account.');
      } else {
        setToken(data.token);
        setUser(data.user);
        setAuthStatus({ hasAdminUsers: true, envPasscodeConfigured: false });
        await loadAdminData(data.token, data.user.role);
      }
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const payload =
        authMode === 'passcode'
          ? { passcode: loginPasscode }
          : { email: loginEmail, password: loginPassword };
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid credentials.');
      } else {
        setToken(data.token);
        setUser(data.user);
        await loadAdminData(data.token, data.user.role);
      }
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUploadImage = async (
    file: File,
    onDone: (url: string) => void
  ) => {
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    const data = await res.json();
    if (res.ok && data.url) {
      onDone(data.url);
      setStatusMessage('Image uploaded successfully.');
    } else {
      setStatusMessage(data.error || 'Upload failed.');
    }
  };

  const [appNotesDraft, setAppNotesDraft] = useState<Record<string, string>>({});

  const updateApplicationStatus = async (
    id: string,
    status: ApplicationStatus
  ) => {
    const adminNotes = appNotesDraft[id] ?? '';
    const res = await fetch(`/api/admin/applications/${id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status, adminNotes }),
    });
    if (res.ok && user) {
      setStatusMessage('Application status updated.');
      await loadAdminData(token, user.role);
    }
  };

  const handleCreateNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/news', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        title: {
          so: newsTitleSo || newsTitleEn,
          en: newsTitleEn || newsTitleSo,
          ar: newsTitleAr || newsTitleEn || newsTitleSo,
        },
        summary: {
          so: newsSummaryEn,
          en: newsSummaryEn,
          ar: newsSummaryEn,
        },
        content: {
          so: newsContentEn || newsSummaryEn,
          en: newsContentEn || newsSummaryEn,
          ar: newsContentEn || newsSummaryEn,
        },
        category: newsCategory,
        imageUrl: newsImageUrl,
        isPinnedAnnouncement: newsPinned,
        author: user?.name || 'Municipal Desk',
      }),
    });
    if (res.ok && user) {
      setNewsTitleSo('');
      setNewsTitleEn('');
      setNewsTitleAr('');
      setNewsSummaryEn('');
      setNewsContentEn('');
      setStatusMessage('News article published.');
      await onRefreshPortal();
      await loadAdminData(token, user.role);
    }
  };

  const handleDeleteNews = async (id: string) => {
    const res = await fetch(`/api/admin/news/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok && user) {
      await onRefreshPortal();
      await loadAdminData(token, user.role);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        title: {
          so: projTitleSo || projTitleEn,
          en: projTitleEn || projTitleSo,
          ar: projTitleEn || projTitleSo,
        },
        description: { so: projDescEn, en: projDescEn, ar: projDescEn },
        location: { so: projLocationEn, en: projLocationEn, ar: projLocationEn },
        category: projCategory,
        status: projStatus,
        startDate: projStartDate,
        completionDate: projEndDate,
        photos: [projPhotoUrl],
      }),
    });
    if (res.ok && user) {
      setProjTitleSo('');
      setProjTitleEn('');
      setProjDescEn('');
      setProjLocationEn('');
      setStatusMessage('Development project saved.');
      await onRefreshPortal();
      await loadAdminData(token, user.role);
    }
  };

  const handleCycleProjectStatus = async (id: string, nextStatus: ProjectStatus) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      await onRefreshPortal();
      setStatusMessage('Project status updated.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok && user) {
      await onRefreshPortal();
      await loadAdminData(token, user.role);
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        mediaType: galMediaType,
        category: galCategory,
        url: galUrl,
        caption: { so: galCaptionEn, en: galCaptionEn, ar: galCaptionEn },
      }),
    });
    if (res.ok) {
      setGalUrl('');
      setGalCaptionEn('');
      setStatusMessage('Media added to gallery.');
      await onRefreshPortal();
    }
  };

  const handleDeleteGallery = async (id: string) => {
    const res = await fetch(`/api/admin/gallery/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      await onRefreshPortal();
    }
  };

  const handleSaveSettingsAndMayor = async (e: React.FormEvent) => {
    e.preventDefault();
    const [sRes, mRes] = await Promise.all([
      fetch('/api/admin/settings', {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({
          logoUrl: siteLogoUrl,
          heroBackgroundUrl: siteHeroUrl,
          phone: sitePhone,
          email: siteEmail,
          address: {
            ...portalData.settings.address,
            en: siteAddressEn,
          },
          workingHours: {
            ...portalData.settings.workingHours,
            en: siteHoursEn,
          },
        }),
      }),
      fetch('/api/admin/mayor', {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({
          fullName: mayorName,
          portraitUrl: mayorPortrait,
          welcomeMessage: {
            ...portalData.mayor.welcomeMessage,
            so: mayorWelcomeSo,
            en: mayorWelcomeEn,
          },
        }),
      }),
    ]);

    if (sRes.ok && mRes.ok) {
      setStatusMessage('Website branding, contact settings, and Mayor profile updated.');
      await onRefreshPortal();
    }
  };

  const handleCreateStaffUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        name: newStaffName,
        email: newStaffEmail,
        password: newStaffPassword,
        role: newStaffRole,
      }),
    });
    const data = await res.json();
    if (res.ok && user) {
      setNewStaffName('');
      setNewStaffEmail('');
      setNewStaffPassword('');
      setStatusMessage('Staff account created.');
      await loadAdminData(token, user.role);
    } else {
      setStatusMessage(data.error || 'Failed to add user.');
    }
  };

  const handleDeleteUser = async (id: string) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok && user) {
      await loadAdminData(token, user.role);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E6B3A]';

  // Unauthenticated View (Bootstrap First-Run Setup or Login)
  if (!token || !user) {
    const showBootstrap =
      authStatus !== null && !authStatus.hasAdminUsers && !authStatus.envPasscodeConfigured;

    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandMark logoUrl={portalData.settings.logoUrl} size="lg" />
            <div className="space-y-1">
              <span className="h-[2px] w-8 bg-[#D4AF37] block mx-auto" aria-hidden="true" />
              <h1 className="text-xl font-extrabold text-[#0B1F3A] dark:text-white pt-1">
                {t.admin.title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {showBootstrap
                  ? 'Create the initial Super Administrator account for Ceerigaabo Municipality.'
                  : 'Authorized municipal staff sign-in.'}
              </p>
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300">
              {authError}
            </div>
          )}

          {showBootstrap ? (
            <form onSubmit={handleBootstrap} className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Official Email
                </span>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Password (minimum 8 characters)
                </span>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className={inputClass}
                />
              </label>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                {authLoading ? 'Creating Account...' : 'Create Super Admin Account'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              {authStatus?.envPasscodeConfigured && (
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setAuthMode('password')}
                    className={`py-2 rounded-lg cursor-pointer transition-colors ${
                      authMode === 'password'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500'
                    }`}
                  >
                    Staff Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('passcode')}
                    className={`py-2 rounded-lg cursor-pointer transition-colors ${
                      authMode === 'passcode'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500'
                    }`}
                  >
                    Admin Passcode
                  </button>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {authMode === 'passcode' ? (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Administrative Passcode
                    </span>
                    <input
                      type="password"
                      required
                      value={loginPasscode}
                      onChange={(e) => setLoginPasscode(e.target.value)}
                      className={inputClass}
                    />
                  </label>
                ) : (
                  <>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Email Address
                      </span>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className={inputClass}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Password
                      </span>
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className={inputClass}
                      />
                    </label>
                  </>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132F54] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  <span>{authLoading ? 'Signing in...' : 'Sign In'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; roles?: AdminRole[] }[] = [
    { id: 'overview', label: t.admin.overview, icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'applications', label: t.admin.applications, icon: <FileText className="w-4 h-4" /> },
    { id: 'news', label: t.admin.news, icon: <Newspaper className="w-4 h-4" /> },
    { id: 'projects', label: t.admin.projects, icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'gallery', label: t.admin.gallery, icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'settings', label: t.admin.settings, icon: <Settings className="w-4 h-4" /> },
    { id: 'messages', label: t.admin.messages, icon: <Mail className="w-4 h-4" /> },
    { id: 'users', label: t.admin.users, icon: <Users className="w-4 h-4" />, roles: ['super_admin'] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Top Admin Header */}
      <div className="bg-gradient-to-r from-[#091A32] via-[#0F2744] to-[#0E6B3A]/90 text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 border border-white/10 shadow-xs">
        <div className="flex items-center gap-3.5">
          <BrandMark logoUrl={portalData.settings.logoUrl} size="md" />
          <div>
            <h1 className="font-extrabold text-lg text-white">{t.admin.title}</h1>
            <p className="text-xs text-slate-300">
              {user.name} ·{' '}
              <span className="text-[#D4AF37] font-semibold uppercase tracking-wider">
                {user.role.replace('_', ' ')}
              </span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setToken('');
            setUser(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.admin.signOut}</span>
        </button>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-200 flex items-center justify-between">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage('')}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Segmented Navigation Tabs */}
      <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {tabs
          .filter((tab) => !tab.roles || tab.roles.includes(user.role))
          .map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#0E6B3A] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
      </div>

      {/* Overview Stats */}
      {activeTab === 'overview' && overview && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Applications', val: overview.totalApplications },
            { label: 'Pending Review', val: overview.pendingApplications },
            { label: 'Approved', val: overview.approvedApplications },
            { label: 'Rejected', val: overview.rejectedApplications },
            { label: 'Published News', val: overview.publishedNews },
            { label: 'Active Projects', val: overview.activeProjects },
            { label: 'Unread Messages', val: overview.unreadMessages },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <span className="font-mono tabular-nums text-[11px] text-[#0E6B3A] dark:text-emerald-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-3xl font-extrabold font-mono tabular-nums text-[#0B1F3A] dark:text-white">
                {stat.val}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Applications Management */}
      {activeTab === 'applications' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-extrabold text-lg text-[#0B1F3A] dark:text-white">
              Citizen Applications & Complaints
            </h2>
          </div>
          {applications.length === 0 ? (
            <p className="p-10 text-center text-sm text-slate-500">
              No citizen applications submitted yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {applications.map((app) => (
                <div key={app.id} className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#0E6B3A] dark:text-emerald-400">
                        {app.referenceNumber}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white">
                        {app.applicantName} · {t.categories[app.category]}
                      </h3>
                      <p className="text-xs text-slate-500" dir="ltr">
                        {app.phone} · {app.email}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#0B1F3A] dark:text-emerald-400">
                      {t.appStatuses[app.status]}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {app.description}
                  </p>
                  {app.attachmentUrl && (
                    <a
                      href={app.attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6B3A] dark:text-emerald-400 hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Supporting Document: {app.attachmentName || 'View File'}</span>
                    </a>
                  )}
                  <div className="pt-2 space-y-2.5">
                    <input
                      type="text"
                      value={appNotesDraft[app.id] ?? app.adminNotes ?? ''}
                      onChange={(e) =>
                        setAppNotesDraft((prev) => ({ ...prev, [app.id]: e.target.value }))
                      }
                      placeholder="Official response note for applicant..."
                      className={inputClass}
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => updateApplicationStatus(app.id, 'under_review')}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Under Review
                      </button>
                      <button
                        type="button"
                        onClick={() => updateApplicationStatus(app.id, 'approved')}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-xs font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateApplicationStatus(app.id, 'rejected')}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* News Management */}
      {activeTab === 'news' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateNews}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs"
          >
            <h2 className="font-extrabold text-lg text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#0E6B3A]" />
              <span>Publish News / Announcement</span>
            </h2>
            <input
              type="text"
              placeholder="Title (Somali)"
              value={newsTitleSo}
              onChange={(e) => setNewsTitleSo(e.target.value)}
              className={inputClass}
            />
            <input
              type="text"
              required
              placeholder="Title (English) *"
              value={newsTitleEn}
              onChange={(e) => setNewsTitleEn(e.target.value)}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Title (Arabic)"
              dir="rtl"
              value={newsTitleAr}
              onChange={(e) => setNewsTitleAr(e.target.value)}
              className={inputClass}
            />
            <select
              value={newsCategory}
              onChange={(e) => setNewsCategory(e.target.value as NewsCategory)}
              className={inputClass}
            >
              <option value="news">News</option>
              <option value="announcement">Official Announcement</option>
              <option value="notice">Public Notice</option>
              <option value="event">Government Event</option>
              <option value="community">Community Activity</option>
              <option value="update">Municipal Update</option>
            </select>
            <textarea
              required
              rows={2}
              placeholder="Summary *"
              value={newsSummaryEn}
              onChange={(e) => setNewsSummaryEn(e.target.value)}
              className={inputClass}
            />
            <textarea
              rows={3}
              placeholder="Full Article Content"
              value={newsContentEn}
              onChange={(e) => setNewsContentEn(e.target.value)}
              className={inputClass}
            />
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={newsPinned}
                onChange={(e) => setNewsPinned(e.target.checked)}
              />
              <span>Pin as Official Announcement</span>
            </label>
            <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
              <Upload className="w-4 h-4 text-[#0E6B3A]" />
              <span>Upload Cover Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadImage(f, setNewsImageUrl);
                }}
                className="sr-only"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Publish Article
            </button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 shadow-xs">
            {portalData.news.map((n) => (
              <div key={n.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {n.publishedAt} · {t.newsCategories[n.category]}
                  </p>
                  <p className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                    {pickText(n.title, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteNews(n.id)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects Management */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateProject}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs"
          >
            <h2 className="font-extrabold text-lg text-[#0B1F3A] dark:text-white">
              Add Development Project
            </h2>
            <input
              type="text"
              placeholder="Project Title (Somali)"
              value={projTitleSo}
              onChange={(e) => setProjTitleSo(e.target.value)}
              className={inputClass}
            />
            <input
              type="text"
              required
              placeholder="Project Title (English) *"
              value={projTitleEn}
              onChange={(e) => setProjTitleEn(e.target.value)}
              className={inputClass}
            />
            <input
              type="text"
              required
              placeholder="Location *"
              value={projLocationEn}
              onChange={(e) => setProjLocationEn(e.target.value)}
              className={inputClass}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={projCategory}
                onChange={(e) => setProjCategory(e.target.value as ProjectCategory)}
                className={inputClass}
              >
                <option value="road_construction">Road Construction</option>
                <option value="road_maintenance">Road Maintenance</option>
                <option value="public_infrastructure">Public Infrastructure</option>
                <option value="urban_development">Urban Development</option>
                <option value="market_improvements">Market Improvements</option>
                <option value="sanitation_projects">Sanitation Projects</option>
              </select>
              <select
                value={projStatus}
                onChange={(e) => setProjStatus(e.target.value as ProjectStatus)}
                className={inputClass}
              >
                <option value="planned">Planned</option>
                <option value="in_progress">In Progress</option>
                <option value="under_review">Under Review</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={projStartDate}
                onChange={(e) => setProjStartDate(e.target.value)}
                placeholder="Start Date"
                className={inputClass}
              />
              <input
                type="text"
                value={projEndDate}
                onChange={(e) => setProjEndDate(e.target.value)}
                placeholder="Completion Date"
                className={inputClass}
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="Project Description *"
              value={projDescEn}
              onChange={(e) => setProjDescEn(e.target.value)}
              className={inputClass}
            />
            <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
              <Upload className="w-4 h-4 text-[#0E6B3A]" />
              <span>Upload Project Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadImage(f, setProjPhotoUrl);
                }}
                className="sr-only"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Add Project
            </button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 shadow-xs">
            {portalData.projects.map((p) => (
              <div key={p.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-bold text-sm text-slate-900 dark:text-white">
                    {pickText(p.title, lang)}
                  </p>
                  <p className="text-xs text-slate-500">{pickText(p.location, lang)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={p.status}
                    onChange={(e) =>
                      handleCycleProjectStatus(p.id, e.target.value as ProjectStatus)
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="planned">Planned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="under_review">Under Review</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gallery Management */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddGallery}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs"
          >
            <h2 className="font-extrabold text-lg text-[#0B1F3A] dark:text-white">
              Add Gallery Photo / Video
            </h2>
            <select
              value={galMediaType}
              onChange={(e) => setGalMediaType(e.target.value as 'photo' | 'video')}
              className={inputClass}
            >
              <option value="photo">Photograph</option>
              <option value="video">Video URL</option>
            </select>
            <select
              value={galCategory}
              onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
              className={inputClass}
            >
              <option value="city">Ceerigaabo City</option>
              <option value="leadership">Municipal Leadership</option>
              <option value="events">Official Events</option>
              <option value="markets">Local Markets</option>
              <option value="projects">Development Projects</option>
              <option value="community">Community Activities</option>
            </select>
            {galMediaType === 'photo' ? (
              <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
                <Upload className="w-4 h-4 text-[#0E6B3A]" />
                <span>{galUrl ? 'Photo Uploaded' : 'Upload Photograph'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUploadImage(f, setGalUrl);
                  }}
                  className="sr-only"
                />
              </label>
            ) : (
              <input
                type="url"
                required
                placeholder="Video URL (MP4)"
                value={galUrl}
                onChange={(e) => setGalUrl(e.target.value)}
                className={inputClass}
              />
            )}
            <input
              type="text"
              required
              placeholder="Caption *"
              value={galCaptionEn}
              onChange={(e) => setGalCaptionEn(e.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              disabled={!galUrl}
              className="w-full py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Add to Gallery
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {portalData.gallery.map((g) => (
              <div
                key={g.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800">
                  <img
                    src={g.url}
                    alt={pickText(g.caption, lang)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium truncate">{pickText(g.caption, lang)}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteGallery(g.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Site Settings & Mayor Profile */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettingsAndMayor}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs"
        >
          <h2 className="font-extrabold text-xl text-[#0B1F3A] dark:text-white">
            Official Branding, Mayor Profile & Contact Settings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#0E6B3A] dark:text-emerald-400">
                Mayor’s Office Details
              </h3>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Mayor’s Full Name</span>
                <input
                  type="text"
                  value={mayorName}
                  onChange={(e) => setMayorName(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Welcome Message (Somali)</span>
                <textarea
                  rows={3}
                  value={mayorWelcomeSo}
                  onChange={(e) => setMayorWelcomeSo(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Welcome Message (English)</span>
                <textarea
                  rows={3}
                  value={mayorWelcomeEn}
                  onChange={(e) => setMayorWelcomeEn(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
                <Upload className="w-4 h-4 text-[#0E6B3A]" />
                <span>Upload Official Mayor Portrait</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUploadImage(f, setMayorPortrait);
                  }}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#0E6B3A] dark:text-emerald-400">
                Municipal Contact & Official Photos
              </h3>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Official Telephone</span>
                <input
                  type="text"
                  dir="ltr"
                  value={sitePhone}
                  onChange={(e) => setSitePhone(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Official Email</span>
                <input
                  type="email"
                  dir="ltr"
                  value={siteEmail}
                  onChange={(e) => setSiteEmail(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Office Address</span>
                <input
                  type="text"
                  value={siteAddressEn}
                  onChange={(e) => setSiteAddressEn(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Working Hours</span>
                <input
                  type="text"
                  value={siteHoursEn}
                  onChange={(e) => setSiteHoursEn(e.target.value)}
                  className={inputClass}
                />
              </label>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
                  <Upload className="w-4 h-4 text-[#0E6B3A]" />
                  <span>Upload Municipal Logo</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUploadImage(f, setSiteLogoUrl);
                    }}
                    className="sr-only"
                  />
                </label>
                <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs cursor-pointer hover:border-[#0E6B3A]">
                  <Upload className="w-4 h-4 text-[#0E6B3A]" />
                  <span>Upload Hero Aerial Photo</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUploadImage(f, setSiteHeroUrl);
                    }}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold cursor-pointer transition-colors"
          >
            Save All Changes
          </button>
        </form>
      )}

      {/* Contact Messages */}
      {activeTab === 'messages' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 shadow-xs">
          <div className="p-6 font-extrabold text-lg text-[#0B1F3A] dark:text-white">
            Citizen Inquiries & Contact Messages
          </div>
          {contacts.length === 0 ? (
            <p className="p-10 text-center text-sm text-slate-500">
              No contact messages received yet.
            </p>
          ) : (
            contacts.map((c) => (
              <div key={c.id} className="p-6 space-y-2">
                <div className="flex justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {c.name} ({c.email})
                  </span>
                  <span className="uppercase font-mono">{c.status}</span>
                </div>
                <p className="font-bold text-sm text-[#0B1F3A] dark:text-white">{c.subject}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{c.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Staff & Role Management */}
      {activeTab === 'users' && user.role === 'super_admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateStaffUser}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs"
          >
            <h2 className="font-extrabold text-lg text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#0E6B3A]" />
              <span>Add Municipal Staff Account</span>
            </h2>
            <input
              type="text"
              required
              placeholder="Staff Full Name"
              value={newStaffName}
              onChange={(e) => setNewStaffName(e.target.value)}
              className={inputClass}
            />
            <input
              type="email"
              required
              dir="ltr"
              placeholder="Official Email"
              value={newStaffEmail}
              onChange={(e) => setNewStaffEmail(e.target.value)}
              className={inputClass}
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="Initial Password (8+ chars)"
              value={newStaffPassword}
              onChange={(e) => setNewStaffPassword(e.target.value)}
              className={inputClass}
            />
            <select
              value={newStaffRole}
              onChange={(e) => setNewStaffRole(e.target.value as AdminRole)}
              className={inputClass}
            >
              <option value="reviewer">Application Reviewer</option>
              <option value="editor">Content Editor</option>
              <option value="super_admin">Super Administrator</option>
            </select>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0E6B3A] hover:bg-[#0A532D] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Create Staff Account
            </button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 shadow-xs">
            {staffUsers.map((u) => (
              <div key={u.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">
                    {u.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {u.email} · <span className="uppercase">{u.role}</span>
                  </p>
                </div>
                {u.id !== user.id && (
                  <button
                    type="button"
                    onClick={() => handleDeleteUser(u.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
