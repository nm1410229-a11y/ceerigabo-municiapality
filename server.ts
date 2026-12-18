import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import multer from 'multer';
import {
  hashPassword,
  requireAuth,
  requireRole,
  signSessionToken,
  verifyPasscodeConstantTime,
  verifyPassword,
  type AuthenticatedRequest,
} from './server/auth.ts';
import { loadDb, persistDb } from './server/db.ts';
import type {
  AdminRole,
  ApplicationCategory,
  ApplicationStatus,
  NewsCategory,
  ProjectCategory,
  ProjectStatus,
} from './src/types/municipality.ts';

const PORT = Number(process.env.PORT) || 3000;
const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
};

const IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const DOC_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);

function createUploadMiddleware(allowedMimes: Set<string>, maxBytes: number) {
  return multer({
    storage: multer.diskStorage({
      destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
      filename: (_req, file, cb) => {
        const ext = MIME_TO_EXT[file.mimetype] || '';
        cb(null, `${crypto.randomUUID()}${ext}`);
      },
    }),
    limits: { fileSize: maxBytes },
    fileFilter: (_req, file, cb) => {
      if (!allowedMimes.has(file.mimetype)) {
        cb(new Error('Unsupported file type. Allowed: JPG, PNG, WEBP' + (allowedMimes.has('application/pdf') ? ', PDF' : '')));
        return;
      }
      cb(null, true);
    },
  });
}

const uploadDocument = createUploadMiddleware(DOC_MIME_TYPES, 5 * 1024 * 1024);
const uploadImage = createUploadMiddleware(IMAGE_MIME_TYPES, 8 * 1024 * 1024);

function isNonEmptyString(val: unknown, maxLen = 500): val is string {
  return typeof val === 'string' && val.trim().length > 0 && val.length <= maxLen;
}

function isValidEmail(val: unknown): val is string {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) && val.length <= 200;
}

function maskName(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .map((part) => (part.length <= 2 ? `${part[0] || ''}*` : `${part.slice(0, 2)}${'*'.repeat(Math.min(part.length - 2, 5))}`))
    .join(' ');
}

const APP_CATEGORIES = new Set<ApplicationCategory>([
  'business_license',
  'business_registration',
  'building_permit',
  'land_property',
  'waste_collection',
  'public_complaint',
  'general_inquiry',
]);

