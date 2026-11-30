import React, { useState } from 'react';
import { Phone, MessageCircle, Trash2, Search, Calendar, Clock, Save } from 'lucide-react';
import { api } from '../../utils/api';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New', color: '#B45309', bg: '#FEF3C7' },
  { value: 'confirmed', label: 'Confirmed', color: '#047857', bg: '#D1FAE5' },
  { value: 'completed', label: 'Completed', color: '#1D4ED8', bg: '#DBEAFE' },
  { value: 'cancelled', label: 'Cancelled', color: '#B91C1C', bg: '#FEE2E2' }
];

export default function AppointmentsManager({ items = [], onReload, notify }) {
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState({});

  const filtered = items.filter((item) => {
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      (item.name || '').toLowerCase().includes(q) ||
      (item.phone || '').toLowerCase().includes(q) ||
      (item.serviceLabel || item.service || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (appt, newStatus) => {
    try {
      await api.updateItem('appointments', appt._id || appt.id, { status: newStatus });
      notify(`Appointment marked as ${newStatus}`);
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleSaveNote = async (appt) => {
    const id = appt._id || appt.id;
    try {
      await api.updateItem('appointments', id, {
        adminNotes: notesDraft[id] ?? appt.adminNotes ?? ''
      });
      notify('Clinic note saved');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async (appt) => {
    if (!window.confirm(`Delete appointment request from ${appt.name}?`)) return;
    try {
      await api.deleteItem('appointments', appt._id || appt.id);
      notify('Appointment deleted');
      onReload();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="adm-section">
      <div className="adm-section-head">
        <div>
          <h2>Appointments &amp; Patient Leads Inbox</h2>
          <p>
            Every booking request submitted on your website lands here automatically in real time.
          </p>
        </div>
      </div>

      <div className="adm-toolbar">
        <div className="adm-search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by patient name, phone, or treatment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="adm-filter-pills">
          <button
            type="button"
            className={`adm-pill ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All ({items.length})
          </button>
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`adm-pill ${filterStatus === opt.value ? 'active' : ''}`}
              onClick={() => setFilterStatus(opt.value)}
            >
              {opt.label} ({items.filter((i) => i.status === opt.value).length})
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="adm-empty-card">
          No appointment requests match this filter yet.
        </div>
      ) : (
        <div className="adm-cards-list">
          {filtered.map((appt) => {
            const id = appt._id || appt.id;
            const statusMeta =
              STATUS_OPTIONS.find((s) => s.value === appt.status) || STATUS_OPTIONS[0];
            const cleanPhone = String(appt.phone || '').replace(/[^0-9]/g, '');
            const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

            return (
              <div key={id} className="adm-card adm-appt-card">
                <div className="adm-appt-top">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <h3 style={{ margin: 0 }}>{appt.name}</h3>
                      <span
                        className="adm-status-badge"
                        style={{ color: statusMeta.color, backgroundColor: statusMeta.bg }}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                    <div className="adm-appt-meta">
                      <span>
                        <strong>Treatment:</strong> {appt.serviceLabel || appt.service}
                      </span>
                      {appt.preferredDate && (
                        <span>
                          <Calendar size={13} /> {appt.preferredDate}
                        </span>
                      )}
                      {appt.timeSlot && (
                        <span>
                          <Clock size={13} /> {appt.timeSlot}
                        </span>
                      )}
                      <span>
                        <strong>Submitted:</strong>{' '}
                        {appt.createdAt ? new Date(appt.createdAt).toLocaleString() : 'Recently'}
                      </span>
                    </div>
                  </div>

                  <div className="adm-appt-actions">
                    <a href={`tel:${appt.phone}`} className="adm-btn adm-btn-outline">
                      <Phone size={14} />
                      <span>{appt.phone}</span>
                    </a>
                    {waPhone && (
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Hello ${appt.name}, this is Dr. Aditi's Dental Clinic regarding your appointment request for ${appt.serviceLabel || appt.service}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="adm-btn adm-btn-primary"
                      >
                        <MessageCircle size={14} />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="adm-icon-btn danger"
                      onClick={() => handleDelete(appt)}
                      title="Delete lead"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {appt.notes && (
                  <div className="adm-appt-patient-notes">
                    <strong>Patient Note:</strong> {appt.notes}
                  </div>
                )}

                <div className="adm-appt-bottom">
                  <div className="adm-status-switch">
                    <span className="adm-label-inline">Status:</span>
                    <select
                      className="adm-select"
                      value={appt.status || 'new'}
                      onChange={(e) => handleStatusChange(appt, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="adm-note-inline">
                    <input
                      type="text"
                      className="adm-input"
                      placeholder="Add internal clinic / desk note..."
                      value={notesDraft[id] ?? appt.adminNotes ?? ''}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [id]: e.target.value }))
                      }
                    />
                    <button
                      type="button"
                      className="adm-btn adm-btn-outline"
                      onClick={() => handleSaveNote(appt)}
                    >
                      <Save size={14} />
                      <span>Save Note</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
