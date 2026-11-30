import express from 'express';
import multer from 'multer';
import { requireAdminAuth } from '../middleware/auth.js';
import {
  getSiteConfig,
  updateSiteConfig,
  resetSiteConfigToDefault,
  listCollection,
  createItem,
  updateItem,
  deleteItem,
  getStorageMode,
  isMongoConnected
} from '../db/store.js';
import {
  uploadMediaBuffer,
  deleteMediaAsset,
  isCloudinaryConfigured
} from '../services/cloudinaryService.js';
import { IMAGE_SLOT_SPECS } from '../config/imageSpecs.js';

const router = express.Router();
router.use(requireAdminAuth);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 } // 15MB max
});

router.get('/bootstrap', async (req, res) => {
  try {
    const [
      siteConfig,
      blogs,
      treatments,
      offers,
      customSections,
      showcaseItems,
      testimonials,
      appointments,
      mediaAssets
    ] = await Promise.all([
      getSiteConfig(),
      listCollection('blogs'),
      listCollection('treatments'),
      listCollection('offers'),
      listCollection('customSections'),
      listCollection('showcaseItems'),
      listCollection('testimonials'),
      listCollection('appointments'),
      listCollection('mediaAssets')
    ]);

    res.json({
      siteConfig,
      blogs,
      treatments,
      offers,
      customSections,
      showcaseItems,
      testimonials,
      appointments,
      mediaAssets,
      imageSpecs: IMAGE_SLOT_SPECS,
      system: {
        storageMode: getStorageMode(),
        mongoConnected: isMongoConnected(),
        cloudinaryConfigured: isCloudinaryConfigured()
      }
    });
  } catch (err) {
    console.error('Admin bootstrap error:', err);
    res.status(500).json({ error: 'Failed to load admin workspace data.' });
  }
});

// Site Config (All pages & global sections)
router.put('/site-config', async (req, res) => {
  try {
    const updated = await updateSiteConfig(req.body || {});
    res.json({ siteConfig: updated });
  } catch (err) {
    console.error('Update site config error:', err);
    res.status(500).json({ error: 'Failed to update site configuration.' });
  }
});

router.post('/site-config/reset', async (req, res) => {
  try {
    const updated = await resetSiteConfigToDefault();
    res.json({ siteConfig: updated });
  } catch (err) {
    console.error('Reset site config error:', err);
    res.status(500).json({ error: 'Failed to reset site configuration.' });
  }
});

// Media Upload (Cloudinary + MongoDB MediaAsset reference)
router.post('/media/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image or video file provided.' });
    }
    const slotKey = req.body?.slotKey || 'general';
    const autoFit = req.body?.autoFit !== 'false';
    const title = req.body?.title || req.file.originalname;

    const uploaded = await uploadMediaBuffer({
      buffer: req.file.buffer,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      slotKey,
      autoFit
    });

    const asset = await createItem('mediaAssets', {
      title,
      slotKey: uploaded.slotKey,
      url: uploaded.url,
      publicId: uploaded.publicId,
      provider: uploaded.provider,
      width: uploaded.width,
      height: uploaded.height,
      format: uploaded.format,
      bytes: uploaded.bytes,
      recommendedSizeLabel: uploaded.recommendedSizeLabel
    });

    res.status(201).json({ asset, url: uploaded.url });
  } catch (err) {
    console.error('Media upload error:', err);
    res.status(500).json({ error: err.message || 'Media upload failed.' });
  }
});

router.delete('/media/:id', async (req, res) => {
  try {
    const removed = await deleteItem('mediaAssets', req.params.id);
    if (!removed) return res.status(404).json({ error: 'Media asset not found.' });
    await deleteMediaAsset(removed.publicId, removed.provider);
    res.json({ ok: true, removed });
  } catch (err) {
    console.error('Media delete error:', err);
    res.status(500).json({ error: 'Failed to delete media asset.' });
  }
});

// Generic CRUD factory for all collections
function registerCrudRoutes(routePrefix, collectionName, slugPrefix = 'item') {
  router.get(`/${routePrefix}`, async (req, res) => {
    try {
      const items = await listCollection(collectionName);
      res.json({ items });
    } catch (err) {
      res.status(500).json({ error: `Failed to list ${routePrefix}.` });
    }
  });

  router.post(`/${routePrefix}`, async (req, res) => {
    try {
      const payload = { ...(req.body || {}) };
      if (
        (collectionName === 'blogs' ||
          collectionName === 'treatments' ||
          collectionName === 'showcaseItems') &&
        !payload.id
      ) {
        const baseSlug = (payload.title || payload.name || slugPrefix)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        payload.id = `${baseSlug || slugPrefix}-${Date.now().toString(36)}`;
      }
      const created = await createItem(collectionName, payload);
      res.status(201).json({ item: created });
    } catch (err) {
      console.error(`Create ${routePrefix} error:`, err);
      res.status(400).json({ error: err.message || `Failed to create ${routePrefix} item.` });
    }
  });

  router.put(`/${routePrefix}/:id`, async (req, res) => {
    try {
      const updated = await updateItem(collectionName, req.params.id, req.body || {});
      if (!updated) return res.status(404).json({ error: 'Item not found.' });
      res.json({ item: updated });
    } catch (err) {
      console.error(`Update ${routePrefix} error:`, err);
      res.status(400).json({ error: err.message || `Failed to update ${routePrefix} item.` });
    }
  });

  router.delete(`/${routePrefix}/:id`, async (req, res) => {
    try {
      const removed = await deleteItem(collectionName, req.params.id);
      if (!removed) return res.status(404).json({ error: 'Item not found.' });
      res.json({ ok: true, removed });
    } catch (err) {
      console.error(`Delete ${routePrefix} error:`, err);
      res.status(500).json({ error: `Failed to delete ${routePrefix} item.` });
    }
  });
}

registerCrudRoutes('blogs', 'blogs', 'blog');
registerCrudRoutes('treatments', 'treatments', 'treatment');
registerCrudRoutes('offers', 'offers', 'offer');
registerCrudRoutes('custom-sections', 'customSections', 'section');
registerCrudRoutes('showcase', 'showcaseItems', 'showcase');
registerCrudRoutes('testimonials', 'testimonials', 'review');
registerCrudRoutes('appointments', 'appointments', 'appt');

export default router;
