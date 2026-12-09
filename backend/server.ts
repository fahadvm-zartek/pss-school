import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import express, { type ErrorRequestHandler, type Request, type Response } from 'express';
import type { Collection, Content } from '../frontend/src/services/school-content-types.ts';
import { initialContent } from './seed.ts';
import { CloudinaryUploadError } from './cloudinary.ts';
import { createFileContentStore, type ContentStore } from './content-store.ts';

interface ServerOptions {
  directory: string;
  email: string;
  password: string;
  secureCookies?: boolean;
  uploadImage?: (file: Buffer, mime: string) => Promise<string>;
  contentStore?: ContentStore;
}

const asyncRoute = (handler: (request: Request, response: Response) => Promise<unknown>): express.RequestHandler =>
  (request, response, next) => { void handler(request, response).catch(next); };

const sessionDuration = 8 * 60 * 60 * 1000;
const hash = (value: string) => createHash('sha256').update(value).digest();
const isCollection = (value: string): value is Collection => Object.hasOwn(initialContent, value);
const getSession = (request: Request) => request.headers.cookie?.match(/(?:^|; )pss_admin=([a-f0-9-]+)/)?.[1] ?? '';

const imageTypes = {
  'image/jpeg': { extension: 'jpg', matches: (file: Buffer) => file[0] === 255 && file[1] === 216 && file[2] === 255 },
  'image/png': { extension: 'png', matches: (file: Buffer) => file.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) },
  'image/webp': { extension: 'webp', matches: (file: Buffer) => file.toString('ascii', 0, 4) === 'RIFF' && file.toString('ascii', 8, 12) === 'WEBP' },
  'image/gif': { extension: 'gif', matches: (file: Buffer) => /^GIF8[79]a$/.test(file.toString('latin1', 0, 6)) },
  'image/bmp': { extension: 'bmp', matches: (file: Buffer) => file.toString('latin1', 0, 2) === 'BM' },
  'image/tiff': { extension: 'tiff', matches: (file: Buffer) => /^(49492a00|4d4d002a)$/.test(file.subarray(0, 4).toString('hex')) },
  'image/avif': { extension: 'avif', matches: (file: Buffer) => /^ftyp(avif|avis)$/.test(file.toString('latin1', 4, 12)) },
  'image/heic': { extension: 'heic', matches: (file: Buffer) => /^ftyp(heic|heix|hevc|hevx|mif1|msf1)$/.test(file.toString('latin1', 4, 12)) },
  'image/heif': { extension: 'heif', matches: (file: Buffer) => /^ftyp(heic|heix|hevc|hevx|mif1|msf1)$/.test(file.toString('latin1', 4, 12)) },
  'image/x-icon': { extension: 'ico', matches: (file: Buffer) => file.subarray(0, 4).toString('hex') === '00000100' },
  'image/vnd.microsoft.icon': { extension: 'ico', matches: (file: Buffer) => file.subarray(0, 4).toString('hex') === '00000100' },
};

function validateEntry(collection: Collection, body: Record<string, unknown> | undefined, id: string) {
  const text = (field: string, limit = 200) => {
    const value = body?.[field];
    return typeof value === 'string' && value.trim().length <= limit ? value.trim() : '';
  };
  const title = text('title');
  const date = text('date', 30);
  const category = text('category', 60);
  const image = text('image', 2048);
  const bodyText = text('body', 12000);
  const description = text('description', 600);
  if (!title) return;
  if ((collection === 'stories' || collection === 'gallery') &&
      !(/^\/(?:assets\/images|school-media)\/[\w./%-]+$/.test(image) || /^https:\/\/[^\s]+$/i.test(image))) return;

  switch (collection) {
    case 'gallery':
      return { id, title, image };
    case 'stories':
      if (date && category && description) return { id, title, date, category, description, image, body: bodyText };
      return;
    case 'notices':
      if (date && ['Academic', 'Admission', 'Event', 'General'].includes(category)) {
        return { id, title, date, category: category as Content['notices'][number]['category'], body: bodyText, isNew: body?.isNew === true };
      }
      return;
    case 'calendar':
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        const parsed = new Date(date);
        if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date) return { id, title, date };
      }
  }
}

