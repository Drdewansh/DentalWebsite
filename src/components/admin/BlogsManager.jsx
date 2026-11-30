import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Eye, EyeOff, ArrowLeft, Save } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { api } from '../../utils/api';

function createEmptyBlog() {
  return {
    title: '',
    subtitle: '',
    category: 'Dental Care',
    tag: 'Expert Guide',
    type: 'guide',
    date: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }),
    readTime: '4 min read',
    image: '/assets/treatments/cosmetic-dentistry.jpg',
    author: {
      name: 'Dr. Aditi Mishra',
      role: 'BDS, MDS (Prosthodontics, KGMU Lucknow)',
      avatar: '/assets/dr-aditi.png'
    },
    excerpt: '',
    caseHighlights: [{ label: 'Treatment Focus', val: '' }],
    content: {
      introduction: '',
      patientBackground: '',
      diagnosis: [''],
      treatmentSteps: [{ step: 'Step 1', desc: '' }],
      clinicalTakeaway: '',
      postCareAdvice: ['']
    },
    status: 'published',
    order: 0
  };
}

export default function BlogsManager({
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
      notify('Blog title is required', 'error');
      return;
    }
    setSaving(true);
    try {
      const cleanPayload = {
        ...editing,
        caseHighlights: (editing.caseHighlights || []).filter((h) => h.label || h.val),
        content: {
          ...(editing.content || {}),
          diagnosis: (editing.content?.diagnosis || []).filter(Boolean),
          treatmentSteps: (editing.content?.treatmentSteps || []).filter((s) => s.step || s.desc),
          postCareAdvice: (editing.content?.postCareAdvice || []).filter(Boolean)
        }
      };

      if (editing._id || editing.id) {
        await api.updateItem('blogs', editing._id || editing.id, cleanPayload);
        notify('Blog post updated permanently!');
      } else {
        await api.createItem('blogs', cleanPayload);
        notify('New blog post created and saved!');
      }
      setEditing(null);
      onReload();
    } catch (err) {
      notify(err.message || 'Failed to save blog post', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blog) => {
    if (!window.confirm(`Permanently delete "${blog.title}"?`)) return;
    try {
      await api.deleteItem('blogs', blog._id || blog.id);
      notify('Blog post deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleToggleStatus = async (blog) => {
    const nextStatus = blog.status === 'draft' ? 'published' : 'draft';
    try {
      await api.updateItem('blogs', blog._id || blog.id, { status: nextStatus });
      notify(`Blog marked as ${nextStatus}`);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (editing) {
    const content = editing.content || {};
    return (
      <div className="adm-section">
        <div className="adm-section-head">
          <button
            type="button"
            className="adm-btn adm-btn-outline"
            onClick={() => setEditing(null)}
          >
            <ArrowLeft size={16} />
            <span>Back to All Blogs</span>
          </button>
          <h2>{editing._id || editing.id ? 'Edit Blog / Clinical Case' : 'Create New Blog / Case'}</h2>
        </div>

        <form onSubmit={handleSave} className="adm-card adm-form-stack">
          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Article / Case Title *</label>
              <input
                type="text"
                className="adm-input"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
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
          </div>

          <div className="adm-grid-4">
            <div className="adm-field">
              <label className="adm-label">Post Type</label>
              <select
                className="adm-select"
                value={editing.type || 'guide'}
                onChange={(e) => setEditing({ ...editing, type: e.target.value })}
              >
                <option value="guide">Educational Guide</option>
                <option value="case">Clinical Case Study</option>
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Status</label>
              <select
                className="adm-select"
                value={editing.status || 'published'}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Category</label>
              <input
                type="text"
                className="adm-input"
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Tag</label>
              <input
                type="text"
                className="adm-input"
                value={editing.tag || ''}
                onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">Publish Date Label</label>
              <input
                type="text"
                className="adm-input"
                value={editing.date || ''}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Read Time</label>
              <input
                type="text"
                className="adm-input"
                value={editing.readTime || ''}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
              />
            </div>
          </div>

          <ImageUploader
            label="Blog Cover Photo"
            slotKey="blog-cover"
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

          <div className="adm-field">
            <label className="adm-label">Short Excerpt (Shown on Blog Card) *</label>
            <textarea
              className="adm-textarea"
              rows={2}
              value={editing.excerpt || ''}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              required
            />
          </div>

          <div className="adm-field">
            <label className="adm-label">Introduction Paragraph</label>
            <textarea
              className="adm-textarea"
              rows={3}
              value={content.introduction || ''}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  content: { ...content, introduction: e.target.value }
                })
              }
            />
          </div>

          <div className="adm-field">
            <label className="adm-label">Patient Background / Detailed Overview</label>
            <textarea
              className="adm-textarea"
              rows={3}
              value={content.patientBackground || ''}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  content: { ...content, patientBackground: e.target.value }
                })
              }
            />
          </div>

          {/* Case Highlights */}
          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Key Highlights / Summary Boxes</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    caseHighlights: [...(editing.caseHighlights || []), { label: '', val: '' }]
                  })
                }
              >
                + Add Highlight
              </button>
            </div>
            {(editing.caseHighlights || []).map((hl, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Label (e.g. Treatment Time)"
                  value={hl.label}
                  onChange={(e) => {
                    const next = [...editing.caseHighlights];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setEditing({ ...editing, caseHighlights: next });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Value (e.g. 2 visits)"
                  value={hl.val}
                  onChange={(e) => {
                    const next = [...editing.caseHighlights];
                    next[idx] = { ...next[idx], val: e.target.value };
                    setEditing({ ...editing, caseHighlights: next });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      caseHighlights: editing.caseHighlights.filter((_, i) => i !== idx)
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Diagnosis / Symptoms */}
          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Diagnosis Findings / Key Symptoms</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    content: {
                      ...content,
                      diagnosis: [...(content.diagnosis || []), '']
                    }
                  })
                }
              >
                + Add Point
              </button>
            </div>
            {(content.diagnosis || []).map((d, idx) => (
              <div key={idx} className="adm-inline-pair single">
                <input
                  type="text"
                  className="adm-input"
                  value={d}
                  placeholder="Diagnosis point or symptom..."
                  onChange={(e) => {
                    const next = [...(content.diagnosis || [])];
                    next[idx] = e.target.value;
                    setEditing({ ...editing, content: { ...content, diagnosis: next } });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      content: {
                        ...content,
                        diagnosis: content.diagnosis.filter((_, i) => i !== idx)
                      }
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Treatment Steps */}
          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Step-by-Step Protocol</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    content: {
                      ...content,
                      treatmentSteps: [
                        ...(content.treatmentSteps || []),
                        { step: `Step ${(content.treatmentSteps || []).length + 1}`, desc: '' }
                      ]
                    }
                  })
                }
              >
                + Add Step
              </button>
            </div>
            {(content.treatmentSteps || []).map((st, idx) => (
              <div key={idx} className="adm-inline-pair">
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Step title"
                  value={st.step}
                  onChange={(e) => {
                    const next = [...(content.treatmentSteps || [])];
                    next[idx] = { ...next[idx], step: e.target.value };
                    setEditing({ ...editing, content: { ...content, treatmentSteps: next } });
                  }}
                />
                <input
                  type="text"
                  className="adm-input"
                  placeholder="Step description"
                  value={st.desc}
                  onChange={(e) => {
                    const next = [...(content.treatmentSteps || [])];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    setEditing({ ...editing, content: { ...content, treatmentSteps: next } });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      content: {
                        ...content,
                        treatmentSteps: content.treatmentSteps.filter((_, i) => i !== idx)
                      }
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="adm-field">
            <label className="adm-label">Doctor&apos;s Clinical Takeaway Quote</label>
            <textarea
              className="adm-textarea"
              rows={2}
              value={content.clinicalTakeaway || ''}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  content: { ...content, clinicalTakeaway: e.target.value }
                })
              }
            />
          </div>

          <div className="adm-subpanel">
            <div className="adm-subpanel-head">
              <h4>Post-Care / Prevention Advice</h4>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() =>
                  setEditing({
                    ...editing,
                    content: {
                      ...content,
                      postCareAdvice: [...(content.postCareAdvice || []), '']
                    }
                  })
                }
              >
                + Add Tip
              </button>
            </div>
            {(content.postCareAdvice || []).map((tip, idx) => (
              <div key={idx} className="adm-inline-pair single">
                <input
                  type="text"
                  className="adm-input"
                  value={tip}
                  placeholder="Post-care tip..."
                  onChange={(e) => {
                    const next = [...(content.postCareAdvice || [])];
                    next[idx] = e.target.value;
                    setEditing({ ...editing, content: { ...content, postCareAdvice: next } });
                  }}
                />
                <button
                  type="button"
                  className="adm-icon-btn danger"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      content: {
                        ...content,
                        postCareAdvice: content.postCareAdvice.filter((_, i) => i !== idx)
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
              <span>{saving ? 'Saving...' : 'Save & Publish Blog'}</span>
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
          <h2>Dental Blog &amp; Clinical Cases</h2>
          <p>
            Create, edit, draft, or delete blog posts. Published articles show permanently to all
            visitors.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-primary"
          onClick={() => setEditing(createEmptyBlog())}
        >
          <Plus size={16} />
          <span>Create New Blog</span>
        </button>
      </div>

      <div className="adm-cards-list">
        {items.map((blog) => (
          <div key={blog._id || blog.id} className="adm-card adm-row-card">
            <img
              src={blog.image || '/assets/treatments/cosmetic-dentistry.jpg'}
              alt={blog.title}
              className="adm-row-thumb"
            />
            <div className="adm-row-info">
              <div className="adm-row-badges">
                <span className={`adm-tag ${blog.status === 'draft' ? 'draft' : 'live'}`}>
                  {blog.status === 'draft' ? 'Draft' : 'Published'}
                </span>
                <span className="adm-tag">{blog.type === 'case' ? 'Clinical Case' : 'Guide'}</span>
                <span className="adm-muted-sm">{blog.date}</span>
              </div>
              <h3>{blog.title}</h3>
              <p>{blog.excerpt}</p>
            </div>

            <div className="adm-row-actions">
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() => handleToggleStatus(blog)}
                title="Toggle Draft / Published"
              >
                {blog.status === 'draft' ? <Eye size={14} /> : <EyeOff size={14} />}
                <span>{blog.status === 'draft' ? 'Publish' : 'Unpublish'}</span>
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-outline"
                onClick={() => setEditing(JSON.parse(JSON.stringify(blog)))}
              >
                <Edit3 size={14} />
                <span>Edit</span>
              </button>
              <button
                type="button"
                className="adm-icon-btn danger"
                onClick={() => handleDelete(blog)}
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