const APP_STATUSES = new Set<ApplicationStatus>(['pending', 'under_review', 'approved', 'rejected']);
const NEWS_CATEGORIES = new Set<NewsCategory>(['news', 'announcement', 'notice', 'event', 'community', 'update']);
const PROJECT_CATEGORIES = new Set<ProjectCategory>([
  'road_construction',
  'road_maintenance',
  'public_infrastructure',
  'urban_development',
  'market_improvements',
  'sanitation_projects',
]);
const PROJECT_STATUSES = new Set<ProjectStatus>(['planned', 'in_progress', 'under_review', 'completed']);
const ADMIN_ROLES = new Set<AdminRole>(['super_admin', 'editor', 'reviewer']);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Securely serve uploaded files with path-traversal guard
  app.get('/api/uploads/:filename', (req, res) => {
    const rawName = path.basename(req.params.filename || '');
    if (!rawName || !/^[a-zA-Z0-9_-]+\.(jpg|png|webp|pdf)$/.test(rawName)) {
      res.status(400).json({ error: 'Invalid file name.' });
      return;
    }
    const resolvedPath = path.resolve(UPLOADS_DIR, rawName);
    if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(resolvedPath);
  });

  // Public portal data
  app.get('/api/portal', (_req, res) => {
    const db = loadDb();
    res.json({
      settings: db.settings,
      mayor: db.mayor,
      departments: db.departments,
      services: db.services,
      news: db.news,
      projects: db.projects,
      gallery: db.gallery,
    });
  });

  // Public search endpoint
  app.get('/api/search', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    if (!q || q.length > 120) {
      res.json({ services: [], news: [], projects: [], departments: [] });
      return;
    }
    const db = loadDb();
    const matchesLoc = (t: { so: string; en: string; ar: string }) =>
      t.so.toLowerCase().includes(q) || t.en.toLowerCase().includes(q) || t.ar.toLowerCase().includes(q);

    res.json({
      services: db.services.filter((s) => matchesLoc(s.title) || matchesLoc(s.description)),
      news: db.news.filter((n) => matchesLoc(n.title) || matchesLoc(n.summary)),
      projects: db.projects.filter((p) => matchesLoc(p.title) || matchesLoc(p.description) || matchesLoc(p.location)),
      departments: db.departments.filter((d) => matchesLoc(d.name) || matchesLoc(d.description)),
    });
  });

  // Public supporting document upload
  app.post('/api/upload/document', (req, res) => {
    uploadDocument.single('file')(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'File upload failed.' });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No file uploaded.' });
        return;
      }
      res.json({
        url: `/api/uploads/${req.file.filename}`,
        originalName: req.file.originalname.slice(0, 140),
      });
    });
  });

  // Submit online application
  app.post('/api/applications', async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const applicantName = typeof body.applicantName === 'string' ? body.applicantName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const category = body.category as ApplicationCategory;
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const attachmentUrl = typeof body.attachmentUrl === 'string' && body.attachmentUrl.startsWith('/api/uploads/')
      ? body.attachmentUrl
      : undefined;
    const attachmentName = typeof body.attachmentName === 'string' ? body.attachmentName.slice(0, 140) : undefined;

    if (!isNonEmptyString(applicantName, 140)) {
      res.status(400).json({ error: 'Valid applicant name is required.' });
      return;
    }
    if (!isNonEmptyString(phone, 40)) {
      res.status(400).json({ error: 'Valid phone number is required.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Valid email address is required.' });
      return;
    }
    if (!APP_CATEGORIES.has(category)) {
      res.status(400).json({ error: 'Invalid application category.' });
      return;
    }
    if (!isNonEmptyString(description, 4000)) {
      res.status(400).json({ error: 'Application description is required.' });
      return;
    }

    let createdRef = '';
    const now = new Date().toISOString();
    await persistDb((db) => {
      db.applicationCounter += 1;
      const padded = String(db.applicationCounter).padStart(4, '0');
      createdRef = `CRG-2026-${padded}`;
      db.applications.unshift({
        id: crypto.randomUUID(),
        referenceNumber: createdRef,
        applicantName,
        phone,
        email,
        category,
        description,
        attachmentUrl,
        attachmentName,
        status: 'pending',
        adminNotes: '',
        submittedAt: now,
        updatedAt: now,
      });
    });

    res.status(201).json({
      referenceNumber: createdRef,
      status: 'pending',
      submittedAt: now,
    });
  });

  // Public application status tracking
  app.get('/api/applications/track', (req, res) => {
    const ref = typeof req.query.ref === 'string' ? req.query.ref.trim().toUpperCase() : '';
    if (!ref || ref.length > 40) {
      res.status(400).json({ error: 'Please provide a valid reference number.' });
      return;
    }
    const db = loadDb();
    const found = db.applications.find((a) => a.referenceNumber.toUpperCase() === ref);
    if (!found) {
      res.status(404).json({ error: 'Application reference not found.' });
      return;
    }
    res.json({
      referenceNumber: found.referenceNumber,
      applicantMasked: maskName(found.applicantName),
      category: found.category,
      status: found.status,
      adminNotes: found.adminNotes,
      submittedAt: found.submittedAt,
      updatedAt: found.updatedAt,
    });
  });

  // Public contact message submission
  app.post('/api/contacts', async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!isNonEmptyString(name, 140) || !isValidEmail(email) || !isNonEmptyString(subject, 200) || !isNonEmptyString(message, 4000)) {
      res.status(400).json({ error: 'Please fill in all required contact fields validly.' });
      return;
    }

    const id = crypto.randomUUID();
    await persistDb((db) => {
      db.contacts.unshift({
        id,
        name,
        phone: phone.slice(0, 40),
        email,
        subject,
        message,
        status: 'unread',
        adminReply: '',
        createdAt: new Date().toISOString(),
      });
    });

    res.status(201).json({ id, ok: true });
  });

  // Authentication endpoints
  app.get('/api/auth/status', (_req, res) => {
    const db = loadDb();
    const envPasscodeConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    res.json({
      hasAdminUsers: db.users.length > 0,
      envPasscodeConfigured,
    });
  });

  app.post('/api/auth/bootstrap', async (req, res) => {
    const db = loadDb();
    const envPasscodeConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    if (db.users.length > 0 || envPasscodeConfigured) {
      res.status(403).json({ error: 'Initial administrator account has already been configured.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isNonEmptyString(name, 120) || !isValidEmail(email) || password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Provide a valid name, email, and password (minimum 8 characters).' });
      return;
    }

    const { hash, salt } = hashPassword(password);
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      role: 'super_admin' as AdminRole,
      passwordHash: hash,
      salt,
      active: true,
      createdAt: new Date().toISOString(),
    };

    await persistDb((state) => {
      if (state.users.length === 0) {
        state.users.push(newUser);
      }
    });

    const token = signSessionToken({
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    });

    res.status(201).json({
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    // Passcode sign-in when ADMIN_PASSCODE secret is configured
    if (typeof body.passcode === 'string' && body.passcode.length > 0) {
      if (!envPasscode || !verifyPasscodeConstantTime(body.passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid administrative passcode.' });
        return;
      }
      const token = signSessionToken({
        userId: 'env-super-admin',
        email: 'admin@ceerigaabo-municipality.so',
        name: 'Municipal Super Administrator',
        role: 'super_admin',
      });
      res.json({
        token,
        user: {
          id: 'env-super-admin',
          name: 'Municipal Super Administrator',
          email: 'admin@ceerigaabo-municipality.so',
          role: 'super_admin',
        },
      });
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!isValidEmail(email) || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const db = loadDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !user.active || !verifyPassword(password, user.salt, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.adminUser });
  });

  // Admin Overview & Stats
  app.get('/api/admin/overview', requireAuth, (_req, res) => {
    const db = loadDb();
    const totalApplications = db.applications.length;
    const pendingApplications = db.applications.filter((a) => a.status === 'pending' || a.status === 'under_review').length;
    const approvedApplications = db.applications.filter((a) => a.status === 'approved').length;
    const rejectedApplications = db.applications.filter((a) => a.status === 'rejected').length;
    const publishedNews = db.news.length;
    const activeProjects = db.projects.filter((p) => p.status === 'in_progress' || p.status === 'planned').length;
    const unreadMessages = db.contacts.filter((c) => c.status === 'unread').length;

    res.json({
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      publishedNews,
      activeProjects,
      unreadMessages,
    });
  });

  // Admin Image Upload
  app.post('/api/admin/upload', requireAuth, requireRole(['super_admin', 'editor']), (req, res) => {
    uploadImage.single('file')(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'Image upload failed.' });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No image uploaded.' });
        return;
      }
      res.json({ url: `/api/uploads/${req.file.filename}` });
    });
  });

  // Admin Applications Management
  app.get('/api/admin/applications', requireAuth, (_req, res) => {
    const db = loadDb();
    res.json({ applications: db.applications });
  });

  app.patch('/api/admin/applications/:id', requireAuth, requireRole(['super_admin', 'reviewer']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    const status = body.status as ApplicationStatus | undefined;
    const adminNotes = typeof body.adminNotes === 'string' ? body.adminNotes.trim().slice(0, 2000) : undefined;

    if (status && !APP_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }

    let updated = false;
    await persistDb((db) => {
      const target = db.applications.find((a) => a.id === id);
      if (!target) return;
      if (status) target.status = status;
      if (adminNotes !== undefined) target.adminNotes = adminNotes;
      target.updatedAt = new Date().toISOString();
      updated = true;
    });

    if (!updated) {
      res.status(404).json({ error: 'Application not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/applications/:id', requireAuth, requireRole(['super_admin']), async (req, res) => {
    const { id } = req.params;
    await persistDb((db) => {
      db.applications = db.applications.filter((a) => a.id !== id);
    });
    res.json({ ok: true });
  });

  // Admin News Management
  app.post('/api/admin/news', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const category = (body.category as NewsCategory) || 'news';
    if (!NEWS_CATEGORIES.has(category)) {
      res.status(400).json({ error: 'Invalid news category.' });
      return;
    }
    const item = {
      id: crypto.randomUUID(),
      title: body.title as { so: string; en: string; ar: string },
      summary: body.summary as { so: string; en: string; ar: string },
      content: body.content as { so: string; en: string; ar: string },
      category,
      publishedAt: typeof body.publishedAt === 'string' ? body.publishedAt : new Date().toISOString().slice(0, 10),
      imageUrl: typeof body.imageUrl === 'string' && body.imageUrl.length > 0
        ? body.imageUrl
        : '/src/assets/images/officials_flag_ceremony_1797593658203.jpg',
      isPinnedAnnouncement: Boolean(body.isPinnedAnnouncement),
      author: typeof body.author === 'string' && body.author.trim() ? body.author.trim() : 'Municipal Communications',
    };
    await persistDb((db) => {
      db.news.unshift(item);
    });
    res.status(201).json({ item });
  });

  app.put('/api/admin/news/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    let found = false;
    await persistDb((db) => {
      const idx = db.news.findIndex((n) => n.id === id);
      if (idx === -1) return;
      const existing = db.news[idx];
      db.news[idx] = {
        ...existing,
        title: (body.title as typeof existing.title) || existing.title,
        summary: (body.summary as typeof existing.summary) || existing.summary,
        content: (body.content as typeof existing.content) || existing.content,
        category: NEWS_CATEGORIES.has(body.category as NewsCategory) ? (body.category as NewsCategory) : existing.category,
        publishedAt: typeof body.publishedAt === 'string' ? body.publishedAt : existing.publishedAt,
        imageUrl: typeof body.imageUrl === 'string' && body.imageUrl ? body.imageUrl : existing.imageUrl,
        isPinnedAnnouncement: typeof body.isPinnedAnnouncement === 'boolean' ? body.isPinnedAnnouncement : existing.isPinnedAnnouncement,
      };
      found = true;
    });
    if (!found) {
      res.status(404).json({ error: 'News item not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/news/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    await persistDb((db) => {
      db.news = db.news.filter((n) => n.id !== id);
    });
    res.json({ ok: true });
  });

  // Admin Projects Management
  app.post('/api/admin/projects', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const category = PROJECT_CATEGORIES.has(body.category as ProjectCategory)
      ? (body.category as ProjectCategory)
      : 'road_construction';
    const status = PROJECT_STATUSES.has(body.status as ProjectStatus)
      ? (body.status as ProjectStatus)
      : 'planned';

    const item = {
      id: crypto.randomUUID(),
      title: body.title as { so: string; en: string; ar: string },
      description: body.description as { so: string; en: string; ar: string },
      category,
      location: body.location as { so: string; en: string; ar: string },
      status,
      startDate: typeof body.startDate === 'string' ? body.startDate : new Date().toISOString().slice(0, 10),
      completionDate: typeof body.completionDate === 'string' ? body.completionDate : 'Editable in Admin Dashboard',
      photos: Array.isArray(body.photos) && body.photos.length > 0
        ? (body.photos as string[])
        : ['/src/assets/images/road_construction_excavator_1797593659763.jpg'],
    };

    await persistDb((db) => {
      db.projects.unshift(item);
    });
    res.status(201).json({ item });
  });

  app.put('/api/admin/projects/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    let found = false;
    await persistDb((db) => {
      const idx = db.projects.findIndex((p) => p.id === id);
      if (idx === -1) return;
      const existing = db.projects[idx];
      db.projects[idx] = {
        ...existing,
        title: (body.title as typeof existing.title) || existing.title,
        description: (body.description as typeof existing.description) || existing.description,
        location: (body.location as typeof existing.location) || existing.location,
        category: PROJECT_CATEGORIES.has(body.category as ProjectCategory) ? (body.category as ProjectCategory) : existing.category,
        status: PROJECT_STATUSES.has(body.status as ProjectStatus) ? (body.status as ProjectStatus) : existing.status,
        startDate: typeof body.startDate === 'string' ? body.startDate : existing.startDate,
        completionDate: typeof body.completionDate === 'string' ? body.completionDate : existing.completionDate,
        photos: Array.isArray(body.photos) && body.photos.length > 0 ? (body.photos as string[]) : existing.photos,
      };
      found = true;
    });
    if (!found) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/projects/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    await persistDb((db) => {
      db.projects = db.projects.filter((p) => p.id !== id);
    });
    res.json({ ok: true });
  });

  // Admin Services Management
  app.put('/api/admin/services/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    let found = false;
    await persistDb((db) => {
      const idx = db.services.findIndex((s) => s.id === id);
      if (idx === -1) return;
      const existing = db.services[idx];
      db.services[idx] = {
        ...existing,
        title: (body.title as typeof existing.title) || existing.title,
        description: (body.description as typeof existing.description) || existing.description,
      };
      found = true;
    });
    if (!found) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Admin Gallery Management
  app.post('/api/admin/gallery', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const item = {
      id: crypto.randomUUID(),
      mediaType: (body.mediaType === 'video' ? 'video' : 'photo') as 'photo' | 'video',
      url: typeof body.url === 'string' ? body.url : '',
      thumbnailUrl: typeof body.thumbnailUrl === 'string' ? body.thumbnailUrl : undefined,
      category: (body.category as 'city' | 'leadership' | 'events' | 'markets' | 'projects' | 'community') || 'city',
      caption: body.caption as { so: string; en: string; ar: string },
      date: typeof body.date === 'string' ? body.date : new Date().toISOString().slice(0, 10),
    };
    if (!item.url) {
      res.status(400).json({ error: 'Media URL is required.' });
      return;
    }
    await persistDb((db) => {
      db.gallery.unshift(item);
    });
    res.status(201).json({ item });
  });

  app.delete('/api/admin/gallery/:id', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const { id } = req.params;
    await persistDb((db) => {
      db.gallery = db.gallery.filter((g) => g.id !== id);
    });
    res.json({ ok: true });
  });

  // Admin Settings & Mayor Profile Management
  app.put('/api/admin/settings', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    await persistDb((db) => {
      db.settings = {
        ...db.settings,
        ...(typeof body.phone === 'string' ? { phone: body.phone.trim() } : {}),
        ...(typeof body.email === 'string' ? { email: body.email.trim() } : {}),
        ...(typeof body.logoUrl === 'string' ? { logoUrl: body.logoUrl.trim() } : {}),
        ...(typeof body.heroBackgroundUrl === 'string' && body.heroBackgroundUrl ? { heroBackgroundUrl: body.heroBackgroundUrl.trim() } : {}),
        ...(typeof body.marketPhotoUrl === 'string' && body.marketPhotoUrl ? { marketPhotoUrl: body.marketPhotoUrl.trim() } : {}),
        ...(typeof body.officialsEventPhotoUrl === 'string' && body.officialsEventPhotoUrl ? { officialsEventPhotoUrl: body.officialsEventPhotoUrl.trim() } : {}),
        ...(typeof body.roadConstructionPhotoUrl === 'string' && body.roadConstructionPhotoUrl ? { roadConstructionPhotoUrl: body.roadConstructionPhotoUrl.trim() } : {}),
        ...(typeof body.facebookUrl === 'string' ? { facebookUrl: body.facebookUrl.trim() } : {}),
        ...(typeof body.twitterUrl === 'string' ? { twitterUrl: body.twitterUrl.trim() } : {}),
        ...(typeof body.youtubeUrl === 'string' ? { youtubeUrl: body.youtubeUrl.trim() } : {}),
        ...(body.address ? { address: body.address as typeof db.settings.address } : {}),
        ...(body.workingHours ? { workingHours: body.workingHours as typeof db.settings.workingHours } : {}),
      };
    });
    res.json({ ok: true });
  });

  app.put('/api/admin/mayor', requireAuth, requireRole(['super_admin', 'editor']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    await persistDb((db) => {
      db.mayor = {
        ...db.mayor,
        ...(typeof body.fullName === 'string' && body.fullName.trim() ? { fullName: body.fullName.trim() } : {}),
        ...(typeof body.portraitUrl === 'string' && body.portraitUrl.trim() ? { portraitUrl: body.portraitUrl.trim() } : {}),
        ...(body.title ? { title: body.title as typeof db.mayor.title } : {}),
        ...(body.welcomeMessage ? { welcomeMessage: body.welcomeMessage as typeof db.mayor.welcomeMessage } : {}),
        ...(body.vision ? { vision: body.vision as typeof db.mayor.vision } : {}),
        ...(body.mission ? { mission: body.mission as typeof db.mayor.mission } : {}),
      };
    });
    res.json({ ok: true });
  });

  // Admin Contact Messages Management
  app.get('/api/admin/contacts', requireAuth, (_req, res) => {
    const db = loadDb();
    res.json({ contacts: db.contacts });
  });

  app.patch('/api/admin/contacts/:id', requireAuth, requireRole(['super_admin', 'editor', 'reviewer']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    const adminReply = typeof body.adminReply === 'string' ? body.adminReply.trim().slice(0, 2000) : '';
    let found = false;
    await persistDb((db) => {
      const target = db.contacts.find((c) => c.id === id);
      if (!target) return;
      target.adminReply = adminReply;
      target.status = 'replied';
      found = true;
    });
    if (!found) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Admin Users & Role Management (Super Admin only)
  app.get('/api/admin/users', requireAuth, requireRole(['super_admin']), (_req, res) => {
    const db = loadDb();
    res.json({
      users: db.users.map(({ id, name, email, role, active, createdAt }) => ({
        id,
        name,
        email,
        role,
        active,
        createdAt,
      })),
    });
  });

  app.post('/api/admin/users', requireAuth, requireRole(['super_admin']), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const role = body.role as AdminRole;

    if (!isNonEmptyString(name, 120) || !isValidEmail(email) || password.length < 8 || !ADMIN_ROLES.has(role)) {
      res.status(400).json({ error: 'Valid name, email, role, and password (8+ chars) are required.' });
      return;
    }

    const db = loadDb();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const { hash, salt } = hashPassword(password);
    const created = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
      passwordHash: hash,
      salt,
      active: true,
      createdAt: new Date().toISOString(),
    };

    await persistDb((state) => {
      state.users.push(created);
    });

    res.status(201).json({
      user: {
        id: created.id,
        name: created.name,
        email: created.email,
        role: created.role,
        active: created.active,
        createdAt: created.createdAt,
      },
    });
  });

  app.patch('/api/admin/users/:id', requireAuth, requireRole(['super_admin']), async (req, res) => {
    const { id } = req.params;
    const body = req.body as Record<string, unknown>;
    const role = body.role as AdminRole | undefined;
    const active = typeof body.active === 'boolean' ? body.active : undefined;

    if (role && !ADMIN_ROLES.has(role)) {
      res.status(400).json({ error: 'Invalid role.' });
      return;
    }

    let found = false;
    await persistDb((db) => {
      const target = db.users.find((u) => u.id === id);
      if (!target) return;
      if (role) target.role = role;
      if (active !== undefined) target.active = active;
      found = true;
    });

    if (!found) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/users/:id', requireAuth, requireRole(['super_admin']), async (req: AuthenticatedRequest, res) => {
    const { id } = req.params;
    if (req.adminUser?.userId === id) {
      res.status(400).json({ error: 'Cannot delete the currently signed-in account.' });
      return;
    }
    await persistDb((db) => {
      db.users = db.users.filter((u) => u.id !== id);
    });
    res.json({ ok: true });
  });

  // Vite dev middleware or production static serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ceerigaabo Municipality server running on http://localhost:${PORT}`);
  });
}

startServer();
