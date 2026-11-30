import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getImageSpec } from '../config/imageSpecs.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_UPLOADS_DIR = path.resolve(__dirname, '../../public/uploads');

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function initCloudinary() {
  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET
    });
  }
}

/**
 * Uploads an image/media buffer to Cloudinary with optional exact W x H auto-fit transformation
 * so that the stored URL always matches the target slot size cleanly.
 * Falls back to public/uploads only if Cloudinary credentials are not configured yet.
 */
export async function uploadMediaBuffer({
  buffer,
  originalName,
  mimeType,
  slotKey = 'general',
  autoFit = true
}) {
  const spec = getImageSpec(slotKey);
  const isVideo = mimeType?.startsWith('video/');

  if (isCloudinaryConfigured()) {
    initCloudinary();
    const folder = process.env.CLOUDINARY_FOLDER || 'aditi-dental-clinic';

    const uploadOptions = {
      folder: `${folder}/${slotKey}`,
      resource_type: isVideo ? 'video' : 'image'
    };

    // Enforce exact fixed slot dimensions using Cloudinary fill + smart auto-gravity
    if (!isVideo && autoFit && spec.width && spec.height) {
      uploadOptions.transformation = [
        {
          width: spec.width,
          height: spec.height,
          crop: 'fill',
          gravity: 'auto',
          quality: 'auto',
          fetch_format: 'auto'
        }
      ];
    } else if (!isVideo) {
      uploadOptions.transformation = [{ quality: 'auto', fetch_format: 'auto' }];
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(uploadOptions, (err, res) => {
        if (err) return reject(err);
        resolve(res);
      });
      stream.end(buffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      provider: 'cloudinary',
      width: result.width || spec.width,
      height: result.height || spec.height,
      format: result.format || '',
      bytes: result.bytes || buffer.length,
      slotKey,
      recommendedSizeLabel: `${spec.width} × ${spec.height} px (${spec.ratioLabel})`
    };
  }

  // Fallback local disk save when Cloudinary env keys aren't provided yet
  if (!fs.existsSync(LOCAL_UPLOADS_DIR)) {
    fs.mkdirSync(LOCAL_UPLOADS_DIR, { recursive: true });
  }
  const safeExt = path.extname(originalName || '.jpg') || '.jpg';
  const safeBase = path
    .basename(originalName || 'upload', safeExt)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);
  const fileName = `${slotKey}-${Date.now()}-${safeBase}${safeExt}`;
  const fullPath = path.join(LOCAL_UPLOADS_DIR, fileName);
  fs.writeFileSync(fullPath, buffer);

  return {
    url: `/uploads/${fileName}`,
    publicId: fileName,
    provider: 'local',
    width: spec.width,
    height: spec.height,
    format: safeExt.replace('.', ''),
    bytes: buffer.length,
    slotKey,
    recommendedSizeLabel: `${spec.width} × ${spec.height} px (${spec.ratioLabel})`
  };
}

export async function deleteMediaAsset(publicId, provider = 'cloudinary') {
  if (!publicId) return;
  if (provider === 'cloudinary' && isCloudinaryConfigured()) {
    initCloudinary();
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      console.warn('Cloudinary delete warning:', err.message);
    }
  } else if (provider === 'local') {
    const filePath = path.join(LOCAL_UPLOADS_DIR, path.basename(publicId));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}
