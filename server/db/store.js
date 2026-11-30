import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import {
  AdminUser,
  SiteConfig,
  BlogPost,
  Treatment,
  Offer,
  CustomSection,
  ShowcaseItem,
  Testimonial,
  Appointment,
  MediaAsset
} from '../models/schemas.js';
import {
  defaultSiteConfig,
  defaultTreatments,
  defaultBlogs,
  defaultShowcase,
  defaultTestimonials,
  getDefaultAdminCredentials
} from '../seed/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.resolve(__dirname, '../data/local-db.json');

let mongoConnected = false;

export function getStorageMode() {
  return mongoConnected ? 'mongodb' : 'local-json';
}

export function isMongoConnected() {
  return mongoConnected;
}

function readLocalDb() {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    const dir = path.dirname(LOCAL_DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const initial = {
      adminUsers: [{ _id: crypto.randomUUID(), ...getDefaultAdminCredentials() }],
      siteConfig: defaultSiteConfig,
      blogs: defaultBlogs.map((b) => ({ _id: crypto.randomUUID(), ...b })),
      treatments: defaultTreatments.map((t) => ({ _id: crypto.randomUUID(), ...t })),
      offers: [],
      customSections: [],
      showcaseItems: defaultShowcase.map((s) => ({ _id: crypto.randomUUID(), ...s })),
      testimonials: defaultTestimonials.map((r) => ({ _id: crypto.randomUUID(), ...r })),
      appointments: [],
      mediaAssets: []
    };
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  const raw = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeLocalDb(data) {
  const dir = path.dirname(LOCAL_DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

async function seedMongoCollections() {
  const adminCount = await AdminUser.countDocuments();
  if (adminCount === 0) {
    await AdminUser.create(getDefaultAdminCredentials());
  }

  const configExists = await SiteConfig.findOne({ key: 'main' });
  if (!configExists) {
    await SiteConfig.create(defaultSiteConfig);
  }

  const blogCount = await BlogPost.countDocuments();
  if (blogCount === 0) {
    await BlogPost.insertMany(defaultBlogs);
  }

  const treatmentCount = await Treatment.countDocuments();
  if (treatmentCount === 0) {
    await Treatment.insertMany(defaultTreatments);
  }

  const showcaseCount = await ShowcaseItem.countDocuments();
  if (showcaseCount === 0) {
    await ShowcaseItem.insertMany(defaultShowcase);
  }

  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany(defaultTestimonials);
  }
}

export async function initDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (uri) {
    try {
      await mongoose.connect(uri);
      mongoConnected = true;
      console.log('✓ Connected to MongoDB');
      await seedMongoCollections();
      console.log('✓ MongoDB seed check complete');
      return;
    } catch (err) {
      console.error('✗ MongoDB connection failed:', err.message);
      console.warn('⚠ Falling back to local JSON data store until MongoDB URI is fixed.');
      mongoConnected = false;
    }
  } else {
    console.warn('⚠ MONGODB_URI is not set in .env — running in Local JSON Preview Store mode.');
    mongoConnected = false;
  }
  // Ensure local DB file is initialized with default seed data
  readLocalDb();
}

// ============================================================
// GENERIC CRUD HELPERS (MongoDB or Local JSON seamlessly)
// ============================================================

export async function findAdminByEmail(email) {
  const normalized = (email || '').toLowerCase().trim();
  if (mongoConnected) {
    return AdminUser.findOne({ email: normalized }).lean();
  }
  const db = readLocalDb();
  return db.adminUsers.find((u) => u.email.toLowerCase() === normalized) || null;
}

export async function updateAdminPassword(email, passwordHash) {
  const normalized = (email || '').toLowerCase().trim();
  if (mongoConnected) {
    return AdminUser.findOneAndUpdate({ email: normalized }, { passwordHash }, { new: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.adminUsers.findIndex((u) => u.email.toLowerCase() === normalized);
  if (idx === -1) return null;
  db.adminUsers[idx].passwordHash = passwordHash;
  writeLocalDb(db);
  return db.adminUsers[idx];
}

export async function getSiteConfig() {
  if (mongoConnected) {
    const doc = await SiteConfig.findOne({ key: 'main' }).lean();
    return doc || defaultSiteConfig;
  }
  const db = readLocalDb();
  return db.siteConfig || defaultSiteConfig;
}

export async function updateSiteConfig(partialOrFull) {
  if (mongoConnected) {
    const updated = await SiteConfig.findOneAndUpdate(
      { key: 'main' },
      { $set: { ...partialOrFull, key: 'main' } },
      { new: true, upsert: true }
    ).lean();
    return updated;
  }
  const db = readLocalDb();
  db.siteConfig = { ...db.siteConfig, ...partialOrFull, key: 'main' };
  writeLocalDb(db);
  return db.siteConfig;
}

export async function resetSiteConfigToDefault() {
  return updateSiteConfig(defaultSiteConfig);
}

const localCollectionMap = {
  blogs: { model: BlogPost, key: 'blogs', sortField: 'order', sortDir: 1 },
  treatments: { model: Treatment, key: 'treatments', sortField: 'order', sortDir: 1 },
  offers: { model: Offer, key: 'offers', sortField: 'priority', sortDir: 1 },
  customSections: { model: CustomSection, key: 'customSections', sortField: 'order', sortDir: 1 },
  showcaseItems: { model: ShowcaseItem, key: 'showcaseItems', sortField: 'order', sortDir: 1 },
  testimonials: { model: Testimonial, key: 'testimonials', sortField: 'order', sortDir: 1 },
  appointments: { model: Appointment, key: 'appointments', sortField: 'createdAt', sortDir: -1 },
  mediaAssets: { model: MediaAsset, key: 'mediaAssets', sortField: 'createdAt', sortDir: -1 }
};

export async function listCollection(name, filter = {}) {
  const cfg = localCollectionMap[name];
  if (!cfg) throw new Error(`Unknown collection: ${name}`);
  if (mongoConnected) {
    return cfg.model
      .find(filter)
      .sort({ [cfg.sortField]: cfg.sortDir, createdAt: -1 })
      .lean();
  }
  const db = readLocalDb();
  let items = [...(db[cfg.key] || [])];
  for (const [k, v] of Object.entries(filter)) {
    items = items.filter((item) => item[k] === v);
  }
  items.sort((a, b) => {
    if (cfg.sortField === 'createdAt') {
      return (new Date(b.createdAt || 0) - new Date(a.createdAt || 0)) * (cfg.sortDir === -1 ? 1 : -1);
    }
    return ((a[cfg.sortField] || 0) - (b[cfg.sortField] || 0)) * cfg.sortDir;
  });
  return items;
}

export async function createItem(name, payload) {
  const cfg = localCollectionMap[name];
  if (!cfg) throw new Error(`Unknown collection: ${name}`);
  if (mongoConnected) {
    const doc = await cfg.model.create(payload);
    return doc.toObject();
  }
  const db = readLocalDb();
  const now = new Date().toISOString();
  const newItem = {
    _id: crypto.randomUUID(),
    ...payload,
    createdAt: now,
    updatedAt: now
  };
  db[cfg.key] = db[cfg.key] || [];
  db[cfg.key].push(newItem);
  writeLocalDb(db);
  return newItem;
}

export async function updateItem(name, itemId, payload) {
  const cfg = localCollectionMap[name];
  if (!cfg) throw new Error(`Unknown collection: ${name}`);
  const cleanPayload = { ...payload };
  delete cleanPayload._id;
  delete cleanPayload.createdAt;

  if (mongoConnected) {
    const query = mongoose.Types.ObjectId.isValid(itemId)
      ? { $or: [{ _id: itemId }, { id: itemId }] }
      : { id: itemId };
    return cfg.model.findOneAndUpdate(query, { $set: cleanPayload }, { new: true }).lean();
  }
  const db = readLocalDb();
  const list = db[cfg.key] || [];
  const idx = list.findIndex((item) => item._id === itemId || item.id === itemId);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    ...cleanPayload,
    updatedAt: new Date().toISOString()
  };
  writeLocalDb(db);
  return list[idx];
}

export async function deleteItem(name, itemId) {
  const cfg = localCollectionMap[name];
  if (!cfg) throw new Error(`Unknown collection: ${name}`);
  if (mongoConnected) {
    const query = mongoose.Types.ObjectId.isValid(itemId)
      ? { $or: [{ _id: itemId }, { id: itemId }] }
      : { id: itemId };
    return cfg.model.findOneAndDelete(query).lean();
  }
  const db = readLocalDb();
  const list = db[cfg.key] || [];
  const idx = list.findIndex((item) => item._id === itemId || item.id === itemId);
  if (idx === -1) return null;
  const [removed] = list.splice(idx, 1);
  writeLocalDb(db);
  return removed;
}
