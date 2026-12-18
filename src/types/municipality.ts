export type Language = 'so' | 'en' | 'ar';

export interface LocalizedText {
  so: string;
  en: string;
  ar: string;
}

export type ApplicationCategory =
  | 'business_license'
  | 'business_registration'
  | 'building_permit'
  | 'land_property'
  | 'waste_collection'
  | 'public_complaint'
  | 'general_inquiry';

export type ApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected';

export type AdminRole = 'super_admin' | 'editor' | 'reviewer';

export interface MunicipalApplication {
  id: string;
  referenceNumber: string;
  applicantName: string;
  phone: string;
  email: string;
  category: ApplicationCategory;
  description: string;
  attachmentUrl?: string;
  attachmentName?: string;
  status: ApplicationStatus;
  adminNotes: string;
  submittedAt: string;
  updatedAt: string;
}

export type NewsCategory =
  | 'news'
  | 'announcement'
  | 'notice'
  | 'event'
  | 'community'
  | 'update';

export interface NewsItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  category: NewsCategory;
  publishedAt: string;
  imageUrl: string;
  isPinnedAnnouncement: boolean;
  author: string;
}

export type ProjectCategory =
  | 'road_construction'
  | 'road_maintenance'
  | 'public_infrastructure'
  | 'urban_development'
  | 'market_improvements'
  | 'sanitation_projects';

export type ProjectStatus = 'planned' | 'in_progress' | 'under_review' | 'completed';

export interface DevelopmentProject {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: ProjectCategory;
  location: LocalizedText;
  status: ProjectStatus;
  startDate: string;
  completionDate: string;
  photos: string[];
}

export interface MunicipalService {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: string;
  iconName: string;
  applicationCategory: ApplicationCategory;
  requirements: LocalizedText[];
}

export interface Department {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  responsibilities: LocalizedText[];
  services: LocalizedText[];
  phone: string;
  email: string;
  officeHours: LocalizedText;
}

export type GalleryCategory =
  | 'city'
  | 'leadership'
  | 'events'
  | 'markets'
  | 'projects'
  | 'community';

export interface GalleryItem {
  id: string;
  mediaType: 'photo' | 'video';
  url: string;
  thumbnailUrl?: string;
  category: GalleryCategory;
  caption: LocalizedText;
  date: string;
}

export interface MayorStatement {
  id: string;
  date: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface MayorProfile {
  fullName: string;
  title: LocalizedText;
  portraitUrl: string;
  welcomeMessage: LocalizedText;
  vision: LocalizedText;
  mission: LocalizedText;
  priorities: LocalizedText[];
  statements: MayorStatement[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'replied';
  adminReply: string;
  createdAt: string;
}

export interface SiteSettings {
  officialNameSo: string;
  officialNameEn: string;
  officialNameAr: string;
  logoUrl: string;
  heroBackgroundUrl: string;
  marketPhotoUrl: string;
  officialsEventPhotoUrl: string;
  roadConstructionPhotoUrl: string;
  phone: string;
  email: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  facebookUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  latitude: number;
  longitude: number;
}

export interface AdminUserPublic {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

export interface PublicPortalData {
  settings: SiteSettings;
  mayor: MayorProfile;
  departments: Department[];
  services: MunicipalService[];
  news: NewsItem[];
  projects: DevelopmentProject[];
  gallery: GalleryItem[];
}
