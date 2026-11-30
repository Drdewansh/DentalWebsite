import React, { useState } from 'react';
import { Plus, Edit3, Trash2, ArrowLeft, Save } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

function createEmptyTreatment() {
  return {
    name: '',
    shortName: '',
    category: 'general',
    cardImage: '/assets/treatments/dental-implant.jpg',
    cardShortDesc: '',
    cardFullDesc: '',
    isActive: true,
    isFeaturedOnHome: true,
    order: 99,
    hero: {
      title: '',
      subtitle: '',
      ctaText: 'Book Consultation',
      image: '/assets/treatments/dental-implant.jpg'
    },
    quote: {
      patientImage: '/assets/client_photo_1.webp',
      headline: '',
      p1: '',
      p2: ''
    },
    benefitSection: {
      title: 'Who Can Benefit',
      subtitle: 'People who have:',
      conditions: [{ title: '', desc: '' }]
    },
    whyChoose: {
      title: "Why Choose Dr. Aditi's Clinic?",
      subtitle: '',
      image: '/assets/client_photo_2.webp',
      features: [{ title: '', desc: '' }]
    }
  };
}

export default function TreatmentsManager({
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
    if (!editing.name.trim()) {
      notify('Treatment name is required', 'error');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...editing,
        benefitSection: {
          ...(editing.benefitSection || {}),
          conditions: (editing.benefitSection?.conditions || []).filter((c) => c.title || c.desc)
        },
        whyChoose: {
          ...(editing.whyChoose || {}),
          features: (editing.whyChoose?.features || []).filter((f) => f.title || f.desc)
        }
      };

      if (editing._id || editing.id) {
        await api.updateItem('treatments', editing._id || editing.id, payload);
        notify('Treatment updated!');
      } else {
        await api.createItem('treatments', payload);
        notify('New treatment added to website!');
      }
      setEditing(null);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (t) => {
    if (!window.confirm(`Delete treatment "${t.name}"?`)) return;
    try {
      await api.deleteItem('treatments', t._id || t.id);
      notify('Treatment deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (editing) {
    const hero = editing.hero || {};
    const quote = editing.quote || {};
    const benefitSection = editing.benefitSection || {};
    const whyChoose = editing.whyChoose || {};

    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditing(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to All Treatments</span>
          </button>
          <h2>{editing._id || editing.id ? `Edit: ${editing.name}` : 'Add New Treatment'}</h2>
        </div>

        <form onSubmit={handleSave} className="adm-card adm-form-stack">
          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Treatment Name *</label>
              <input
                type="text"
                className="adm-input"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                required
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Short Label</label>
              <input
                type="text"
                className="adm-input"
                value={editing.shortName || ''}
                onChange={(e) => setEditing({ ...editing, shortName: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Category</label>
              <select
                className="adm-select"
                value={editing.category || 'general'}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              >
                <option value="implants">Implants &amp; Surgery</option>
                <option value="cosmetic">Cosmetic &amp; Whitening</option>
                <option value="ortho">Braces &amp; Aligners</option>
                <option value="general">General &amp; Preventive</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <label className="adm-checkbox-row">
              <input
                type="checkbox"
                checked={editing.isActive !== false}
                onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
              />
              <span>Visible on Website</span>
            </label>
            <label className="adm-checkbox-row">
              <input
                type="checkbox"
                checked={editing.isFeaturedOnHome !== false}
                onChange={(e) => setEditing({ ...editing, isFeaturedOnHome: e.target.checked })}
              />
              <span>Show on Home Services Grid</span>
            </label>
          </div>

          <ImageUploader
            label="Service Card Thumbnail"
            slotKey="treatment-card"
            value={editing.cardImage}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
            onChange={(url) => setEditing({ ...editing, cardImage: url })}
          />

          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Card Short Description</label>
              <textarea
                className="adm-textarea"
                rows={2}
                value={editing.cardShortDesc || ''}
                onChange={(e) => setEditing({ ...editing, cardShortDesc: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Card Hover Full Description</label>
              <textarea
                className="adm-textarea"
                rows={2}
                value={editing.cardFullDesc || ''}
                onChange={(e) => setEditing({ ...editing, cardFullDesc: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-subpanel">
            <h4>Dedicated Treatment Page — Hero Banner</h4>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Page Hero Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={hero.title || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, hero: { ...hero, title: e.target.value } })
                  }
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Hero CTA Button Text</label>
                <input
                  type="text"
                  className="adm-input"
                  value={hero.ctaText || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, hero: { ...hero, ctaText: e.target.value } })
                  }
                />
              </div>
            </div>
            <div className="adm-field">
              <label className="adm-label">Hero Subtitle</label>
              <textarea
                className="adm-textarea"
                rows={2}
                value={hero.subtitle || ''}
                onChange={(e) =>
                  setEditing({ ...editing, hero: { ...hero, subtitle: e.target.value } })
                }
              />
            </div>
            <ImageUploader
              label="Treatment Detail Hero Image"
              slotKey="treatment-hero"
              value={hero.image}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url) =>
                setEditing({ ...editing, hero: { ...hero, image: url } })
              }
            />
          </div>

          <div className="adm-subpanel">
            <h4>Dedicated Treatment Page — Patient Experience / Quote</h4>
            <ImageUploader
              label="Patient Smile / Experience Photo"
              slotKey="treatment-quote"
              value={quote.patientImage}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url) =>
                setEditing({ ...editing, quote: { ...quote, patientImage: url } })
              }
            />
            <div className="adm-field">
              <label className="adm-label">Quote Headline</label>
              <input
                type="text"
                className="adm-input"
                value={quote.headline || ''}
                onChange={(e) =>
                  setEditing({ ...editing, quote: { ...quote, headline: e.target.value } })
                }
              />
            </div>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Paragraph 1</label>
                <textarea
                  className="adm-textarea"
                  rows={3}
                  value={quote.p1 || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, quote: { ...quote, p1: e.target.value } })
                  }
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Paragraph 2</label>
                <textarea
                  className="adm-textarea"
                  rows={3}
                  value={quote.p2 || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, quote: { ...quote, p2: e.target.value } })
                  }
                />
              </div>
            </div>
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Who Can Benefit (Conditions)</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    benefitSection: {
                      ...benefitSection,
                      conditions: [...(benefitSection.conditions || []), { title: '', desc: '' }]
                    }
                  })
                }
              >
                + Add Condition
              </button>
            </div>
            {(benefitSection.conditions || []).map((c, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Condition title"
                  value={c.title || ''}
                  onChange={(e) => {
                    const next = [...(benefitSection.conditions || [])];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setEditing({
                      ...editing,
                      benefitSection: { ...benefitSection, conditions: next }
                    });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Short description"
                  value={c.desc || ''}
                  onChange={(e) => {
                    const next = [...(benefitSection.conditions || [])];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    setEditing({
                      ...editing,
                      benefitSection: { ...benefitSection, conditions: next }
                    });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      benefitSection: {
                        ...benefitSection,
                        conditions: benefitSection.conditions.filter((_, i) => i !== idx)
                      }
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Why Choose Us Features &amp; Study Image</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    whyChoose: {
                      ...whyChoose,
                      features: [...(whyChoose.features || []), { title: '', desc: '' }]
                    }
                  })
                }
              >
                + Add Feature
              </button>
            </div>
            <ImageUploader
              label="Why Choose Section Study Photo"
              slotKey="treatment-why"
              value={whyChoose.image}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url) =>
                setEditing({ ...editing, whyChoose: { ...whyChoose, image: url } })
              }
            />
            {(whyChoose.features || []).map((f, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Feature title"
                  value={f.title || ''}
                  onChange={(e) => {
                    const next = [...(whyChoose.features || [])];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setEditing({ ...editing, whyChoose: { ...whyChoose, features: next } });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Feature description"
                  value={f.desc || ''}
                  onChange={(e) => {
                    const next = [...(whyChoose.features || [])];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    setEditing({ ...editing, whyChoose: { ...whyChoose, features: next } });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      whyChoose: {
                        ...whyChoose,
                        features: whyChoose.features.filter((_, i) => i !== idx)
                      }
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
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
              <span>{saving ? 'Saving...' : 'Save Treatment'}</span>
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
          <h2>Dental Treatments &amp; Service Pages</h2>
          <p>
            Create new dental services or edit any existing treatment card and full detail page.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-primary"
          onClick={() => setEditing(createEmptyTreatment())}
        >
          <Plus size={16} />
          <span>Add New Treatment</span>
        </button>
      </div>

      <div className="adm-cards-list">
        {items.map((t) => (
          <div key={t._id || t.id} className="adm-card adm-row-card">
            <img
              src={t.cardImage || t.hero?.image || '/assets/treatments/root-canal.jpg'}
              alt={t.name}
              className="adm-row-thumb"
            />
            <div className="adm-row-info">
              <div className="adm-row-badges">
                <span className={`adm-tag ${t.isActive !== false ? 'live' : 'draft'}`}>
                  {t.isActive !== false ? 'Active' : 'Hidden'}
                </span>
                <span className="adm-tag">{t.category}</span>
              </div>
              <h3>{t.name}</h3>
              <p>{t.cardShortDesc || t.hero?.subtitle}</p>
            </div>
            <div className="adm-row-actions">
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() => setEditing(JSON.parse(JSON.stringify(t)))}
              >
                <Edit3 size={14} />
                <span>Edit</span>
              </button>
              <button
                type="button"
                className="adm-icon-btn danger"
                onClick={() => handleDelete(t)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
