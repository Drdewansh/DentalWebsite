import React, { useState, useEffect } from 'react';
import { Save, RotateCcw, Plus, Trash2, MapPin } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';
import { buildMapEmbedFromQuery, resolveSafeMapEmbedUrl } from '../../utils/maps';

const SUB_TABS = [
  { id: 'header', label: 'Header & Nav' },
  { id: 'hero', label: 'Home Hero Slides' },
  { id: 'home-about', label: 'Home About & Visibility' },
  { id: 'about-page', label: 'About Page' },
  { id: 'contact', label: 'Contact, Hours & Map' },
  { id: 'welcome-wa', label: 'Welcome Video & WhatsApp' },
  { id: 'footer-seo', label: 'Footer, Headers & SEO' }
];

export default function PageContentManager({
  siteConfig,
  mediaAssets = [],
  onAssetUploaded,
  onReload,
  notify
}) {
  const [subTab, setSubTab] = useState('header');
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(siteConfig || {})));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (siteConfig) {
      setDraft(JSON.parse(JSON.stringify(siteConfig)));
    }
  }, [siteConfig]);

  const updateSection = (sectionKey, patch) => {
    setDraft((prev) => ({
      ...prev,
      [sectionKey]: { ...(prev[sectionKey] || {}), ...patch }
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.updateSiteConfig(draft);
      notify('All page & site settings saved permanently!');
      onReload();
    } catch (err) {
      notify(err.message || 'Failed to save site settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all page texts and settings back to clinic defaults?')) return;
    setSaving(true);
    try {
      await api.resetSiteConfig();
      notify('Site settings restored to defaults');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const header = draft.header || {};
  const footer = draft.footer || {};
  const heroSlides = Array.isArray(draft.heroSlides) ? draft.heroSlides : [];
  const homeAbout = draft.homeAbout || {};
  const aboutPage = draft.aboutPage || {};
  const contact = draft.contactSettings || {};
  const welcomeModal = draft.welcomeModal || {};
  const wa = draft.floatingWhatsApp || {};
  const booking = draft.bookingSettings || {};
  const headers = draft.pageHeaders || {};
  const seo = draft.seo || {};
  const vis = draft.sectionVisibility || {};

  return (
    <div className="adm-section">
      <div className="adm-section-head">
        <div>
          <h2>All Pages &amp; Site Content Editor</h2>
          <p>
            Edit every text, photo, logo, navigation link, clinic hour, and section visibility
            across your entire website.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="adm-btn adm-btn-outline" onClick={handleReset} disabled={saving}>
            <RotateCcw size={15} />
            <span>Reset Defaults</span>
          </button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={handleSave} disabled={saving}>
            <Save size={15} />
            <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
          </button>
        </div>
      </div>

      <div className="adm-subtabs">
        {SUB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`adm-subtab-btn ${subTab === t.id ? 'active' : ''}`}
            onClick={() => setSubTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'header' && (
        <div className="adm-card adm-form-stack">
          <h3>Header Branding &amp; Top Bar</h3>
          <ImageUploader
            label="Clinic Logo (Header & Footer)"
            slotKey="clinic-logo"
            value={header.logo}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
            onChange={(url) => {
              updateSection('header', { logo: url });
              updateSection('footer', { logo: url });
            }}
          />

          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Clinic Brand Title</label>
              <input
                type="text"
                className="adm-input"
                value={header.clinicTitle || ''}
                onChange={(e) => updateSection('header', { clinicTitle: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Clinic Subtitle</label>
              <input
                type="text"
                className="adm-input"
                value={header.clinicSubtitle || ''}
                onChange={(e) => updateSection('header', { clinicSubtitle: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-grid-3">
            <div className="adm-field">
              <label className="adm-label">Header Phone Display</label>
              <input
                type="text"
                className="adm-input"
                value={header.phoneDisplay || ''}
                onChange={(e) => updateSection('header', { phoneDisplay: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Header Phone Link (tel:...)</label>
              <input
                type="text"
                className="adm-input"
                value={header.phoneHref || ''}
                onChange={(e) => updateSection('header', { phoneHref: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Book Button Label</label>
              <input
                type="text"
                className="adm-input"
                value={header.bookBtnText || ''}
                onChange={(e) => updateSection('header', { bookBtnText: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-subpanel">
            <h4>Navigation Menu Items (Rename or Show/Hide)</h4>
            {(header.navLinks || []).map((link, idx) => (
              <div key={link.page || idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  value={link.name}
                  onChange={(e) => {
                    const next = [...header.navLinks];
                    next[idx] = { ...next[idx], name: e.target.value };
                    updateSection('header', { navLinks: next });
                  }}
                />
                <input type="text" className="adm-input" value={link.href} disabled />
                <label className="adm-checkbox-row" style={{ whiteSpace: 'nowrap' }}>
                  <input
                    type="checkbox"
                    checked={link.visible !== false}
                    onChange={(e) => {
                      const next = [...header.navLinks];
                      next[idx] = { ...next[idx], visible: e.target.checked };
                      updateSection('header', { navLinks: next });
                    }}
                  />
                  <span>Show</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'hero' && (
        <div className="adm-form-stack">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Home Page Hero Slides ({heroSlides.length})</h3>
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() =>
                setDraft((prev) => ({
                  ...prev,
                  heroSlides: [
                    ...heroSlides,
                    {
                      id: `slide-${Date.now()}`,
                      titleMain: 'New Headline',
                      titleHighlight: 'highlighted text',
                      description: '',
                      subtext: '',
                      images: {
                        box1: { src: '/assets/dental_chair.png', alt: '', tag: 'Clinic' },
                        box2: { src: '/assets/client_photo_2.webp', alt: '', tag: 'Care' },
                        box3: { src: '/assets/client_photo_1.webp', alt: '', tag: 'Suite' }
                      }
                    }
                  ]
                }))
              }
            >
              <Plus size={15} />
              <span>Add Hero Slide</span>
            </button>
          </div>

          {heroSlides.map((slide, idx) => {
            const updateSlide = (patch) => {
              const next = [...heroSlides];
              next[idx] = { ...next[idx], ...patch };
              setDraft((prev) => ({ ...prev, heroSlides: next }));
            };
            const updateSlideImg = (boxKey, patch) => {
              const next = [...heroSlides];
              const imgs = { ...(next[idx].images || {}) };
              imgs[boxKey] = { ...(imgs[boxKey] || {}), ...patch };
              next[idx] = { ...next[idx], images: imgs };
              setDraft((prev) => ({ ...prev, heroSlides: next }));
            };

            return (
              <div key={slide.id || idx} className="adm-card adm-form-stack">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4>Hero Slide #{idx + 1}</h4>
                  {heroSlides.length > 1 && (
                    <button
                      type="button"
                      className="adm-icon-btn danger"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          heroSlides: heroSlides.filter((_, i) => i !== idx)
                        }))
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Main Headline Line 1</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={slide.titleMain || ''}
                      onChange={(e) => updateSlide({ titleMain: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Highlighted Gold Phrase</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={slide.titleHighlight || ''}
                      onChange={(e) => updateSlide({ titleHighlight: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <label className="adm-label">Hero Description</label>
                  <textarea
                    className="adm-textarea"
                    rows={2}
                    value={slide.description || ''}
                    onChange={(e) => updateSlide({ description: e.target.value })}
                  />
                </div>

                <ImageUploader
                  label={`Slide ${idx + 1} — Box 1 (Main Large Left Photo)`}
                  slotKey="hero-box-1"
                  value={slide.images?.box1?.src}
                  mediaAssets={mediaAssets}
                  onAssetUploaded={onAssetUploaded}
                  onChange={(url) => updateSlideImg('box1', { src: url })}
                />
                <div className="adm-field">
                  <label className="adm-label">Box 1 Label Tag</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={slide.images?.box1?.tag || ''}
                    onChange={(e) => updateSlideImg('box1', { tag: e.target.value })}
                  />
                </div>

                <ImageUploader
                  label={`Slide ${idx + 1} — Box 2 (Top Right Photo)`}
                  slotKey="hero-box-side"
                  value={slide.images?.box2?.src}
                  mediaAssets={mediaAssets}
                  onAssetUploaded={onAssetUploaded}
                  onChange={(url) => updateSlideImg('box2', { src: url })}
                />
                <div className="adm-field">
                  <label className="adm-label">Box 2 Label Tag</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={slide.images?.box2?.tag || ''}
                    onChange={(e) => updateSlideImg('box2', { tag: e.target.value })}
                  />
                </div>

                <ImageUploader
                  label={`Slide ${idx + 1} — Box 3 (Bottom Right Photo)`}
                  slotKey="hero-box-side"
                  value={slide.images?.box3?.src}
                  mediaAssets={mediaAssets}
                  onAssetUploaded={onAssetUploaded}
                  onChange={(url) => updateSlideImg('box3', { src: url })}
                />
                <div className="adm-field">
                  <label className="adm-label">Box 3 Label Tag</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={slide.images?.box3?.tag || ''}
                    onChange={(e) => updateSlideImg('box3', { tag: e.target.value })}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'home-about' && (
        <div className="adm-form-stack">
          <div className="adm-card adm-form-stack">
            <h3>Home Page Section Visibility (Show / Hide Sections)</h3>
            <div className="adm-checkbox-grid">
              {[
                ['showWelcomeVideo', 'Welcome Video Popup on Entry'],
                ['showHero', 'Hero Banner Section'],
                ['showServices', 'Dental Services Grid'],
                ['showWhyAditi', 'Why Aditi Reels & Photos Marquee'],
                ['showAbout', 'About Dr. Aditi Section'],
                ['showTestimonials', 'Patient Testimonials Carousel'],
                ['showBooking', 'Appointment Booking Form'],
                ['showContact', 'Contact Info & Google Map'],
                ['showFloatingWhatsApp', 'Floating Archer & WhatsApp Button']
              ].map(([key, label]) => (
                <label key={key} className="adm-checkbox-chip">
                  <input
                    type="checkbox"
                    checked={vis[key] !== false}
                    onChange={(e) => updateSection('sectionVisibility', { [key]: e.target.checked })}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="adm-card adm-form-stack">
            <h3>Home Page &ldquo;About Dr. Aditi&rdquo; Section</h3>
            <ImageUploader
              label="Doctor Photo (Home About Section)"
              slotKey="about-doctor"
              value={homeAbout.image}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url) => updateSection('homeAbout', { image: url })}
            />
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Section Tag</label>
                <input
                  type="text"
                  className="adm-input"
                  value={homeAbout.tag || ''}
                  onChange={(e) => updateSection('homeAbout', { tag: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Heading</label>
                <input
                  type="text"
                  className="adm-input"
                  value={homeAbout.name || ''}
                  onChange={(e) => updateSection('homeAbout', { name: e.target.value })}
                />
              </div>
            </div>
            <div className="adm-field">
              <label className="adm-label">Subtitle / Degrees</label>
              <input
                type="text"
                className="adm-input"
                value={homeAbout.subtitle || ''}
                onChange={(e) => updateSection('homeAbout', { subtitle: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Bio Paragraphs (One per blank line)</label>
              <textarea
                className="adm-textarea"
                rows={4}
                value={(homeAbout.paragraphs || []).join('\n\n')}
                onChange={(e) =>
                  updateSection('homeAbout', {
                    paragraphs: e.target.value.split(/\n\s*\n/).filter(Boolean)
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {subTab === 'about-page' && (
        <div className="adm-card adm-form-stack">
          <h3>Dedicated &ldquo;About Dr. Aditi&rdquo; Page</h3>
          <ImageUploader
            label="Doctor Portrait on About Page"
            slotKey="about-doctor"
            value={aboutPage.heroImage}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
            onChange={(url) => updateSection('aboutPage', { heroImage: url })}
          />
          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Doctor Name</label>
              <input
                type="text"
                className="adm-input"
                value={aboutPage.doctorName || ''}
                onChange={(e) => updateSection('aboutPage', { doctorName: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Credentials Line</label>
              <input
                type="text"
                className="adm-input"
                value={aboutPage.credentials || ''}
                onChange={(e) => updateSection('aboutPage', { credentials: e.target.value })}
              />
            </div>
          </div>
          <div className="adm-field">
            <label className="adm-label">Biography Paragraphs (Separate with empty line)</label>
            <textarea
              className="adm-textarea"
              rows={5}
              value={(aboutPage.bioParagraphs || []).join('\n\n')}
              onChange={(e) =>
                updateSection('aboutPage', {
                  bioParagraphs: e.target.value.split(/\n\s*\n/).filter(Boolean)
                })
              }
            />
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Academic Milestones &amp; Specializations</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  updateSection('aboutPage', {
                    milestones: [
                      ...(aboutPage.milestones || []),
                      { year: '', title: '', desc: '' }
                    ]
                  })
                }
              >
                + Add Milestone
              </button>
            </div>
            {(aboutPage.milestones || []).map((m, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Badge (e.g. KGMU Alumni)"
                  value={m.year}
                  onChange={(e) => {
                    const next = [...aboutPage.milestones];
                    next[idx] = { ...next[idx], year: e.target.value };
                    updateSection('aboutPage', { milestones: next });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Title"
                  value={m.title}
                  onChange={(e) => {
                    const next = [...aboutPage.milestones];
                    next[idx] = { ...next[idx], title: e.target.value };
                    updateSection('aboutPage', { milestones: next });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Description"
                  value={m.desc}
                  onChange={(e) => {
                    const next = [...aboutPage.milestones];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    updateSection('aboutPage', { milestones: next });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    updateSection('aboutPage', {
                      milestones: aboutPage.milestones.filter((_, i) => i !== idx)
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'contact' && (
        <div className="adm-card adm-form-stack">
          <h3>Contact Details, Clinic Hours &amp; Map</h3>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Phone Display</label>
              <input
                type="text"
                className="adm-input"
                value={contact.phoneDisplay || ''}
                onChange={(e) => updateSection('contactSettings', { phoneDisplay: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Official Email</label>
              <input
                type="email"
                className="adm-input"
                value={contact.email || ''}
                onChange={(e) => updateSection('contactSettings', { email: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Full Clinic Address</label>
            <input
              type="text"
              className="adm-input"
              value={contact.address || ''}
              onChange={(e) => updateSection('contactSettings', { address: e.target.value })}
            />
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Google Maps Share Link</label>
              <input
                type="text"
                className="adm-input"
                value={contact.mapsLink || ''}
                onChange={(e) => updateSection('contactSettings', { mapsLink: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">
                Google Maps Embed URL (or paste full &lt;iframe&gt; embed code)
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="adm-input"
                  style={{ flex: 1 }}
                  value={contact.mapsEmbedUrl || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const match = val.match(/src=["']([^"']+)["']/i);
                    updateSection('contactSettings', {
                      mapsEmbedUrl: match && match[1] ? match[1] : val
                    });
                  }}
                />
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() =>
                    updateSection('contactSettings', {
                      mapsEmbedUrl: buildMapEmbedFromQuery(
                        `Dr Aditi's Dental & Maxillofacial Clinic, ${contact.address || ''}`
                      )
                    })
                  }
                >
                  <MapPin size={14} />
                  <span>Generate from Address</span>
                </button>
              </div>
            </div>
          </div>

          <div className="adm-subpanel">
            <h4>Live Map Preview</h4>
            <div style={{ borderRadius: '12px', overflow: 'hidden', height: '240px', border: '1px solid #DDD3C4' }}>
              <iframe
                src={resolveSafeMapEmbedUrl(contact.mapsEmbedUrl, contact.address)}
                width="100%"
                height="240"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Admin Map Preview"
              />
            </div>
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Clinic Timings</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  updateSection('contactSettings', {
                    hours: [...(contact.hours || []), { days: '', time: '' }]
                  })
                }
              >
                + Add Timing Row
              </button>
            </div>
            {(contact.hours || []).map((h, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Days (e.g. Monday – Saturday)"
                  value={h.days}
                  onChange={(e) => {
                    const next = [...contact.hours];
                    next[idx] = { ...next[idx], days: e.target.value };
                    updateSection('contactSettings', { hours: next });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Hours"
                  value={h.time}
                  onChange={(e) => {
                    const next = [...contact.hours];
                    next[idx] = { ...next[idx], time: e.target.value };
                    updateSection('contactSettings', { hours: next });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    updateSection('contactSettings', {
                      hours: contact.hours.filter((_, i) => i !== idx)
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'welcome-wa' && (
        <div className="adm-form-stack">
          <div className="adm-card adm-form-stack">
            <h3>Welcome Video Entry Popup</h3>
            <label className="adm-checkbox-row">
              <input
                type="checkbox"
                checked={welcomeModal.enabled !== false}
                onChange={(e) => updateSection('welcomeModal', { enabled: e.target.checked })}
              />
              <span>Show Welcome Video Modal when visitors open the website</span>
            </label>
            <div className="adm-grid-3">
              <div className="adm-field">
                <label className="adm-label">Greeting Line 1</label>
                <input
                  type="text"
                  className="adm-input"
                  value={welcomeModal.greetingLine1 || ''}
                  onChange={(e) => updateSection('welcomeModal', { greetingLine1: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Greeting Line 2</label>
                <input
                  type="text"
                  className="adm-input"
                  value={welcomeModal.greetingLine2 || ''}
                  onChange={(e) => updateSection('welcomeModal', { greetingLine2: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Clinic Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={welcomeModal.clinicTitle || ''}
                  onChange={(e) => updateSection('welcomeModal', { clinicTitle: e.target.value })}
                />
              </div>
            </div>
            <ImageUploader
              label="Welcome Video (MP4/WebM) or URL"
              slotKey="reel-thumbnail"
              allowVideo
              value={welcomeModal.videoUrl}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
              onChange={(url) => updateSection('welcomeModal', { videoUrl: url })}
            />
          </div>

          <div className="adm-card adm-form-stack">
            <h3>Floating WhatsApp &amp; Booking Form Text</h3>
            <div className="adm-grid-3">
              <div className="adm-field">
                <label className="adm-label">WhatsApp Number (with 91)</label>
                <input
                  type="text"
                  className="adm-input"
                  value={wa.whatsappNumber || ''}
                  onChange={(e) => updateSection('floatingWhatsApp', { whatsappNumber: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Floating Bubble Text</label>
                <input
                  type="text"
                  className="adm-input"
                  value={wa.bubbleText || ''}
                  onChange={(e) => updateSection('floatingWhatsApp', { bubbleText: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Booking Form Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={booking.title || ''}
                  onChange={(e) => updateSection('bookingSettings', { title: e.target.value })}
                />
              </div>
            </div>
            <div className="adm-field">
              <label className="adm-label">Prefilled WhatsApp Message</label>
              <input
                type="text"
                className="adm-input"
                value={wa.prefilledMessage || ''}
                onChange={(e) => updateSection('floatingWhatsApp', { prefilledMessage: e.target.value })}
              />
            </div>
          </div>
        </div>
      )}

      {subTab === 'footer-seo' && (
        <div className="adm-form-stack">
          <div className="adm-card adm-form-stack">
            <h3>Footer Content &amp; Social Links</h3>
            <div className="adm-field">
              <label className="adm-label">Footer Clinic Description</label>
              <textarea
                className="adm-textarea"
                rows={2}
                value={footer.brandDescription || ''}
                onChange={(e) => updateSection('footer', { brandDescription: e.target.value })}
              />
            </div>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Instagram Profile URL</label>
                <input
                  type="text"
                  className="adm-input"
                  value={footer.instagramUrl || ''}
                  onChange={(e) => updateSection('footer', { instagramUrl: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Copyright Line</label>
                <input
                  type="text"
                  className="adm-input"
                  value={footer.copyrightSuffix || ''}
                  onChange={(e) => updateSection('footer', { copyrightSuffix: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="adm-card adm-form-stack">
            <h3>Section Headings &amp; SEO Meta Tags</h3>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label className="adm-label">Services Section Heading</label>
                <input
                  type="text"
                  className="adm-input"
                  value={headers.servicesTitle || ''}
                  onChange={(e) => updateSection('pageHeaders', { servicesTitle: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Why Aditi Section Heading</label>
                <input
                  type="text"
                  className="adm-input"
                  value={headers.whyAditiTitle || ''}
                  onChange={(e) => updateSection('pageHeaders', { whyAditiTitle: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Testimonials Heading</label>
                <input
                  type="text"
                  className="adm-input"
                  value={headers.testimonialsTitle || ''}
                  onChange={(e) => updateSection('pageHeaders', { testimonialsTitle: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Blog Page Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={headers.blogTitle || ''}
                  onChange={(e) => updateSection('pageHeaders', { blogTitle: e.target.value })}
                />
              </div>
            </div>

            <div className="adm-field">
              <label className="adm-label">Browser Tab / Google SEO Title</label>
              <input
                type="text"
                className="adm-input"
                value={seo.siteTitle || ''}
                onChange={(e) => updateSection('seo', { siteTitle: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">SEO Meta Description</label>
              <textarea
                className="adm-textarea"
                rows={2}
                value={seo.metaDescription || ''}
                onChange={(e) => updateSection('seo', { metaDescription: e.target.value })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
