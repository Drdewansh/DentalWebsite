import React, { useState } from 'react';
import { Plus, Edit3, Trash2, ArrowLeft, Save, Star, Camera, Film } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

function createEmptyShowcase() {
  return {
    type: 'photo',
    badge: 'Clinic Care',
    title: '',
    desc: '',
    src: '',
    embedUrl: '',
    videoUrl: '',
    order: 99,
    isActive: true
  };
}

function createEmptyTestimonial() {
  return {
    author: '',
    text: '',
    time: 'Just now',
    badge: 'Dental Care',
    category: 'general',
    rating: 5,
    avatarColor: '#2D1A12',
    avatarImage: '',
    isFeaturedOnHome: true,
    order: 99,
    isActive: true
  };
}

export default function GalleryTestimonialsManager({
  showcaseItems = [],
  testimonials = [],
  mediaAssets = [],
  onAssetUploaded,
  onReload,
  notify
}) {
  const [tab, setTab] = useState('gallery');
  const [editingMedia, setEditingMedia] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSaveShowcase = async (e) => {
    e.preventDefault();
    if (!editingMedia.title.trim() || !editingMedia.src.trim()) {
      notify('Title and Photo/Thumbnail are required', 'error');
      return;
    }
    setSaving(true);
    try {
      if (editingMedia._id) {
        await api.updateItem('showcase', editingMedia._id, editingMedia);
        notify('Gallery item updated!');
      } else {
        await api.createItem('showcase', editingMedia);
        notify('Gallery item added!');
      }
      setEditingMedia(null);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveReview = async (e) => {
    e.preventDefault();
    if (!editingReview.author.trim() || !editingReview.text.trim()) {
      notify('Patient name and review text are required', 'error');
      return;
    }
    setSaving(true);
    try {
      if (editingReview._id || editingReview.id) {
        await api.updateItem('testimonials', editingReview._id || editingReview.id, editingReview);
        notify('Testimonial updated!');
      } else {
        await api.createItem('testimonials', editingReview);
        notify('New patient testimonial added!');
      }
      setEditingReview(null);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (editingMedia) {
    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditingMedia(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to Gallery</span>
          </button>
          <h2>{editingMedia._id ? 'Edit Gallery Item / Reel' : 'Add Gallery Photo or Reel'}</h2>
        </div>

        <form onSubmit={handleSaveShowcase} className="adm-card adm-form-stack">
          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Type</label>
              <select
                className="adm-select"
                value={editingMedia.type}
                onChange={(e) => setEditingMedia({ ...editingMedia, type: e.target.value })}
              >
                <option value="photo">Clinic / Smile Photo</option>
                <option value="video">Video Reel</option>
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Badge Tag</label>
              <input
                type="text"
                className="adm-input"
                value={editingMedia.badge || ''}
                onChange={(e) => setEditingMedia({ ...editingMedia, badge: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Title *</label>
              <input
                type="text"
                className="adm-input"
                value={editingMedia.title}
                onChange={(e) => setEditingMedia({ ...editingMedia, title: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Description</label>
            <textarea
              className="adm-textarea"
              rows={2}
              value={editingMedia.desc || ''}
              onChange={(e) => setEditingMedia({ ...editingMedia, desc: e.target.value })}
            />
          </div>

          <ImageUploader
            label={editingMedia.type === 'video' ? 'Reel Cover Thumbnail' : 'Clinic / Smile Photo'}
            slotKey={editingMedia.type === 'video' ? 'reel-thumbnail' : 'gallery-photo'}
            value={editingMedia.src}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
            onChange={(url, asset) =>
              setEditingMedia({
                ...editingMedia,
                src: url,
                imagePublicId: asset?.publicId || editingMedia.imagePublicId || ''
              })
            }
          />

          {editingMedia.type === 'video' && (
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Instagram Embed URL (Optional)</label>
                <input
                  type="text"
                  className="adm-input"
                  placeholder="https://www.instagram.com/reel/.../embed/"
                  value={editingMedia.embedUrl || ''}
                  onChange={(e) => setEditingMedia({ ...editingMedia, embedUrl: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Direct MP4 Video URL (Optional)</label>
                <input
                  type="text"
                  className="adm-input"
                  placeholder="https://res.cloudinary.com/.../video.mp4"
                  value={editingMedia.videoUrl || ''}
                  onChange={(e) => setEditingMedia({ ...editingMedia, videoUrl: e.target.value })}
                />
              </div>
            </div>
          )}

          <div className="adm-form-footer">
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => setEditingMedia(null)}
            >
              Cancel
            </button>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Item'}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (editingReview) {
    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditingReview(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to Testimonials</span>
          </button>
          <h2>{editingReview._id || editingReview.id ? 'Edit Review' : 'Add Patient Review'}</h2>
        </div>

        <form onSubmit={handleSaveReview} className="adm-card adm-form-stack">
          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Patient Name *</label>
              <input
                type="text"
                className="adm-input"
                value={editingReview.author}
                onChange={(e) => setEditingReview({ ...editingReview, author: e.target.value })}
                required
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Treatment Tag</label>
              <input
                type="text"
                className="adm-input"
                value={editingReview.badge || ''}
                onChange={(e) => setEditingReview({ ...editingReview, badge: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Category</label>
              <select
                className="adm-select"
                value={editingReview.category || 'general'}
                onChange={(e) => setEditingReview({ ...editingReview, category: e.target.value })}
              >
                <option value="general">Root Canal &amp; Care</option>
                <option value="implants">Dental Implants</option>
                <option value="cosmetic">Cosmetic &amp; Veneers</option>
                <option value="reconstruction">Crowns &amp; Full Mouth</option>
                <option value="ortho">Braces &amp; Aligners</option>
                <option value="tmj">TMJ &amp; Joint Care</option>
              </select>
            </div>
          </div>

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Time Label</label>
              <input
                type="text"
                className="adm-input"
                value={editingReview.time || ''}
                onChange={(e) => setEditingReview({ ...editingReview, time: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Rating (1–5)</label>
              <input
                type="number"
                min={1}
                max={5}
                className="adm-input"
                value={editingReview.rating || 5}
                onChange={(e) =>
                  setEditingReview({ ...editingReview, rating: Number(e.target.value) })
                }
              />
            </div>
            <div className="adm-field" style={{ justifyContent: 'flex-end' }}>
              <label className="adm-checkbox-row">
                <input
                  type="checkbox"
                  checked={editingReview.isFeaturedOnHome !== false}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, isFeaturedOnHome: e.target.checked })
                  }
                />
                <span>Show in Home Carousel</span>
              </label>
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Patient Review Text *</label>
            <textarea
              className="adm-textarea"
              rows={3}
              value={editingReview.text}
              onChange={(e) => setEditingReview({ ...editingReview, text: e.target.value })}
              required
            />
          </div>

          <ImageUploader
            label="Patient Photo Avatar (Optional)"
            slotKey="author-avatar"
            value={editingReview.avatarImage}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
            onChange={(url) => setEditingReview({ ...editingReview, avatarImage: url })}
          />

          <div className="adm-form-footer">
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => setEditingReview(null)}
            >
              Cancel
            </button>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Testimonial'}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="adm-section">
      <div className="adm-section-head">
        <div>
          <h2>Gallery, Reels &amp; Patient Testimonials</h2>
          <p>Manage your clinic photos, video reels, and Google patient reviews.</p>
        </div>
        {tab === 'gallery' ? (
          <button
            type="button"
            className="adm-btn adm-btn-primary"
            onClick={() => setEditingMedia(createEmptyShowcase())}
          >
            <Plus size={16} />
            <span>Add Photo / Reel</span>
          </button>
        ) : (
          <button
            type="button"
            className="adm-btn adm-btn-primary"
            onClick={() => setEditingReview(createEmptyTestimonial())}
          >
            <Plus size={16} />
            <span>Add Patient Review</span>
          </button>
        )}
      </div>

      <div className="adm-subtabs">
        <button
          type="button"
          className={`adm-subtab-btn ${tab === 'gallery' ? 'active' : ''}`}
          onClick={() => setTab('gallery')}
        >
          Gallery &amp; Reels ({showcaseItems.length})
        </button>
        <button
          type="button"
          className={`adm-subtab-btn ${tab === 'reviews' ? 'active' : ''}`}
          onClick={() => setTab('reviews')}
        >
          Patient Testimonials ({testimonials.length})
        </button>
      </div>

      {tab === 'gallery' ? (
        <div className="adm-cards-list">
          {showcaseItems.map((item, idx) => (
            <div key={item._id || item.id || idx} className="adm-card adm-row-card">
              <img src={item.src} alt={item.title} className="adm-row-thumb" />
              <div className="adm-row-info">
                <div className="adm-row-badges">
                  <span className="adm-tag">
                    {item.type === 'video' ? <Film size={12} /> : <Camera size={12} />}{' '}
                    {item.type === 'video' ? 'Reel' : 'Photo'}
                  </span>
                  <span className="adm-tag">{item.badge}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <div className="adm-row-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => setEditingMedia(JSON.parse(JSON.stringify(item)))}
                >
                  <Edit3 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={async () => {
                    if (!window.confirm(`Delete "${item.title}"?`)) return;
                    try {
                      await api.deleteItem('showcase', item._id || item.id);
                      notify('Gallery item deleted');
                      onReload();
                    } catch (err) {
                      notify(err.message, 'error');
                    }
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="adm-cards-list">
          {testimonials.map((rev, idx) => (
            <div key={rev._id || rev.id || idx} className="adm-card adm-row-card">
              <div className="adm-row-info">
                <div className="adm-row-badges">
                  <span className="adm-tag">
                    <Star size={12} /> {rev.rating || 5}/5
                  </span>
                  <span className="adm-tag">{rev.badge}</span>
                  {rev.isFeaturedOnHome !== false && (
                    <span className="adm-tag live">Featured on Home</span>
                  )}
                </div>
                <h3>{rev.author}</h3>
                <p>&ldquo;{rev.text}&rdquo;</p>
              </div>
              <div className="adm-row-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => setEditingReview(JSON.parse(JSON.stringify(rev)))}
                >
                  <Edit3 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={async () => {
                    if (!window.confirm(`Delete review by ${rev.author}?`)) return;
                    try {
                      await api.deleteItem('testimonials', rev._id || rev.id);
                      notify('Testimonial deleted');
                      onReload();
                    } catch (err) {
                      notify(err.message, 'error');
                    }
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
