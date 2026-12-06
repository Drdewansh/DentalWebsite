import express from 'express';
import {
  getSiteConfig,
  listCollection,
  createItem,
  getStorageMode,
  isMongoConnected
} from '../db/store.js';
import { isCloudinaryConfigured } from '../services/cloudinaryService.js';
import { isEmailConfigured, sendAppointmentEmails } from '../services/emailService.js';

const router = express.Router();

function isOfferWithinDateWindow(offer) {
  const today = new Date().toISOString().slice(0, 10);
  if (offer.startDate && offer.startDate > today) return false;
  if (offer.endDate && offer.endDate < today) return false;
  return true;
}

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    storageMode: getStorageMode(),
    mongoConnected: isMongoConnected(),
    cloudinaryConfigured: isCloudinaryConfigured(),
    emailConfigured: isEmailConfigured(),
    timestamp: new Date().toISOString()
  });
});

router.get('/bootstrap', async (req, res) => {
  try {
    const [siteConfig, blogs, treatments, offers, customSections, showcaseItems, testimonials] =
      await Promise.all([
        getSiteConfig(),
        listCollection('blogs', { status: 'published' }),
        listCollection('treatments', { isActive: true }),
        listCollection('offers', { isActive: true }),
        listCollection('customSections', { isActive: true }),
        listCollection('showcaseItems', { isActive: true }),
        listCollection('testimonials', { isActive: true })
      ]);

    const activeOffers = offers.filter(isOfferWithinDateWindow);

    res.json({
      siteConfig,
      blogs,
      treatments,
      offers: activeOffers,
      customSections,
      showcaseItems,
      testimonials
    });
  } catch (err) {
    console.error('Public bootstrap error:', err);
    res.status(500).json({ error: 'Failed to load site data.' });
  }
});

router.post('/appointments', async (req, res) => {
  try {
    const { name, phone, email, service, serviceLabel, preferredDate, timeSlot, notes, sourcePage } =
      req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: 'Full name is required.' });
    }
    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      return res.status(400).json({ error: 'Please provide a valid 10-digit phone number.' });
    }

    const appointment = await createItem('appointments', {
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email || '').trim(),
      service: service || 'general',
      serviceLabel: serviceLabel || service || 'General Consultation',
      preferredDate: preferredDate || '',
      timeSlot: timeSlot || '10:00-14:00',
      notes: String(notes || '').trim(),
      sourcePage: sourcePage || 'website',
      status: 'new',
      adminNotes: ''
    });

    const siteConfig = await getSiteConfig().catch(() => null);
    const emailStatus = await sendAppointmentEmails(appointment, siteConfig);

    res.status(201).json({ ok: true, appointment, emailStatus });
  } catch (err) {
    console.error('Create appointment error:', err);
    res.status(500).json({ error: 'Failed to submit appointment request.' });
  }
});

export default router;
