import bcrypt from 'bcryptjs';
import { blogsData } from '../../src/data/blogsData.js';
import { showcaseItems } from '../../src/data/showcaseData.js';
import {
  defaultSiteConfig,
  defaultTreatments,
  defaultTestimonials
} from '../../src/data/defaultSiteConfig.js';

export { defaultSiteConfig, defaultTreatments, defaultTestimonials };

export const defaultBlogs = blogsData.map((b, idx) => ({
  ...b,
  status: 'published',
  order: idx + 1
}));

export const defaultShowcase = showcaseItems.map((item, idx) => ({
  ...item,
  order: idx + 1,
  isActive: true
}));

export function getDefaultAdminCredentials() {
  const email = (process.env.ADMIN_EMAIL || 'admin@draditisdental.com').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || 'AditiDental@2026';
  const name = process.env.ADMIN_NAME || 'Dr. Aditi Mishra';
  return {
    email,
    name,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'doctor-admin'
  };
}
