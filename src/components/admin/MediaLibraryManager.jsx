import React, { useState } from 'react';
import { Trash2, Copy, Check, Ruler } from 'lucide-react';
import { IMAGE_SLOT_SPECS } from '../../config/imageSpecs';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

export default function MediaLibraryManager({
  mediaAssets = [],
  onAssetUploaded,
  onReload,
  notify
}) {
  const [selectedSlot, setSelectedSlot] = useState('general');
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleDelete = async (asset) => {
    if (!window.confirm(`Delete "${asset.title || asset.url}" from Cloud storage?`)) return;
    try {
      await api.deleteMedia(asset._id || asset.id);
      notify('Media asset deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="adm-section">
      <div className="adm-section-head">
        <div>
          <h2>Cloudinary Media Library &amp; Exact Size Guide</h2>
          <p>
            Upload photos to Cloudinary with exact target pixel dimensions. Links are stored in
            MongoDB so your database stays lightweight and fast.
          </p>
        </div>
      </div>

      <div className="adm-card adm-form-stack">
        <h3>Upload New Image for a Specific Website Slot</h3>
        <div className="adm-field" style={{ maxWidth: '420px' }}>
          <label className="adm-label">Choose Website Placement Slot (sets exact required size)</label>
          <select
            className="adm-select"
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
          >
            {Object.values(IMAGE_SLOT_SPECS).map((sp) => (
              <option key={sp.key} value={sp.key}>
                {sp.label} — {sp.width} × {sp.height} px ({sp.ratioLabel})
              </option>
            ))}
          </select>
        </div>

        <ImageUploader
          label="Quick Upload to Cloud Library"
          slotKey={selectedSlot}
          value={uploadedPreviewUrl}
          mediaAssets={mediaAssets}
          onAssetUploaded={(asset) => {
            onAssetUploaded(asset);
            notify('Image uploaded to Cloud & saved to MongoDB!');
          }}
          onChange={(url) => setUploadedPreviewUrl(url)}
        />
      </div>

      <div className="adm-card" style={{ marginTop: '1.5rem' }}>
        <h3>Uploaded Cloud Assets ({mediaAssets.length})</h3>
        {mediaAssets.length === 0 ? (
          <p className="adm-muted">No images uploaded via Admin Panel yet.</p>
        ) : (
          <div className="adm-media-grid">
            {mediaAssets.map((asset) => {
              const id = asset._id || asset.id || asset.url;
              return (
                <div key={id} className="adm-media-card">
                  <img src={asset.url} alt={asset.title || 'Uploaded'} />
                  <div className="adm-media-card-body">
                    <strong>{asset.title || asset.slotKey}</strong>
                    <span>
                      <Ruler size={12} /> {asset.width}×{asset.height} px ({asset.provider})
                    </span>
                    <div className="adm-media-card-actions">
                      <button
                        type="button"
                        className="adm-btn adm-btn-outline"
                        onClick={() => {
                          navigator.clipboard?.writeText(asset.url);
                          setCopiedId(id);
                          setTimeout(() => setCopiedId(null), 1500);
                        }}
                      >
                        {copiedId === id ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedId === id ? 'Copied' : 'Copy URL'}</span>
                      </button>
                      <button
                        type="button"
                        className="adm-icon-btn danger"
                        onClick={() => handleDelete(asset)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="adm-card" style={{ marginTop: '1.5rem' }}>
        <h3>Exact Image Size Reference Chart (All Website Slots)</h3>
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Website Placement</th>
                <th>Exact Fixed Size</th>
                <th>Aspect Ratio</th>
                <th>Recommended Format</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(IMAGE_SLOT_SPECS).map((sp) => (
                <tr key={sp.key}>
                  <td>
                    <strong>{sp.label}</strong>
                  </td>
                  <td>
                    <code>
                      {sp.width} × {sp.height} px
                    </code>
                  </td>
                  <td>{sp.ratioLabel}</td>
                  <td>{sp.formats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
