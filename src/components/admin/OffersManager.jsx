import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Sparkles, ArrowLeft, Save } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

const BASE_PLACEMENTS = [
  { key: 'top-bar', label: 'Top Announcement Bar (Site-Wide)' },
  { key: 'popup', label: 'Festival Popup Modal (On Visit)' },
  { key: 'home-hero', label: 'Home Page — Above Hero' },
  { key: 'home-banner', label: 'Home Page — Below Hero' },
  { key: 'services', label: 'Services Page Top Banner' },
  { key: 'blog', label: 'Blog Page Top Banner' },
  { key: 'about', label: 'About Page Top Banner' },
  { key: 'gallery', label: 'Gallery Page Top Banner' },
  { key: 'testimonials', label: 'Testimonials Page Top Banner' },
  { key: 'contact', label: 'Contact Page Top Banner' },
  { key: 'all-pages', label: 'All Sub-Pages Banner' }
];

function createEmptyOffer() {
  return {
    title: '',
    badge: 'Festival Special',
    subtitle: '',
    description: '',
    discountText: '20% OFF',
    promoCode: '',
    image: '',
    ctaText: 'Claim Offer Now',
    ctaAction: 'booking',
    ctaUrl: '',
    themeVariant: 'gold-luxury',
    placements: ['top-bar', 'home-banner'],
    startDate: '',
    endDate: '',
    isActive: true,
    priority: 1
  };
}