export function createApp({ directory, email, password, secureCookies = false, uploadImage, contentStore }: ServerOptions) {
  const adminEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) throw new Error('Set PSS_ADMIN_EMAIL to a valid email address.');
  if (password.length < 12) throw new Error('Set PSS_ADMIN_PASSWORD to at least 12 characters.');
  const app = express();
  const passwordHash = hash(password);
  const sessions = new Map<string, number>();
  const cookies = { httpOnly: true, sameSite: 'strict' as const, secure: secureCookies, path: '/api/admin' };
  const media = join(directory, 'media');
  mkdirSync(media, { recursive: true });
  const store = contentStore ?? createFileContentStore(directory);
  let failedLogins = 0;
  let loginWindowEnd = 0;

  app.disable('x-powered-by');
  app.use((_request, response, next) => {
    response.set('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.get('/api/content', asyncRoute(async (_request, response) => response.set('Cache-Control', 'no-cache').json(await store.read())));
  app.get('/school-media/principal-office.png', (_request, response) => response.sendFile(resolve(import.meta.dirname, '../frontend/src/assets/images/image.png')));
  app.use('/school-media', express.static(media, { immutable: true, maxAge: '1y', index: false }));

  app.use('/api/admin', (request, response, next) => {
    response.set('Cache-Control', 'no-store');
    if (request.get('Sec-Fetch-Site') === 'cross-site') return response.status(403).json({ error: 'Use the school admin page to make changes.' });
    next();
  });
  app.use('/api/admin', express.json({ limit: '64kb' }));
  app.post('/api/admin/login', (request, response) => {
    if (!request.is('application/json')) return response.sendStatus(415);
    const now = Date.now();
    if (now >= loginWindowEnd) {
      failedLogins = 0;
      loginWindowEnd = now + 15 * 60 * 1000;
    }
    if (failedLogins >= 10) return response.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
    const { email: submittedEmail, password: submittedPassword } = request.body ?? {};
    const validPassword = typeof submittedPassword === 'string' && timingSafeEqual(hash(submittedPassword), passwordHash);
    if (!validPassword || typeof submittedEmail !== 'string' || submittedEmail.trim().toLowerCase() !== adminEmail) {
      failedLogins++;
      return response.status(401).json({ error: 'Incorrect email or password.' });
    }
    failedLogins = 0;
    for (const [id, expires] of sessions) if (expires <= now) sessions.delete(id);
    sessions.delete(getSession(request));
    const session = randomUUID();
    sessions.set(session, now + sessionDuration);
    response.cookie('pss_admin', session, { ...cookies, maxAge: sessionDuration }).sendStatus(204);
  });
  app.use('/api/admin', (request, response, next) => {
    const session = getSession(request);
    if ((sessions.get(session) ?? 0) <= Date.now()) {
      sessions.delete(session);
      return response.status(401).json({ error: 'Sign in to manage school content.' });
    }
    next();
  });
  app.get('/api/admin/session', (_request, response) => response.sendStatus(204));
  app.post('/api/admin/logout', (request, response) => {
    sessions.delete(getSession(request));
    response.clearCookie('pss_admin', cookies).sendStatus(204);
  });

  app.post('/api/admin/images', express.raw({ type: Object.keys(imageTypes), limit: '8mb' }), async (request, response, next) => {
    const mime = request.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase() ?? '';
    const type = Object.hasOwn(imageTypes, mime) ? imageTypes[mime as keyof typeof imageTypes] : null;
    if (!type || !Buffer.isBuffer(request.body) || !type.matches(request.body)) {
      return response.status(400).json({ error: 'Upload a valid JPEG, PNG, WebP, GIF, BMP, TIFF, AVIF, HEIC, HEIF, or ICO image.' });
    }
    try {
      if (uploadImage) {
        const image = await uploadImage(request.body, mime);
        return response.status(201).json({ image });
      }
      const file = randomUUID() + '.' + type.extension;
      writeFileSync(join(media, file), request.body, { flag: 'wx' });
      response.status(201).json({ image: '/school-media/' + file });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/:collection', asyncRoute(async (request, response) => {
    const { collection } = request.params;
    if (!isCollection(collection)) return response.sendStatus(404);
    const entry = validateEntry(collection, request.body, randomUUID());
    if (!entry) return response.status(400).json({ error: 'Check the required fields and use a valid image URL or upload.' });
    await store.update((content) => ({ ...content, [collection]: [entry, ...content[collection]] }));
    response.status(201).json(entry);
  }));
  app.put('/api/admin/:collection/:id', asyncRoute(async (request, response) => {
    const { collection, id } = request.params;
    if (!isCollection(collection)) return response.sendStatus(404);
    const entry = validateEntry(collection, request.body, id);
    if (!entry) return response.status(400).json({ error: 'Check the required fields and use a valid image URL or upload.' });
    const updated = await store.update((content) => {
      if (!content[collection].some((item) => item.id === id)) return;
      if (!entry) return content;
      return { ...content, [collection]: content[collection].map((item) => item.id === id ? entry : item) };
    });
    if (!updated) return response.sendStatus(404);
    if (!entry) return response.status(400).json({ error: 'Check the required fields and use a valid image URL or upload.' });
    response.json(entry);
  }));
  app.delete('/api/admin/:collection/:id', asyncRoute(async (request, response) => {
    const { collection, id } = request.params;
    if (!isCollection(collection)) return response.sendStatus(404);
    const deleted = await store.update((content) => {
      if (!content[collection].some((item) => item.id === id)) return;
      return { ...content, [collection]: content[collection].filter((item) => item.id !== id) };
    });
    if (!deleted) return response.sendStatus(404);
    response.sendStatus(204);
  }));
  app.use('/api', (_request, response) => response.status(404).json({ error: 'Endpoint not found.' }));

  app.use('/admin', (_request, response, next) => {
    response.set('Cache-Control', 'no-store');
    response.set('Content-Security-Policy', "default-src 'self'; img-src 'self' https:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    next();
  });
  app.use(express.static(resolve(import.meta.dirname, '../dist')));
  const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof CloudinaryUploadError) {
      response.status(502).json({ error: error.message });
      return;
    }
    const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
    if (status === 500) console.error(error);
    response.status(status).json({ error: status === 413 ? 'The file or request is too large.' : status === 400 ? 'The request is invalid.' : 'The server could not complete the request.' });
  };
  app.use(handleError);
  return app;
}
