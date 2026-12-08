import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase } from './db/store.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import { treatmentIdAtPath } from '../treatment-pages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_UPLOADS_DIR = path.join(ROOT_DIR, 'public', 'uploads');

const app = express();
const PORT = Number(process.env.PORT || 5050);

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Never cache API JSON responses (prevents 304 stale reads on admin/public endpoints)
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  next();
});

if (fs.existsSync(PUBLIC_UPLOADS_DIR)) {
  app.use('/uploads', express.static(PUBLIC_UPLOADS_DIR));
}

app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

// Serve built React app in production
if (fs.existsSync(DIST_DIR)) {
  app.get(/^[^?#]+$/, (req, res, next) => {
    const cleanPath = req.path.toLowerCase().replace(/\/+$/, '');
    const treatmentId = treatmentIdAtPath(cleanPath);
    if (!treatmentId) return next();
    if (req.path !== cleanPath) return res.redirect(308, cleanPath + req.url.slice(req.path.length));
    return res.sendFile(path.join(DIST_DIR, 'treatments', `${treatmentId}.html`));
  });
  app.use((req, res, next) => {
    if (req.path.startsWith('/treatments/')) return res.status(404).send('Page not found');
    return next();
  });
  app.use(express.static(DIST_DIR));
  app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
    res.status(404).set('X-Robots-Tag', 'noindex').send(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Dr. Aditi’s Dental</title><main><h1>Page not found</h1><p><a href="/">Visit Dr. Aditi’s Dental Clinic homepage</a></p></main></html>'
    );
  });
}

async function start() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`✓ Dental Clinic API & Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
