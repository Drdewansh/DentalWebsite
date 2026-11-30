import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  CalendarCheck,
  Stethoscope,
  Layers,
  Image as ImageIcon,
  KeyRound,
  ArrowRight
} from 'lucide-react';
import { api } from '../../utils/api';

export default function AdminDashboard({ data, onNavigateTab }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' });
  const [savingPw, setSavingPw] = useState(false);

  const blogs = data?.blogs || [];
  const offers = data?.offers || [];
  const appointments = data?.appointments || [];
  const treatments = data?.treatments || [];
  const customSections = data?.customSections || [];
  const mediaAssets = data?.mediaAssets || [];

  const newApptCount = appointments.filter((a) => a.status === 'new').length;
  const activeOfferCount = offers.filter((o) => o.isActive).length;

  const stats = [
    {
      label: 'New Appointments',
      value: newApptCount,
      sub: `${appointments.length} total requests`,
      icon: <CalendarCheck size={20} />,
      tab: 'appointments',
      highlight: newApptCount > 0
    },
    {
      label: 'Blog & Cases',
      value: blogs.length,
      sub: `${blogs.filter((b) => b.status !== 'draft').length} published`,
      icon: <FileText size={20} />,
      tab: 'blogs'
    },
    {
      label: 'Festival Offers',
      value: activeOfferCount,
      sub: `${offers.length} total created`,
      icon: <Sparkles size={20} />,
      tab: 'offers'
    },
    {
      label: 'Custom Sections',
      value: customSections.length,
      sub: `${customSections.filter((s) => s.isActive).length} live on site`,
      icon: <Layers size={20} />,
      tab: 'custom-sections'
    },
    {
      label: 'Treatments',
      value: treatments.length,
      sub: `${treatments.filter((t) => t.isActive !== false).length} active services`,
      icon: <Stethoscope size={20} />,
      tab: 'treatments'
    },
    {
      label: 'Cloud Media',
      value: mediaAssets.length,
      sub: 'Cloudinary + MongoDB',
      icon: <ImageIcon size={20} />,
      tab: 'media'
    }
  ];

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwMsg({ type: '', text: '' });
    setSavingPw(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setPwMsg({ type: 'success', text: 'Admin password updated successfully!' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwMsg({ type: 'error', text: err.message || 'Could not update password.' });
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="adm-section">
      <div className="adm-section-head">
        <div>
          <h2>Clinic Control Overview</h2>
          <p>
            Manage every page, blog post, festival offer, treatment, image, and patient inquiry from
            one place.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="adm-kpi-grid">
        {stats.map((s) => (
          <button
            key={s.label}
            type="button"
            className={`adm-kpi-card ${s.highlight ? 'highlight' : ''}`}
            onClick={() => onNavigateTab(s.tab)}
          >
            <div className="adm-kpi-icon">{s.icon}</div>
            <div className="adm-kpi-info">
              <span className="adm-kpi-val">{s.value}</span>
              <span className="adm-kpi-label">{s.label}</span>
              <span className="adm-kpi-sub">{s.sub}</span>
            </div>
            <ArrowRight size={16} className="adm-kpi-arrow" />
          </button>
        ))}
      </div>

      {/* Quick Actions & Password */}
      <div className="adm-two-col">
        <div className="adm-card">
          <h3>Quick Actions</h3>
          <div className="adm-quick-actions">
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              onClick={() => onNavigateTab('blogs')}
            >
              + Write New Blog / Case
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              onClick={() => onNavigateTab('offers')}
            >
              + Post Festival Offer
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => onNavigateTab('custom-sections')}
            >
              + Add Custom Page Section
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => onNavigateTab('pages')}
            >
              Edit Any Page Text &amp; Images
            </button>
          </div>
        </div>

        <div className="adm-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <KeyRound size={18} />
            <span>Change Admin Password</span>
          </h3>
          <form onSubmit={handlePasswordChange} className="adm-form-stack">
            <input
              type="password"
              className="adm-input"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
            <input
              type="password"
              className="adm-input"
              placeholder="New Password (min 6 characters)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            {pwMsg.text && (
              <div className={pwMsg.type === 'success' ? 'adm-success-banner' : 'adm-error-banner'}>
                {pwMsg.text}
              </div>
            )}
            <button type="submit" className="adm-btn adm-btn-secondary" disabled={savingPw}>
              {savingPw ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
