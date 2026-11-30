import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Layers, ArrowLeft, Save } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

function createEmptySection() {
  return {
    title: '',
    badge: 'Clinic Update',
    subtitle: '',
    body: '',
    bullets: [''],
    image: '',
    imagePosition: 'right',
    ctaText: 'Book Consultation',
    ctaAction: 'booking',
    ctaUrl: '',
    styleVariant: 'clean-card',
    targetPage: 'home',
    positionSlot: 'after-hero',
    order: 1,
    isActive: true
  };
}

export default function CustomSectionsManager({
  items = [],
  mediaAssets = [],
  onAssetUploaded,
  onReload,
  notify
}) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.title.trim()) {
      notify('Section title is required', 'error');
      return;
    }
    setSaving(true);
    try {
      const cleanPayload = {
        ...editing,
        bullets: (editing.bullets || []).filter(Boolean)
      };
      if (editing._id || editing.id) {
        await api.updateItem('custom-sections', editing._id || editing.id, cleanPayload);
        notify('Custom section updated!');
      } else {
        await api.createItem('custom-sections', cleanPayload);
        notify('Custom section published to website!');
      }
      setEditing(null);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (sec) => {
    if (!window.confirm(`Delete custom section "${sec.title}"?`)) return;
    try {
      await api.deleteItem('custom-sections', sec._id || sec.id);
      notify('Custom section deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (editing) {
    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditing(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to Custom Sections</span>
          </button>
          <h2>{editing._id ? 'Edit Custom Section' : 'Create Custom Page Section'}</h2>
        </div>

        <form onSubmit={handleSave} className="adm-card adm-form-stack">
          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Target Page</label>
              <select
                className="adm-select"
                value={editing.targetPage}
                onChange={(e) => setEditing({ ...editing, targetPage: e.target.value })}
              >
                <option value="home">Home Page</option>
                <option value="about">About Page</option>
                <option value="services">Services Page</option>
                <option value="gallery">Gallery Page</option>
                <option value="testimonials">Testimonials Page</option>
                <option value="blog">Blog Page</option>
                <option value="contact">Contact Page</option>
                <option value="all">Every Page</option>
              </select>
            </div>

            <div className="adm-field">
              <label className="adm-label">Exact Position on Page</label>
              <select
                className="adm-select"
                value={editing.positionSlot}
                onChange={(e) => setEditing({ ...editing, positionSlot: e.target.value })}
              >
                <option value="top">Top of Page</option>
                <option value="after-hero">After Hero Section (Home)</option>
                <option value="after-services">After Services Grid (Home)</option>
                <option value="after-why-aditi">After Why Aditi Carousel (Home)</option>
                <option value="after-about">After About Doctor Section (Home)</option>
                <option value="after-testimonials">After Testimonials (Home)</option>
                <option value="before-footer">Just Above Footer</option>
              </select>
            </div>

            <div className="adm-field">
              <label className="adm-label">Visual Style Theme</label>
              <select
                className="adm-select"
                value={editing.styleVariant}
                onChange={(e) => setEditing({ ...editing, styleVariant: e.target.value })}
              >
                <option value="clean-card">Clean Luxury Cream Card</option>
                <option value="gold-luxury">Champagne Gold Highlight</option>
                <option value="espresso-dark">Deep Espresso Dark</option>
                <option value="teal-clinical">Clinical Teal Accent</option>
              </select>
            </div>
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Section Heading *</label>
              <input
                type="text"
                className="adm-input"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Top Eyebrow Badge</label>
              <input
                type="text"
                className="adm-input"
                value={editing.badge || ''}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Subtitle</label>
            <input
              type="text"
              className="adm-input"
              value={editing.subtitle || ''}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
            />
          </div>

          <div className="adm-field">
            <label className="adm-label">Body Paragraphs</label>
            <textarea
              className="adm-textarea"
              rows={4}
              value={editing.body || ''}
              onChange={(e) => setEditing({ ...editing, body: e.target.value })}
            />
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Bullet Points (Optional)</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({ ...editing, bullets: [...(editing.bullets || []), ''] })
                }
              >
                + Add Bullet
              </button>
            </div>
            {(editing.bullets || []).map((b, idx) => (
              <div key={idx} className="adm-inline-pair single">
                <input
                  type="text"
                  className="adm-input"
                  value={b}
                  onChange={(e) => {
                    const next = [...editing.bullets];
                    next[idx] = e.target.value;
                    setEditing({ ...editing, bullets: next });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      bullets: editing.bullets.filter((_, i) => i !== idx)
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="adm-field">
            <label className="adm-label">Image Placement</label>
            <select
              className="adm-select"
              value={editing.imagePosition || 'right'}
              onChange={(e) => setEditing({ ...editing, imagePosition: e.target.value })}
            >
              <option value="right">Image on Right Side</option>
              <option value="left">Image on Left Side</option>
              <option value="top">Wide Image Above Text</option>
              <option value="none">Text Only (No Image)</option>
            </select>
          </div>

          {editing.imagePosition !== 'none' && (
            <ImageUploader
              label="Section Feature Image"
              slotKey="custom-section"
              value={editing.image}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url, asset) =>
                setEditing({
                  ...editing,
                  image: url,
                  imagePublicId: asset?.publicId || editing.imagePublicId || ''
                })
              }
            />
          )}

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Button Text (Leave empty to hide)</label>
              <input
                type="text"
                className="adm-input"
                value={editing.ctaText || ''}
                onChange={(e) => setEditing({ ...editing, ctaText: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Button Action</label>
              <select
                className="adm-select"
                value={editing.ctaAction || 'booking'}
                onChange={(e) => setEditing({ ...editing, ctaAction: e.target.value })}
              >
                <option value="booking">Scroll / Go to Appointment Booking</option>
                <option value="whatsapp">Open WhatsApp Chat</option>
                <option value="url">Custom Link / Hash Route</option>
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Custom Link (if selected)</label>
              <input
                type="text"
                className="adm-input"
                value={editing.ctaUrl || ''}
                onChange={(e) => setEditing({ ...editing, ctaUrl: e.target.value })}
              />
            </div>
          </div>

          <label className="adm-checkbox-row">
            <input
              type="checkbox"
              checked={editing.isActive !== false}
              onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
            />
            <span>Section Active (Visible on website)</span>
          </label>

          <div className="adm-form-footer">
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Custom Section'}</span>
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
          <h2>Custom Section Builder</h2>
          <p>
            Insert new custom announcements, clinic camps, awards, or photo-text blocks anywhere on
            any page without writing code.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-primary"
          onClick={() => setEditing(createEmptySection())}
        >
          <Plus size={16} />
          <span>Add Custom Section</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="adm-empty-card">
          <Layers size={28} style={{ color: '#C0A070', marginBottom: '0.5rem' }} />
          <p>No custom sections created yet. Click &ldquo;Add Custom Section&rdquo; to insert one.</p>
        </div>
      ) : (
        <div className="adm-cards-list">
          {items.map((sec) => (
            <div key={sec._id || sec.id} className="adm-card adm-row-card">
              {sec.image && <img src={sec.image} alt={sec.title} className="adm-row-thumb" />}
              <div className="adm-row-info">
                <div className="adm-row-badges">
                  <span className={`adm-tag ${sec.isActive ? 'live' : 'draft'}`}>
                    {sec.isActive ? 'Active' : 'Hidden'}
                  </span>
                  <span className="adm-tag">Page: {sec.targetPage}</span>
                  <span className="adm-tag">Slot: {sec.positionSlot}</span>
                </div>
                <h3>{sec.title}</h3>
                <p>{sec.subtitle || sec.body?.slice(0, 120)}</p>
              </div>
              <div className="adm-row-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => setEditing(JSON.parse(JSON.stringify(sec)))}
                >
                  <Edit3 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() => handleDelete(sec)}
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
