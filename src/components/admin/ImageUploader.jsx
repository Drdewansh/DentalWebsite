import React, { useState, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  X,
  Loader2,
  Ruler
} from 'lucide-react';
import { getImageSpec } from '../../config/imageSpecs';
import { api } from '../../utils/api';

function readImageDimensions(file) {
  return new Promise((resolve) => {
    if (!file || !file.type.startsWith('image/')) {
      resolve(null);
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

export default function ImageUploader({
  label,
  value = '',
  onChange,
  slotKey = 'general',
  mediaAssets = [],
  onAssetUploaded,
  accept = 'image/*',
  allowVideo = false
}) {
  const spec = getImageSpec(slotKey);
  const fileInputRef = useRef(null);

  const [autoFit, setAutoFit] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [dimInfo, setDimInfo] = useState(null);
  const [showLibrary, setShowLibrary] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');

    const dims = await readImageDimensions(file);
    if (dims) {
      const exactMatch = dims.width === spec.width && dims.height === spec.height;
      setDimInfo({
        originalWidth: dims.width,
        originalHeight: dims.height,
        exactMatch
      });
    } else {
      setDimInfo(null);
    }

    setIsUploading(true);
    try {
      const result = await api.uploadMedia(file, slotKey, autoFit, label || file.name);
      onChange(result.url, result.asset);
      if (onAssetUploaded && result.asset) {
        onAssetUploaded(result.asset);
      }
    } catch (err) {
      setUploadError(err.message || 'Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="adm-uploader-card">
      <div className="adm-uploader-header">
        <div>
          <label className="adm-label" style={{ marginBottom: '2px' }}>
            {label || spec.label}
          </label>
          <div className="adm-size-spec-pill">
            <Ruler size={13} />
            <span>
              Exact Fixed Size: <strong>{spec.width} × {spec.height} px</strong> ({spec.ratioLabel})
            </span>
          </div>
        </div>
      </div>

      <p className="adm-uploader-hint">
        {spec.notes} Formats: <strong>{spec.formats}</strong>
      </p>

      <div className="adm-uploader-body">
        <div className="adm-uploader-preview">
          {value ? (
            allowVideo && /\.(mp4|webm|mov)(\?|$)/i.test(value) ? (
              <video src={value} controls className="adm-preview-media" />
            ) : (
              <img src={value} alt={label || 'Preview'} className="adm-preview-media" />
            )
          ) : (
            <div className="adm-preview-empty">
              <ImageIcon size={26} />
              <span>No image selected</span>
            </div>
          )}
        </div>

        <div className="adm-uploader-controls">
          <div className="adm-uploader-btn-row">
            <input
              ref={fileInputRef}
              type="file"
              accept={allowVideo ? 'image/*,video/*' : accept}
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              {isUploading ? <Loader2 size={15} className="adm-spin" /> : <Upload size={15} />}
              <span>{isUploading ? 'Uploading to Cloud...' : 'Upload New Photo'}</span>
            </button>

            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => setShowLibrary(true)}
            >
              <FolderOpen size={15} />
              <span>Media Library ({mediaAssets.length})</span>
            </button>
          </div>

          <label className="adm-checkbox-row">
            <input
              type="checkbox"
              checked={autoFit}
              onChange={(e) => setAutoFit(e.target.checked)}
            />
            <span>
              Auto-fit &amp; crop via Cloudinary to exact{' '}
              <strong>
                {spec.width}×{spec.height} px
              </strong>{' '}
              (keeps layout perfectly fixed)
            </span>
          </label>

          <input
            type="text"
            className="adm-input"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste direct image URL / /assets/..."
          />

          {dimInfo && (
            <div className={`adm-dim-status ${dimInfo.exactMatch ? 'ok' : 'fitted'}`}>
              {dimInfo.exactMatch ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
              <span>
                Uploaded file: {dimInfo.originalWidth}×{dimInfo.originalHeight} px{' '}
                {dimInfo.exactMatch
                  ? '— Exact size match!'
                  : autoFit
                  ? `— Auto-fitted to ${spec.width}×${spec.height} px`
                  : `— Tip: Recommended is ${spec.width}×${spec.height} px`}
              </span>
            </div>
          )}

          {uploadError && <div className="adm-error-banner">{uploadError}</div>}
        </div>
      </div>

      {showLibrary && (
        <div className="adm-modal-backdrop" onClick={() => setShowLibrary(false)}>
          <div className="adm-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>Select from Uploaded Cloud Media</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setShowLibrary(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="adm-modal-content">
              {mediaAssets.length === 0 ? (
                <p className="adm-muted">
                  No uploaded cloud assets yet. Upload an image above to save it permanently to
                  Cloudinary &amp; MongoDB.
                </p>
              ) : (
                <div className="adm-media-pick-grid">
                  {mediaAssets.map((asset) => (
                    <button
                      key={asset._id || asset.url}
                      type="button"
                      className="adm-media-pick-item"
                      onClick={() => {
                        onChange(asset.url, asset);
                        setShowLibrary(false);
                      }}
                    >
                      <img src={asset.url} alt={asset.title || 'Media'} />
                      <div className="adm-media-pick-meta">
                        <span className="adm-media-pick-title">
                          {asset.title || asset.slotKey}
                        </span>
                        <span className="adm-media-pick-dims">
                          {asset.width && asset.height
                            ? `${asset.width}×${asset.height} px`
                            : asset.recommendedSizeLabel || 'Cloud Image'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