export default function OffersManager({
  items = [],
  treatments = [],
  mediaAssets = [],
  onAssetUploaded,
  onReload,
  notify
}) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const togglePlacement = (key) => {
    const current = editing.placements || [];
    const next = current.includes(key)
      ? current.filter((p) => p !== key)
      : [...current, key];
    setEditing({ ...editing, placements: next });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.title.trim()) {
      notify('Offer title is required', 'error');
      return;
    }
    setSaving(true);
    try {
      if (editing._id || editing.id) {
        await api.updateItem('offers', editing._id || editing.id, editing);
        notify('Festival offer updated!');
      } else {
        await api.createItem('offers', editing);
        notify('Festival offer created and live on selected pages!');
      }
      setEditing(null);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (offer) => {
    try {
      await api.updateItem('offers', offer._id || offer.id, { isActive: !offer.isActive });
      notify(offer.isActive ? 'Offer paused' : 'Offer activated!');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async (offer) => {
    if (!window.confirm(`Delete offer "${offer.title}"?`)) return;
    try {
      await api.deleteItem('offers', offer._id || offer.id);
      notify('Offer deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (editing) {
    const isPopupSelected = (editing.placements || []).includes('popup');
    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditing(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to All Offers</span>
          </button>
          <h2>{editing._id ? 'Edit Festival / Promo Offer' : 'Create New Festival Offer'}</h2>
        </div>

        <form onSubmit={handleSave} className="adm-card adm-form-stack">
          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Offer Title *</label>
              <input
                type="text"
                className="adm-input"
                placeholder="e.g. Diwali Smile Makeover Celebration"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Offer Badge / Label</label>
              <input
                type="text"
                className="adm-input"
                placeholder="e.g. Diwali Special / Festive Offer"
                value={editing.badge || ''}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Discount Highlight</label>
              <input
                type="text"
                className="adm-input"
                placeholder="e.g. 25% OFF / Free Checkup"
                value={editing.discountText || ''}
                onChange={(e) => setEditing({ ...editing, discountText: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Promo Code (Optional)</label>
              <input
                type="text"
                className="adm-input"
                placeholder="e.g. SMILE25"
                value={editing.promoCode || ''}
                onChange={(e) => setEditing({ ...editing, promoCode: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Banner Color Theme</label>
              <select
                className="adm-select"
                value={editing.themeVariant || 'gold-luxury'}
                onChange={(e) => setEditing({ ...editing, themeVariant: e.target.value })}
              >
                <option value="gold-luxury">Champagne Gold Luxury</option>
                <option value="espresso-dark">Deep Espresso Dark</option>
                <option value="teal-clinical">Clinical Teal</option>
                <option value="festive-warm">Festive Warm Marigold</option>
              </select>
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Subtitle</label>
            <input
              type="text"
              className="adm-input"
              placeholder="Short catchy line..."
              value={editing.subtitle || ''}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
            />
          </div>

          <div className="adm-field">
            <label className="adm-label">Full Offer Details</label>
            <textarea
              className="adm-textarea"
              rows={2}
              value={editing.description || ''}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            />
          </div>

          <ImageUploader
            label="Offer Banner / Popup Photo"
            slotKey={isPopupSelected ? 'offer-popup' : 'offer-banner'}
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

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Button Text</label>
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
                <option value="booking">Open Appointment Booking (Pre-filled)</option>
                <option value="whatsapp">Open WhatsApp with Offer Message</option>
                <option value="url">Open Custom Link / Page</option>
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Custom Link (if selected)</label>
              <input
                type="text"
                className="adm-input"
                placeholder="#/treatment/teeth-whitening"
                value={editing.ctaUrl || ''}
                onChange={(e) => setEditing({ ...editing, ctaUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Start Date (Optional)</label>
              <input
                type="date"
                className="adm-input"
                value={editing.startDate || ''}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">End Date (Optional)</label>
              <input
                type="date"
                className="adm-input"
                value={editing.endDate || ''}
                onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
              />
            </div>
            <div className="adm-field" style={{ justifyContent: 'flex-end' }}>
              <label className="adm-checkbox-row">
                <input
                  type="checkbox"
                  checked={editing.isActive !== false}
                  onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
                />
                <span>Offer Active (Visible to visitors)</span>
              </label>
            </div>
          </div>

          <div className="adm-subpanel">
            <h4>Where Should This Offer Appear? (Select Any Places)</h4>
            <div className="adm-checkbox-grid">
              {BASE_PLACEMENTS.map((p) => (
                <label key={p.key} className="adm-checkbox-chip">
                  <input
                    type="checkbox"
                    checked={(editing.placements || []).includes(p.key)}
                    onChange={() => togglePlacement(p.key)}
                  />
                  <span>{p.label}</span>
                </label>
              ))}
            </div>

            {treatments.length > 0 && (
              <>
                <h5 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>
                  Or Place on Specific Treatment Pages:
                </h5>
                <div className="adm-checkbox-grid">
                  {treatments.map((t) => {
                    const key = `treatment:${t.id}`;
                    return (
                      <label key={key} className="adm-checkbox-chip">
                        <input
                          type="checkbox"
                          checked={(editing.placements || []).includes(key)}
                          onChange={() => togglePlacement(key)}
                        />
                        <span>{t.name}</span>
                      </label>
                    );
                  })}
                </div>
              </>
            )}
          </div>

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
              <span>{saving ? 'Saving...' : 'Save Festival Offer'}</span>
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
          <h2>Festival Offers &amp; Website Promotions</h2>
          <p>
            Create seasonal festival offers, discounts, or camps and choose exactly where they
            appear on the website.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-primary"
          onClick={() => setEditing(createEmptyOffer())}
        >
          <Plus size={16} />
          <span>Create Festival Offer</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="adm-empty-card">
          <Sparkles size={28} style={{ color: '#C0A070', marginBottom: '0.5rem' }} />
          <p>
            No festival offers yet. Click &ldquo;Create Festival Offer&rdquo; to launch a Diwali,
            New Year, or Dental Camp promotion anywhere on your site.
          </p>
        </div>
      ) : (
        <div className="adm-cards-list">
          {items.map((offer) => (
            <div key={offer._id || offer.id} className="adm-card adm-row-card">
              {offer.image && (
                <img src={offer.image} alt={offer.title} className="adm-row-thumb" />
              )}
              <div className="adm-row-info">
                <div className="adm-row-badges">
                  <span className={`adm-tag ${offer.isActive ? 'live' : 'draft'}`}>
                    {offer.isActive ? 'Active' : 'Paused'}
                  </span>
                  {offer.discountText && <span className="adm-tag">{offer.discountText}</span>}
                  {offer.promoCode && <span className="adm-tag">Code: {offer.promoCode}</span>}
                </div>
                <h3>{offer.title}</h3>
                <p>
                  Placements:{' '}
                  <strong>{(offer.placements || []).join(', ') || 'None selected'}</strong>
                </p>
              </div>
              <div className="adm-row-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => handleToggleActive(offer)}
                >
                  {offer.isActive ? 'Pause' : 'Activate'}
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => setEditing(JSON.parse(JSON.stringify(offer)))}
                >
                  <Edit3 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() => handleDelete(offer)}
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
